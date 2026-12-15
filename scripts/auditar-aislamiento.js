// Uso: node scripts/auditar-aislamiento.js  (necesita .supabase-token; todo debe salir en [])
// Auditoría SOLO LECTURA: cada rol de cada empresa, ¿cuántas filas de OTRA empresa ve?
const fs = require('fs');
const root = require('path').join(__dirname, '..');
const token = fs.readFileSync(root + '/.supabase-token', 'utf8').trim();
const ref = fs.readFileSync(root + '/supabase/.temp/project-ref', 'utf8').trim();
const api = async (query, read_only) => {
  for (let i = 0; ; i++) {
    const r = await fetch(`https://api.supabase.com/v1/projects/${ref}/database/query`, {
      method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, read_only }) });
    if (r.status === 429 && i < 6) { await new Promise((s) => setTimeout(s, 15000)); continue; }
    const t = await r.json();
    if (!Array.isArray(t)) throw new Error(t.message.slice(0, 500));
    return t;
  }
};
const q = (s) => api(s, true);
(async () => {
  const cols = await q(`select table_name t, column_name c from information_schema.columns where table_schema='public'`);
  const fks = await q(`select c.conrelid::regclass::text child, a.attname col, c.confrelid::regclass::text parent from pg_constraint c join pg_attribute a on a.attrelid=c.conrelid and a.attnum=c.conkey[1] where c.contype='f' and c.connamespace='public'::regnamespace and array_length(c.conkey,1)=1`);
  const rel = await q(`select c.relname t, has_any_column_privilege('authenticated', c.oid,'select') au, has_any_column_privilege('anon', c.oid,'select') an from pg_class c where c.relnamespace='public'::regnamespace and c.relkind in ('r','v','m','p')`);
  const has = (t, c) => cols.some((x) => x.t === t && x.c === c);
  const owner = (t, a, seen = []) => {
    if (t === 'empresas') return `${a}.id`;
    if (has(t, 'empresa_id')) return `${a}.empresa_id`;
    if (seen.length > 3) return null;
    const subs = [];
    for (const f of fks.filter((f) => f.child === t && f.parent !== t && !seen.includes(f.parent))) {
      const al = 'p' + seen.length + '_' + subs.length;
      const o = owner(f.parent, al, [...seen, t]);
      if (o) subs.push(`(select ${o} from ${f.parent} ${al} where ${al}.id=${a}.${f.col})`);
    }
    if (!subs.length && t.startsWith('v_')) for (const [c, p] of [['colaborador_id', 'colaboradores'], ['evaluacion_id', 'evaluaciones']])
      if (!subs.length && has(t, c)) subs.push(`(select ${owner(p, 'vx', [t])} from ${p} vx where vx.id=${a}.${c})`);
    return subs.length ? (subs.length > 1 ? `coalesce(${subs.join(',')})` : subs[0]) : null;
  };
  const objetivos = rel.map((r) => ({ ...r, o: owner(r.t, 'x') })).filter((r) => r.o);
  const claves = (t) => ['id', 'empresa_id', ...fks.filter((f) => f.child === t).map((f) => f.col), 'colaborador_id', 'evaluacion_id']
    .filter((c, i, a) => has(t, c) && a.indexOf(c) === i);
  const emps = await q(`select id, left(nombre,9) n from empresas`);
  const users = await q(`select distinct on (empresa_id, rol) id, empresa_id, rol::text from perfiles_usuario where activo order by empresa_id, rol, created_at`);

  const medir = async (claims, role, emp, lista) => {
    const sel = lista.map((r) => `select '${r.t}' t, (select jsonb_agg(z) from (select ${claves(r.t).join(',') || '1 uno'} from ${r.t} limit 3000) z) j`).join(' union all ');
    const vis = await api(`begin read only; select set_config('request.jwt.claims','${JSON.stringify(claims)}',true); set local role ${role}; select t, j from (${sel}) u where j is not null;`, false);
    const res = [];
    const filas = vis.filter((v) => v.t && v.j);
    for (let i = 0; i < filas.length; i += 12) {
      const sub = filas.slice(i, i + 12).map(({ t, j }) => {
        const o = lista.find((r) => r.t === t).o;
        const cl = Object.keys(j[0]);
        const def = cl.map((c) => `${c} ${j.every((r) => r[c] === null || /^[0-9a-f]{8}-[0-9a-f-]{27}$/.test(String(r[c]))) ? 'uuid' : 'text'}`).join(',');
        return `select '${t}' t, count(*) n from jsonb_to_recordset($j$${JSON.stringify(j)}$j$::jsonb) x(${def}) where (${o}) ${emp ? `<> '${emp}'` : 'is not null'}`;
      });
      for (const r of await q(sub.join(' union all '))) if (Number(r.n)) res.push(`${r.t}: ${r.n}`);
    }
    return res;
  };
  for (const u of users) {
    const n = emps.find((e) => e.id === u.empresa_id).n;
    try { console.log(`${n} / ${u.rol}:`, JSON.stringify(await medir({ sub: u.id, role: 'authenticated' }, 'authenticated', u.empresa_id, objetivos.filter((r) => r.au)))); }
    catch (e) { console.log(`${n} / ${u.rol}: ERROR`, e.message); }
  }
  try { console.log('SIN SESIÓN:', JSON.stringify(await medir({ role: 'anon' }, 'anon', null, objetivos.filter((r) => r.an)))); }
  catch (e) { console.log('SIN SESIÓN: ERROR', e.message); }
  // Archivos, avisos propios y funciones: lo ajeno debe ser 0 y lo propio debe seguir visible.
  for (const u of users.filter((x) => x.rol === 'admin_th')) {
    const c = JSON.stringify({ sub: u.id, role: 'authenticated' });
    const r = await api(`begin read only; select set_config('request.jwt.claims','${c}',true); set local role authenticated; select (select count(*) from storage.objects where split_part(name,'/',1) <> '${u.empresa_id}') archivos_ajenos, (select count(*) from storage.objects where split_part(name,'/',1) = '${u.empresa_id}') archivos_propios, (select count(*) from notificaciones) avisos_visibles;`, false);
    console.log(emps.find((e) => e.id === u.empresa_id).n, 'archivos y avisos:', JSON.stringify(r[0]));
  }
})().catch((e) => console.log('FALLÓ', e.message));
