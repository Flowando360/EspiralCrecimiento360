export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      acpm: {
        Row: {
          analisis_causa: string | null
          codigo: string | null
          conclusion_causa_raiz: string | null
          correccion_inmediata: string | null
          created_at: string
          descripcion: string
          eficaz: boolean | null
          empresa_id: string
          estado: string
          evidencia_eficacia_url: string | null
          fecha_cierre: string | null
          fecha_compromiso: string | null
          fecha_registro: string
          id: string
          metodologia_causa: string | null
          origen_contexto_item_id: string | null
          origen_detalle: string | null
          origen_hallazgo_id: string | null
          origen_riesgo_id: string | null
          origen_tipo: string
          prioridad: string
          proceso_id: string | null
          responsable_id: string | null
          tipo_accion: string
          updated_at: string
        }
        Insert: {
          analisis_causa?: string | null
          codigo?: string | null
          conclusion_causa_raiz?: string | null
          correccion_inmediata?: string | null
          created_at?: string
          descripcion: string
          eficaz?: boolean | null
          empresa_id: string
          estado?: string
          evidencia_eficacia_url?: string | null
          fecha_cierre?: string | null
          fecha_compromiso?: string | null
          fecha_registro?: string
          id?: string
          metodologia_causa?: string | null
          origen_contexto_item_id?: string | null
          origen_detalle?: string | null
          origen_hallazgo_id?: string | null
          origen_riesgo_id?: string | null
          origen_tipo?: string
          prioridad?: string
          proceso_id?: string | null
          responsable_id?: string | null
          tipo_accion?: string
          updated_at?: string
        }
        Update: {
          analisis_causa?: string | null
          codigo?: string | null
          conclusion_causa_raiz?: string | null
          correccion_inmediata?: string | null
          created_at?: string
          descripcion?: string
          eficaz?: boolean | null
          empresa_id?: string
          estado?: string
          evidencia_eficacia_url?: string | null
          fecha_cierre?: string | null
          fecha_compromiso?: string | null
          fecha_registro?: string
          id?: string
          metodologia_causa?: string | null
          origen_contexto_item_id?: string | null
          origen_detalle?: string | null
          origen_hallazgo_id?: string | null
          origen_riesgo_id?: string | null
          origen_tipo?: string
          prioridad?: string
          proceso_id?: string | null
          responsable_id?: string | null
          tipo_accion?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "acpm_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_origen_contexto_item_id_fkey"
            columns: ["origen_contexto_item_id"]
            isOneToOne: false
            referencedRelation: "contexto_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_origen_hallazgo_id_fkey"
            columns: ["origen_hallazgo_id"]
            isOneToOne: false
            referencedRelation: "hallazgos_auditoria"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_origen_riesgo_id_fkey"
            columns: ["origen_riesgo_id"]
            isOneToOne: false
            referencedRelation: "matriz_riesgos_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      acuerdos_crecimiento: {
        Row: {
          compromisos_colaborador: string | null
          compromisos_empresa: string | null
          created_at: string
          evaluacion_id: string
          fecha_firma_colaborador: string | null
          fecha_firma_lider: string | null
          firmado_colaborador: boolean
          firmado_lider: boolean
          id: string
        }
        Insert: {
          compromisos_colaborador?: string | null
          compromisos_empresa?: string | null
          created_at?: string
          evaluacion_id: string
          fecha_firma_colaborador?: string | null
          fecha_firma_lider?: string | null
          firmado_colaborador?: boolean
          firmado_lider?: boolean
          id?: string
        }
        Update: {
          compromisos_colaborador?: string | null
          compromisos_empresa?: string | null
          created_at?: string
          evaluacion_id?: string
          fecha_firma_colaborador?: string | null
          fecha_firma_lider?: string | null
          firmado_colaborador?: boolean
          firmado_lider?: boolean
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "acuerdos_crecimiento_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_extraction_results: {
        Row: {
          campos_confianza: Json
          campos_faltantes: string[]
          candidato_id: string
          conflictos: Json
          created_at: string
          documento_id: string
          empresa_id: string
          esquema_version: string
          id: string
          job_id: string
          payload: Json
          revision_requerida: boolean
        }
        Insert: {
          campos_confianza?: Json
          campos_faltantes?: string[]
          candidato_id: string
          conflictos?: Json
          created_at?: string
          documento_id: string
          empresa_id: string
          esquema_version: string
          id?: string
          job_id: string
          payload: Json
          revision_requerida?: boolean
        }
        Update: {
          campos_confianza?: Json
          campos_faltantes?: string[]
          candidato_id?: string
          conflictos?: Json
          created_at?: string
          documento_id?: string
          empresa_id?: string
          esquema_version?: string
          id?: string
          job_id?: string
          payload?: Json
          revision_requerida?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "ai_extraction_results_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_extraction_results_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "candidato_documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_extraction_results_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_extraction_results_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: true
            referencedRelation: "ai_processing_jobs"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_processing_jobs: {
        Row: {
          candidato_id: string
          clave_idempotencia: string
          created_at: string
          documento_id: string
          empresa_id: string
          esquema_version: string
          estado: Database["public"]["Enums"]["estado_procesamiento_ia"]
          id: string
          iniciado_en: string | null
          intentos: number
          max_intentos: number
          modelo: string | null
          prompt_version: string | null
          terminado_en: string | null
          ultimo_error: string | null
          updated_at: string
        }
        Insert: {
          candidato_id: string
          clave_idempotencia: string
          created_at?: string
          documento_id: string
          empresa_id: string
          esquema_version: string
          estado?: Database["public"]["Enums"]["estado_procesamiento_ia"]
          id?: string
          iniciado_en?: string | null
          intentos?: number
          max_intentos?: number
          modelo?: string | null
          prompt_version?: string | null
          terminado_en?: string | null
          ultimo_error?: string | null
          updated_at?: string
        }
        Update: {
          candidato_id?: string
          clave_idempotencia?: string
          created_at?: string
          documento_id?: string
          empresa_id?: string
          esquema_version?: string
          estado?: Database["public"]["Enums"]["estado_procesamiento_ia"]
          id?: string
          iniciado_en?: string | null
          intentos?: number
          max_intentos?: number
          modelo?: string | null
          prompt_version?: string | null
          terminado_en?: string | null
          ultimo_error?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_processing_jobs_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_processing_jobs_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "candidato_documentos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_processing_jobs_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      alertas: {
        Row: {
          ciclo_evaluacion_id: string | null
          colaborador_id: string | null
          created_at: string
          descripcion: string | null
          dias_anticipacion: number
          dotacion_entrega_id: string | null
          empresa_id: string
          estado: Database["public"]["Enums"]["estado_alerta"]
          fecha_especial_id: string | null
          fecha_objetivo: string
          hoja_vida_formacion_id: string | null
          id: string
          nexa_ruta_formacion_disparada_id: string | null
          resuelta_en: string | null
          resuelta_por: string | null
          severidad: Database["public"]["Enums"]["severidad_alerta"]
          tipo: Database["public"]["Enums"]["tipo_alerta"]
          titulo: string
        }
        Insert: {
          ciclo_evaluacion_id?: string | null
          colaborador_id?: string | null
          created_at?: string
          descripcion?: string | null
          dias_anticipacion?: number
          dotacion_entrega_id?: string | null
          empresa_id: string
          estado?: Database["public"]["Enums"]["estado_alerta"]
          fecha_especial_id?: string | null
          fecha_objetivo: string
          hoja_vida_formacion_id?: string | null
          id?: string
          nexa_ruta_formacion_disparada_id?: string | null
          resuelta_en?: string | null
          resuelta_por?: string | null
          severidad?: Database["public"]["Enums"]["severidad_alerta"]
          tipo: Database["public"]["Enums"]["tipo_alerta"]
          titulo: string
        }
        Update: {
          ciclo_evaluacion_id?: string | null
          colaborador_id?: string | null
          created_at?: string
          descripcion?: string | null
          dias_anticipacion?: number
          dotacion_entrega_id?: string | null
          empresa_id?: string
          estado?: Database["public"]["Enums"]["estado_alerta"]
          fecha_especial_id?: string | null
          fecha_objetivo?: string
          hoja_vida_formacion_id?: string | null
          id?: string
          nexa_ruta_formacion_disparada_id?: string | null
          resuelta_en?: string | null
          resuelta_por?: string | null
          severidad?: Database["public"]["Enums"]["severidad_alerta"]
          tipo?: Database["public"]["Enums"]["tipo_alerta"]
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "alertas_ciclo_evaluacion_id_fkey"
            columns: ["ciclo_evaluacion_id"]
            isOneToOne: false
            referencedRelation: "ciclos_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "alertas_dotacion_entrega_id_fkey"
            columns: ["dotacion_entrega_id"]
            isOneToOne: false
            referencedRelation: "dotacion_entregas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_fecha_especial_id_fkey"
            columns: ["fecha_especial_id"]
            isOneToOne: false
            referencedRelation: "fechas_especiales_colaborador"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_hoja_vida_formacion_id_fkey"
            columns: ["hoja_vida_formacion_id"]
            isOneToOne: false
            referencedRelation: "hoja_vida_formacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_resuelta_por_fkey"
            columns: ["resuelta_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_alertas_nexa_ruta"
            columns: ["nexa_ruta_formacion_disparada_id"]
            isOneToOne: false
            referencedRelation: "nexa_rutas_formacion"
            referencedColumns: ["id"]
          },
        ]
      }
      analisis_contexto: {
        Row: {
          created_at: string
          empresa_id: string
          fecha: string
          id: string
          notas: string | null
          responsable_id: string | null
        }
        Insert: {
          created_at?: string
          empresa_id: string
          fecha?: string
          id?: string
          notas?: string | null
          responsable_id?: string | null
        }
        Update: {
          created_at?: string
          empresa_id?: string
          fecha?: string
          id?: string
          notas?: string | null
          responsable_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "analisis_contexto_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "analisis_contexto_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      asignaciones_evaluacion_lider: {
        Row: {
          asignado_en: string
          created_at: string
          empresa_id: string
          id: string
          lider_id: string
          postulacion_id: string
          vence_en: string
        }
        Insert: {
          asignado_en?: string
          created_at?: string
          empresa_id: string
          id?: string
          lider_id: string
          postulacion_id: string
          vence_en?: string
        }
        Update: {
          asignado_en?: string
          created_at?: string
          empresa_id?: string
          id?: string
          lider_id?: string
          postulacion_id?: string
          vence_en?: string
        }
        Relationships: [
          {
            foreignKeyName: "asignaciones_evaluacion_lider_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "asignaciones_evaluacion_lider_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "postulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      auditoria_cambios: {
        Row: {
          accion: string
          creado_en: string
          detalle: Json | null
          empresa_id: string
          id: string
          modulo: string
          objeto_id: string | null
          objeto_tipo: string | null
          resumen: string
          usuario_id: string | null
          usuario_nombre: string | null
          usuario_rol: string | null
        }
        Insert: {
          accion: string
          creado_en?: string
          detalle?: Json | null
          empresa_id: string
          id?: string
          modulo: string
          objeto_id?: string | null
          objeto_tipo?: string | null
          resumen: string
          usuario_id?: string | null
          usuario_nombre?: string | null
          usuario_rol?: string | null
        }
        Update: {
          accion?: string
          creado_en?: string
          detalle?: Json | null
          empresa_id?: string
          id?: string
          modulo?: string
          objeto_id?: string | null
          objeto_tipo?: string | null
          resumen?: string
          usuario_id?: string | null
          usuario_nombre?: string | null
          usuario_rol?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auditoria_cambios_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auditoria_cambios_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      auditoria_procesos: {
        Row: {
          auditoria_id: string
          id: string
          proceso_id: string
        }
        Insert: {
          auditoria_id: string
          id?: string
          proceso_id: string
        }
        Update: {
          auditoria_id?: string
          id?: string
          proceso_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auditoria_procesos_auditoria_id_fkey"
            columns: ["auditoria_id"]
            isOneToOne: false
            referencedRelation: "auditorias_internas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auditoria_procesos_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      auditorias_internas: {
        Row: {
          alcance: string | null
          auditor_externo_nombre: string | null
          auditor_id: string | null
          codigo: string | null
          created_at: string
          empresa_id: string
          estado: string
          fecha_ejecutada: string | null
          fecha_planeada: string | null
          id: string
          marco_normativo: string | null
          objetivo: string | null
        }
        Insert: {
          alcance?: string | null
          auditor_externo_nombre?: string | null
          auditor_id?: string | null
          codigo?: string | null
          created_at?: string
          empresa_id: string
          estado?: string
          fecha_ejecutada?: string | null
          fecha_planeada?: string | null
          id?: string
          marco_normativo?: string | null
          objetivo?: string | null
        }
        Update: {
          alcance?: string | null
          auditor_externo_nombre?: string | null
          auditor_id?: string | null
          codigo?: string | null
          created_at?: string
          empresa_id?: string
          estado?: string
          fecha_ejecutada?: string | null
          fecha_planeada?: string | null
          id?: string
          marco_normativo?: string | null
          objetivo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "auditorias_internas_auditor_id_fkey"
            columns: ["auditor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "auditorias_internas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      autorizaciones_tratamiento: {
        Row: {
          aceptada_en: string
          acepto_banco: boolean
          canal: string
          candidato_id: string
          empresa_id: string
          finalidades: string[]
          id: string
          vacante_id: string | null
          version_politica: string
        }
        Insert: {
          aceptada_en?: string
          acepto_banco?: boolean
          canal?: string
          candidato_id: string
          empresa_id: string
          finalidades: string[]
          id?: string
          vacante_id?: string | null
          version_politica: string
        }
        Update: {
          aceptada_en?: string
          acepto_banco?: boolean
          canal?: string
          candidato_id?: string
          empresa_id?: string
          finalidades?: string[]
          id?: string
          vacante_id?: string | null
          version_politica?: string
        }
        Relationships: [
          {
            foreignKeyName: "autorizaciones_tratamiento_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "autorizaciones_tratamiento_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "autorizaciones_tratamiento_vacante_id_fkey"
            columns: ["vacante_id"]
            isOneToOne: false
            referencedRelation: "vacantes"
            referencedColumns: ["id"]
          },
        ]
      }
      bitacora_proveedor: {
        Row: {
          accion: string
          creado_en: string
          detalle: Json
          empresa_id: string | null
          id: number
          proveedor_id: string | null
        }
        Insert: {
          accion: string
          creado_en?: string
          detalle?: Json
          empresa_id?: string | null
          id?: never
          proveedor_id?: string | null
        }
        Update: {
          accion?: string
          creado_en?: string
          detalle?: Json
          empresa_id?: string | null
          id?: never
          proveedor_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "bitacora_proveedor_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bitacora_proveedor_proveedor_id_fkey"
            columns: ["proveedor_id"]
            isOneToOne: false
            referencedRelation: "proveedores"
            referencedColumns: ["id"]
          },
        ]
      }
      briefs_retroalimentacion: {
        Row: {
          evaluacion_id: string
          fuente_borrador: string | null
          generado_en: string
          id: string
          resumen_deber: string | null
          resumen_hacer: string | null
          resumen_saber: string | null
          resumen_ser: string | null
          sugerencias_enfoque: string | null
          talento_central: string | null
        }
        Insert: {
          evaluacion_id: string
          fuente_borrador?: string | null
          generado_en?: string
          id?: string
          resumen_deber?: string | null
          resumen_hacer?: string | null
          resumen_saber?: string | null
          resumen_ser?: string | null
          sugerencias_enfoque?: string | null
          talento_central?: string | null
        }
        Update: {
          evaluacion_id?: string
          fuente_borrador?: string | null
          generado_en?: string
          id?: string
          resumen_deber?: string | null
          resumen_hacer?: string | null
          resumen_saber?: string | null
          resumen_ser?: string | null
          sugerencias_enfoque?: string | null
          talento_central?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "briefs_retroalimentacion_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: true
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_certificaciones: {
        Row: {
          activo: boolean
          candidato_id: string
          created_at: string
          empresa_id: string
          entidad: string | null
          evidencia: string | null
          fecha_expedicion: string | null
          id: string
          nombre: string
          procedencia: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision: boolean
          resultado_id: string | null
          vigente_hasta: string | null
        }
        Insert: {
          activo?: boolean
          candidato_id: string
          created_at?: string
          empresa_id: string
          entidad?: string | null
          evidencia?: string | null
          fecha_expedicion?: string | null
          id?: string
          nombre: string
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          vigente_hasta?: string | null
        }
        Update: {
          activo?: boolean
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          entidad?: string | null
          evidencia?: string | null
          fecha_expedicion?: string | null
          id?: string
          nombre?: string
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          vigente_hasta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidato_certificaciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_certificaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_certificaciones_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "ai_extraction_results"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_competencias: {
        Row: {
          activo: boolean
          candidato_id: string
          created_at: string
          empresa_id: string
          evidencia: string | null
          id: string
          nivel: string | null
          nombre: string
          procedencia: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision: boolean
          resultado_id: string | null
          tipo: string
        }
        Insert: {
          activo?: boolean
          candidato_id: string
          created_at?: string
          empresa_id: string
          evidencia?: string | null
          id?: string
          nivel?: string | null
          nombre: string
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          tipo: string
        }
        Update: {
          activo?: boolean
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          evidencia?: string | null
          id?: string
          nivel?: string | null
          nombre?: string
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidato_competencias_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_competencias_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_competencias_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "ai_extraction_results"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_documentos: {
        Row: {
          candidato_id: string
          created_at: string
          empresa_id: string
          id: string
          mime_type: string | null
          nombre_original: string
          postulacion_id: string | null
          sha256: string
          storage_path: string
          tamano_bytes: number
          version: number
        }
        Insert: {
          candidato_id: string
          created_at?: string
          empresa_id: string
          id?: string
          mime_type?: string | null
          nombre_original: string
          postulacion_id?: string | null
          sha256: string
          storage_path: string
          tamano_bytes: number
          version?: number
        }
        Update: {
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          id?: string
          mime_type?: string | null
          nombre_original?: string
          postulacion_id?: string | null
          sha256?: string
          storage_path?: string
          tamano_bytes?: number
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "candidato_documentos_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_documentos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_documentos_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "postulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_educacion: {
        Row: {
          activo: boolean
          area: string | null
          candidato_id: string
          created_at: string
          empresa_id: string
          estado: string
          evidencia: string | null
          fecha_fin: string | null
          fecha_inicio: string | null
          id: string
          institucion: string | null
          nivel: string | null
          precision_fecha: string | null
          procedencia: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision: boolean
          resultado_id: string | null
          titulo: string
        }
        Insert: {
          activo?: boolean
          area?: string | null
          candidato_id: string
          created_at?: string
          empresa_id: string
          estado?: string
          evidencia?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          institucion?: string | null
          nivel?: string | null
          precision_fecha?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          titulo: string
        }
        Update: {
          activo?: boolean
          area?: string | null
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          estado?: string
          evidencia?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          id?: string
          institucion?: string | null
          nivel?: string | null
          precision_fecha?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "candidato_educacion_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_educacion_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_educacion_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "ai_extraction_results"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_experiencia: {
        Row: {
          activo: boolean
          candidato_id: string
          cargo: string | null
          competencias: string[]
          created_at: string
          empresa_id: string
          en_curso: boolean
          evidencia: string | null
          fecha_fin: string | null
          fecha_inicio: string | null
          funciones: string | null
          herramientas: string[]
          id: string
          logros: string | null
          organizacion: string | null
          precision_fecha: string | null
          procedencia: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision: boolean
          resultado_id: string | null
          sector: string | null
        }
        Insert: {
          activo?: boolean
          candidato_id: string
          cargo?: string | null
          competencias?: string[]
          created_at?: string
          empresa_id: string
          en_curso?: boolean
          evidencia?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          funciones?: string | null
          herramientas?: string[]
          id?: string
          logros?: string | null
          organizacion?: string | null
          precision_fecha?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          sector?: string | null
        }
        Update: {
          activo?: boolean
          candidato_id?: string
          cargo?: string | null
          competencias?: string[]
          created_at?: string
          empresa_id?: string
          en_curso?: boolean
          evidencia?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          funciones?: string | null
          herramientas?: string[]
          id?: string
          logros?: string | null
          organizacion?: string | null
          precision_fecha?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
          sector?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidato_experiencia_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_experiencia_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_experiencia_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "ai_extraction_results"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_idiomas: {
        Row: {
          activo: boolean
          candidato_id: string
          created_at: string
          empresa_id: string
          evidencia: string | null
          id: string
          idioma: string
          nivel: string | null
          procedencia: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision: boolean
          resultado_id: string | null
        }
        Insert: {
          activo?: boolean
          candidato_id: string
          created_at?: string
          empresa_id: string
          evidencia?: string | null
          id?: string
          idioma: string
          nivel?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
        }
        Update: {
          activo?: boolean
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          evidencia?: string | null
          id?: string
          idioma?: string
          nivel?: string | null
          procedencia?: Database["public"]["Enums"]["procedencia_dato"]
          requiere_revision?: boolean
          resultado_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidato_idiomas_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_idiomas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_idiomas_resultado_id_fkey"
            columns: ["resultado_id"]
            isOneToOne: false
            referencedRelation: "ai_extraction_results"
            referencedColumns: ["id"]
          },
        ]
      }
      candidato_validaciones: {
        Row: {
          accion: string
          campo: string
          candidato_id: string
          created_at: string
          empresa_id: string
          id: string
          registro_id: string
          tabla: string
          usuario_id: string | null
          valor_anterior: Json | null
          valor_nuevo: Json | null
        }
        Insert: {
          accion: string
          campo: string
          candidato_id: string
          created_at?: string
          empresa_id: string
          id?: string
          registro_id: string
          tabla: string
          usuario_id?: string | null
          valor_anterior?: Json | null
          valor_nuevo?: Json | null
        }
        Update: {
          accion?: string
          campo?: string
          candidato_id?: string
          created_at?: string
          empresa_id?: string
          id?: string
          registro_id?: string
          tabla?: string
          usuario_id?: string | null
          valor_anterior?: Json | null
          valor_nuevo?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "candidato_validaciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_validaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "candidato_validaciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      candidatos: {
        Row: {
          anios_experiencia_relevante: number | null
          anios_experiencia_total: number | null
          autorizacion_banco: boolean
          ciudad: string | null
          conservar_hasta: string | null
          correo: string | null
          created_at: string
          disponible_otros_cargos: boolean
          empresa_id: string
          hoja_vida_url: string | null
          id: string
          linkedin_url: string | null
          nombre_completo: string
          notas: string | null
          numero_documento: string | null
          origen: string
          pais: string | null
          profesion: string | null
          resumen_profesional: string | null
          telefono: string | null
        }
        Insert: {
          anios_experiencia_relevante?: number | null
          anios_experiencia_total?: number | null
          autorizacion_banco?: boolean
          ciudad?: string | null
          conservar_hasta?: string | null
          correo?: string | null
          created_at?: string
          disponible_otros_cargos?: boolean
          empresa_id: string
          hoja_vida_url?: string | null
          id?: string
          linkedin_url?: string | null
          nombre_completo: string
          notas?: string | null
          numero_documento?: string | null
          origen?: string
          pais?: string | null
          profesion?: string | null
          resumen_profesional?: string | null
          telefono?: string | null
        }
        Update: {
          anios_experiencia_relevante?: number | null
          anios_experiencia_total?: number | null
          autorizacion_banco?: boolean
          ciudad?: string | null
          conservar_hasta?: string | null
          correo?: string | null
          created_at?: string
          disponible_otros_cargos?: boolean
          empresa_id?: string
          hoja_vida_url?: string | null
          id?: string
          linkedin_url?: string | null
          nombre_completo?: string
          notas?: string | null
          numero_documento?: string | null
          origen?: string
          pais?: string | null
          profesion?: string | null
          resumen_profesional?: string | null
          telefono?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "candidatos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_decisiones: {
        Row: {
          cargo_id: string
          descripcion: string
          id: string
          orden: number | null
          periodicidad: string | null
        }
        Insert: {
          cargo_id: string
          descripcion: string
          id?: string
          orden?: number | null
          periodicidad?: string | null
        }
        Update: {
          cargo_id?: string
          descripcion?: string
          id?: string
          orden?: number | null
          periodicidad?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_decisiones_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_epp: {
        Row: {
          cargo_id: string
          id: string
          item: string
          orden: number | null
        }
        Insert: {
          cargo_id: string
          id?: string
          item: string
          orden?: number | null
        }
        Update: {
          cargo_id?: string
          id?: string
          item?: string
          orden?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_epp_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_examenes_medicos: {
        Row: {
          cargo_id: string
          id: string
          momento: string
          nombre_examen: string
          orden: number | null
        }
        Insert: {
          cargo_id: string
          id?: string
          momento: string
          nombre_examen: string
          orden?: number | null
        }
        Update: {
          cargo_id?: string
          id?: string
          momento?: string
          nombre_examen?: string
          orden?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_examenes_medicos_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_factores_riesgo: {
        Row: {
          cargo_id: string
          categoria: string | null
          efectos_posibles: string | null
          factor: string
          id: string
          orden: number | null
        }
        Insert: {
          cargo_id: string
          categoria?: string | null
          efectos_posibles?: string | null
          factor: string
          id?: string
          orden?: number | null
        }
        Update: {
          cargo_id?: string
          categoria?: string | null
          efectos_posibles?: string | null
          factor?: string
          id?: string
          orden?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_factores_riesgo_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_funciones_principales: {
        Row: {
          cargo_id: string
          funcion: string
          herramientas: string | null
          id: string
          orden: number | null
          periodicidad: string | null
          proceso: string | null
          resultado_esperado: string | null
          tipo_phva: string | null
        }
        Insert: {
          cargo_id: string
          funcion: string
          herramientas?: string | null
          id?: string
          orden?: number | null
          periodicidad?: string | null
          proceso?: string | null
          resultado_esperado?: string | null
          tipo_phva?: string | null
        }
        Update: {
          cargo_id?: string
          funcion?: string
          herramientas?: string | null
          id?: string
          orden?: number | null
          periodicidad?: string | null
          proceso?: string | null
          resultado_esperado?: string | null
          tipo_phva?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cargo_funciones_principales_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_habilidades: {
        Row: {
          cargo_id: string
          id: string
          nivel_esperado: Database["public"]["Enums"]["nivel_esperado"]
          nombre: string
          orden: number | null
          tipo: Database["public"]["Enums"]["tipo_habilidad"]
        }
        Insert: {
          cargo_id: string
          id?: string
          nivel_esperado: Database["public"]["Enums"]["nivel_esperado"]
          nombre: string
          orden?: number | null
          tipo: Database["public"]["Enums"]["tipo_habilidad"]
        }
        Update: {
          cargo_id?: string
          id?: string
          nivel_esperado?: Database["public"]["Enums"]["nivel_esperado"]
          nombre?: string
          orden?: number | null
          tipo?: Database["public"]["Enums"]["tipo_habilidad"]
        }
        Relationships: [
          {
            foreignKeyName: "cargo_habilidades_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
        ]
      }
      cargo_items_evaluacion_excluidos: {
        Row: {
          cargo_funcion_id: string | null
          cargo_id: string
          competencia_id: string | null
          created_at: string
          id: string
        }
        Insert: {
          cargo_funcion_id?: string | null
          cargo_id: string
          competencia_id?: string | null
          created_at?: string
          id?: string
        }
        Update: {
          cargo_funcion_id?: string | null
          cargo_id?: string
          competencia_id?: string | null
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cargo_items_evaluacion_excluidos_cargo_funcion_id_fkey"
            columns: ["cargo_funcion_id"]
            isOneToOne: false
            referencedRelation: "cargo_funciones_principales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargo_items_evaluacion_excluidos_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cargo_items_evaluacion_excluidos_competencia_id_fkey"
            columns: ["competencia_id"]
            isOneToOne: false
            referencedRelation: "competencias"
            referencedColumns: ["id"]
          },
        ]
      }
      cargos: {
        Row: {
          activo: boolean
          cambios_documentales: string | null
          cargos_a_los_que_reporta: string | null
          cargos_que_le_reportan: string | null
          codigo_documento: string | null
          competencias_cardinales: string | null
          created_at: string
          destreza_auditiva: boolean | null
          destreza_coordinacion_motora: boolean | null
          destreza_fisica: boolean | null
          destreza_manual: boolean | null
          destreza_visual: boolean | null
          documento_perfil_url: string | null
          edad_maxima: number | null
          edad_minima: number | null
          empresa_id: string
          experiencia_minima_meses: number | null
          fecha_documento: string | null
          formacion_minima_induccion: string | null
          formacion_nivel: string | null
          formacion_titulo_especifico: string | null
          genero_requerido: string | null
          id: string
          manejo_dinero: string | null
          nivel_cargo: Database["public"]["Enums"]["nivel_cargo"] | null
          nombre: string
          objetivo_cargo: string | null
          proceso_area: string | null
          recursos_seleccion: string | null
          responsabilidad_bienes_servicios:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_direccion_coordinacion:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_informacion:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_relaciones_interpersonales:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          salario: string | null
          sgsst_autoridad: string | null
          sgsst_rendicion_cuentas: string | null
          sgsst_responsabilidades_campo: string | null
          sgsst_responsabilidades_generales: string | null
          tiene_personal_a_cargo: boolean
          tipo_area: string | null
          toma_decisiones_organizacionales: string | null
          updated_at: string
          version_documento: string | null
        }
        Insert: {
          activo?: boolean
          cambios_documentales?: string | null
          cargos_a_los_que_reporta?: string | null
          cargos_que_le_reportan?: string | null
          codigo_documento?: string | null
          competencias_cardinales?: string | null
          created_at?: string
          destreza_auditiva?: boolean | null
          destreza_coordinacion_motora?: boolean | null
          destreza_fisica?: boolean | null
          destreza_manual?: boolean | null
          destreza_visual?: boolean | null
          documento_perfil_url?: string | null
          edad_maxima?: number | null
          edad_minima?: number | null
          empresa_id: string
          experiencia_minima_meses?: number | null
          fecha_documento?: string | null
          formacion_minima_induccion?: string | null
          formacion_nivel?: string | null
          formacion_titulo_especifico?: string | null
          genero_requerido?: string | null
          id?: string
          manejo_dinero?: string | null
          nivel_cargo?: Database["public"]["Enums"]["nivel_cargo"] | null
          nombre: string
          objetivo_cargo?: string | null
          proceso_area?: string | null
          recursos_seleccion?: string | null
          responsabilidad_bienes_servicios?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_direccion_coordinacion?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_informacion?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_relaciones_interpersonales?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          salario?: string | null
          sgsst_autoridad?: string | null
          sgsst_rendicion_cuentas?: string | null
          sgsst_responsabilidades_campo?: string | null
          sgsst_responsabilidades_generales?: string | null
          tiene_personal_a_cargo?: boolean
          tipo_area?: string | null
          toma_decisiones_organizacionales?: string | null
          updated_at?: string
          version_documento?: string | null
        }
        Update: {
          activo?: boolean
          cambios_documentales?: string | null
          cargos_a_los_que_reporta?: string | null
          cargos_que_le_reportan?: string | null
          codigo_documento?: string | null
          competencias_cardinales?: string | null
          created_at?: string
          destreza_auditiva?: boolean | null
          destreza_coordinacion_motora?: boolean | null
          destreza_fisica?: boolean | null
          destreza_manual?: boolean | null
          destreza_visual?: boolean | null
          documento_perfil_url?: string | null
          edad_maxima?: number | null
          edad_minima?: number | null
          empresa_id?: string
          experiencia_minima_meses?: number | null
          fecha_documento?: string | null
          formacion_minima_induccion?: string | null
          formacion_nivel?: string | null
          formacion_titulo_especifico?: string | null
          genero_requerido?: string | null
          id?: string
          manejo_dinero?: string | null
          nivel_cargo?: Database["public"]["Enums"]["nivel_cargo"] | null
          nombre?: string
          objetivo_cargo?: string | null
          proceso_area?: string | null
          recursos_seleccion?: string | null
          responsabilidad_bienes_servicios?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_direccion_coordinacion?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_informacion?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          responsabilidad_relaciones_interpersonales?:
            | Database["public"]["Enums"]["nivel_esperado"]
            | null
          salario?: string | null
          sgsst_autoridad?: string | null
          sgsst_rendicion_cuentas?: string | null
          sgsst_responsabilidades_campo?: string | null
          sgsst_responsabilidades_generales?: string | null
          tiene_personal_a_cargo?: boolean
          tipo_area?: string | null
          toma_decisiones_organizacionales?: string | null
          updated_at?: string
          version_documento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cargos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      casos_proceso: {
        Row: {
          created_at: string
          descripcion: string | null
          etapa_id: string
          fecha_limite: string | null
          id: string
          orden: number
          prioridad: string
          proceso_id: string
          responsable_id: string | null
          titulo: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          etapa_id: string
          fecha_limite?: string | null
          id?: string
          orden?: number
          prioridad?: string
          proceso_id: string
          responsable_id?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          etapa_id?: string
          fecha_limite?: string | null
          id?: string
          orden?: number
          prioridad?: string
          proceso_id?: string
          responsable_id?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "casos_proceso_etapa_id_fkey"
            columns: ["etapa_id"]
            isOneToOne: false
            referencedRelation: "etapas_proceso"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "casos_proceso_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "casos_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      checklist_cumplimiento: {
        Row: {
          created_at: string
          descripcion: string | null
          empresa_id: string
          estado: string
          evidencia_url: string | null
          fecha_verificacion: string
          id: string
          item: string
          marco_normativo: string
          observaciones: string | null
          responsable_id: string | null
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          empresa_id: string
          estado?: string
          evidencia_url?: string | null
          fecha_verificacion?: string
          id?: string
          item: string
          marco_normativo: string
          observaciones?: string | null
          responsable_id?: string | null
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          empresa_id?: string
          estado?: string
          evidencia_url?: string | null
          fecha_verificacion?: string
          id?: string
          item?: string
          marco_normativo?: string
          observaciones?: string | null
          responsable_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "checklist_cumplimiento_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "checklist_cumplimiento_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      ciclos_evaluacion: {
        Row: {
          created_at: string
          empresa_id: string
          estado: Database["public"]["Enums"]["estado_ciclo"]
          fecha_apertura: string
          fecha_cierre_respuestas: string
          fecha_publicacion: string | null
          id: string
          nombre: string
          peso_clientes_internos: number
          peso_colaboradores_con_equipo: number
          peso_lider_con_equipo: number
          peso_lider_sin_equipo: number
          peso_pares_con_equipo: number
          peso_pares_sin_equipo: number
        }
        Insert: {
          created_at?: string
          empresa_id: string
          estado?: Database["public"]["Enums"]["estado_ciclo"]
          fecha_apertura: string
          fecha_cierre_respuestas: string
          fecha_publicacion?: string | null
          id?: string
          nombre: string
          peso_clientes_internos?: number
          peso_colaboradores_con_equipo?: number
          peso_lider_con_equipo?: number
          peso_lider_sin_equipo?: number
          peso_pares_con_equipo?: number
          peso_pares_sin_equipo?: number
        }
        Update: {
          created_at?: string
          empresa_id?: string
          estado?: Database["public"]["Enums"]["estado_ciclo"]
          fecha_apertura?: string
          fecha_cierre_respuestas?: string
          fecha_publicacion?: string | null
          id?: string
          nombre?: string
          peso_clientes_internos?: number
          peso_colaboradores_con_equipo?: number
          peso_lider_con_equipo?: number
          peso_lider_sin_equipo?: number
          peso_pares_con_equipo?: number
          peso_pares_sin_equipo?: number
        }
        Relationships: [
          {
            foreignKeyName: "ciclos_evaluacion_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      clima_participaciones: {
        Row: {
          colaborador_id: string
          created_at: string
          id: string
          ronda_id: string
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          id?: string
          ronda_id: string
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          id?: string
          ronda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "clima_participaciones_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "clima_rondas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_participaciones_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "v_clima_ronda_resumen"
            referencedColumns: ["ronda_id"]
          },
        ]
      }
      clima_respuestas: {
        Row: {
          area: string | null
          comentario: string | null
          compensacion: number | null
          comunicacion: number
          condiciones: number
          created_at: string
          desarrollo: number
          enps: number
          equidad: number | null
          equipo_lider_id: string | null
          id: string
          liderazgo: number
          pertenencia: number
          reconocimiento: number
          relaciones_pares: number | null
          respuestas_items: Json | null
          ronda_id: string
          sede_id: string | null
        }
        Insert: {
          area?: string | null
          comentario?: string | null
          compensacion?: number | null
          comunicacion: number
          condiciones: number
          created_at?: string
          desarrollo: number
          enps: number
          equidad?: number | null
          equipo_lider_id?: string | null
          id?: string
          liderazgo: number
          pertenencia: number
          reconocimiento: number
          relaciones_pares?: number | null
          respuestas_items?: Json | null
          ronda_id: string
          sede_id?: string | null
        }
        Update: {
          area?: string | null
          comentario?: string | null
          compensacion?: number | null
          comunicacion?: number
          condiciones?: number
          created_at?: string
          desarrollo?: number
          enps?: number
          equidad?: number | null
          equipo_lider_id?: string | null
          id?: string
          liderazgo?: number
          pertenencia?: number
          reconocimiento?: number
          relaciones_pares?: number | null
          respuestas_items?: Json | null
          ronda_id?: string
          sede_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "clima_respuestas_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "clima_rondas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_respuestas_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "v_clima_ronda_resumen"
            referencedColumns: ["ronda_id"]
          },
          {
            foreignKeyName: "clima_respuestas_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
        ]
      }
      clima_rondas: {
        Row: {
          creada_por: string | null
          created_at: string
          empresa_id: string
          estado: Database["public"]["Enums"]["estado_ronda_clima"]
          fecha_apertura: string
          fecha_cierre: string | null
          id: string
          modalidad: string
          nombre: string
        }
        Insert: {
          creada_por?: string | null
          created_at?: string
          empresa_id: string
          estado?: Database["public"]["Enums"]["estado_ronda_clima"]
          fecha_apertura?: string
          fecha_cierre?: string | null
          id?: string
          modalidad?: string
          nombre: string
        }
        Update: {
          creada_por?: string | null
          created_at?: string
          empresa_id?: string
          estado?: Database["public"]["Enums"]["estado_ronda_clima"]
          fecha_apertura?: string
          fecha_cierre?: string | null
          id?: string
          modalidad?: string
          nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "clima_rondas_creada_por_fkey"
            columns: ["creada_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_rondas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      colaborador_induccion_items: {
        Row: {
          asignado_en: string
          colaborador_id: string
          completado: boolean
          completado_en: string | null
          completado_por: string | null
          confirmado_colaborador_en: string | null
          id: string
          intentos_quiz: number
          item_id: string
          notas: string | null
        }
        Insert: {
          asignado_en?: string
          colaborador_id: string
          completado?: boolean
          completado_en?: string | null
          completado_por?: string | null
          confirmado_colaborador_en?: string | null
          id?: string
          intentos_quiz?: number
          item_id: string
          notas?: string | null
        }
        Update: {
          asignado_en?: string
          colaborador_id?: string
          completado?: boolean
          completado_en?: string | null
          completado_por?: string | null
          confirmado_colaborador_en?: string | null
          id?: string
          intentos_quiz?: number
          item_id?: string
          notas?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_completado_por_fkey"
            columns: ["completado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaborador_induccion_items_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "induccion_items"
            referencedColumns: ["id"]
          },
        ]
      }
      colaboradores: {
        Row: {
          afp: string | null
          arl: string | null
          caja_compensacion: string | null
          cargo_id: string
          contrato_url: string | null
          created_at: string
          email: string | null
          empresa_id: string
          entidad_externa: string | null
          eps: string | null
          es_externo: boolean
          participa_encuentro: boolean
          evaluador_encuentro_id: string | null
          estado: Database["public"]["Enums"]["estado_colaborador"]
          fecha_fin_vinculo: string | null
          fecha_ingreso: string
          fecha_salida: string | null
          foto_url: string | null
          hoja_vida_url: string | null
          id: string
          lider_id: string | null
          motivo_salida: string | null
          nombre_completo: string
          notas_externo: string | null
          numero_documento: string | null
          salario: number | null
          sede_id: string | null
          servicio: string | null
          telefono: string | null
          tipo_contrato: Database["public"]["Enums"]["tipo_contrato"]
          tipo_externo: string | null
          updated_at: string
          usuario_id: string | null
        }
        Insert: {
          afp?: string | null
          arl?: string | null
          caja_compensacion?: string | null
          cargo_id: string
          contrato_url?: string | null
          created_at?: string
          email?: string | null
          empresa_id: string
          entidad_externa?: string | null
          eps?: string | null
          es_externo?: boolean
          participa_encuentro?: boolean
          evaluador_encuentro_id?: string | null
          estado?: Database["public"]["Enums"]["estado_colaborador"]
          fecha_fin_vinculo?: string | null
          fecha_ingreso: string
          fecha_salida?: string | null
          foto_url?: string | null
          hoja_vida_url?: string | null
          id?: string
          lider_id?: string | null
          motivo_salida?: string | null
          nombre_completo: string
          notas_externo?: string | null
          numero_documento?: string | null
          salario?: number | null
          sede_id?: string | null
          servicio?: string | null
          telefono?: string | null
          tipo_contrato?: Database["public"]["Enums"]["tipo_contrato"]
          tipo_externo?: string | null
          updated_at?: string
          usuario_id?: string | null
        }
        Update: {
          afp?: string | null
          arl?: string | null
          caja_compensacion?: string | null
          cargo_id?: string
          contrato_url?: string | null
          created_at?: string
          email?: string | null
          empresa_id?: string
          entidad_externa?: string | null
          eps?: string | null
          es_externo?: boolean
          participa_encuentro?: boolean
          evaluador_encuentro_id?: string | null
          estado?: Database["public"]["Enums"]["estado_colaborador"]
          fecha_fin_vinculo?: string | null
          fecha_ingreso?: string
          fecha_salida?: string | null
          foto_url?: string | null
          hoja_vida_url?: string | null
          id?: string
          lider_id?: string | null
          motivo_salida?: string | null
          nombre_completo?: string
          notas_externo?: string | null
          numero_documento?: string | null
          salario?: number | null
          sede_id?: string | null
          servicio?: string | null
          telefono?: string | null
          tipo_contrato?: Database["public"]["Enums"]["tipo_contrato"]
          tipo_externo?: string | null
          updated_at?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "colaboradores_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "colaboradores_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      colaboradores_historico: {
        Row: {
          cargo_nombre: string | null
          colaborador_id_original: string | null
          eliminado_en: string
          eliminado_por: string | null
          email: string | null
          empresa_id: string
          estado_al_eliminar: string | null
          fecha_ingreso: string | null
          fecha_salida: string | null
          id: string
          lider_nombre: string | null
          motivo: string | null
          nombre_completo: string
          numero_documento: string | null
          resumen: Json
        }
        Insert: {
          cargo_nombre?: string | null
          colaborador_id_original?: string | null
          eliminado_en?: string
          eliminado_por?: string | null
          email?: string | null
          empresa_id: string
          estado_al_eliminar?: string | null
          fecha_ingreso?: string | null
          fecha_salida?: string | null
          id?: string
          lider_nombre?: string | null
          motivo?: string | null
          nombre_completo: string
          numero_documento?: string | null
          resumen?: Json
        }
        Update: {
          cargo_nombre?: string | null
          colaborador_id_original?: string | null
          eliminado_en?: string
          eliminado_por?: string | null
          email?: string | null
          empresa_id?: string
          estado_al_eliminar?: string | null
          fecha_ingreso?: string | null
          fecha_salida?: string | null
          id?: string
          lider_nombre?: string | null
          motivo?: string | null
          nombre_completo?: string
          numero_documento?: string | null
          resumen?: Json
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_historico_eliminado_por_fkey"
            columns: ["eliminado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_historico_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      competencia_criterios: {
        Row: {
          competencia_id: string
          criterio: string
          id: string
          nivel: number
        }
        Insert: {
          competencia_id: string
          criterio: string
          id?: string
          nivel: number
        }
        Update: {
          competencia_id?: string
          criterio?: string
          id?: string
          nivel?: number
        }
        Relationships: [
          {
            foreignKeyName: "competencia_criterios_competencia_id_fkey"
            columns: ["competencia_id"]
            isOneToOne: false
            referencedRelation: "competencias"
            referencedColumns: ["id"]
          },
        ]
      }
      competencias: {
        Row: {
          activo: boolean
          bloque: Database["public"]["Enums"]["bloque_evaluacion"] | null
          descripcion_que_evalua: string | null
          dimension: Database["public"]["Enums"]["dimension_competencia"]
          empresa_id: string
          id: string
          nivel_minimo: Database["public"]["Enums"]["nivel_cargo"]
          nombre: string
          orden: number | null
          peso_relativo: number
          solo_con_personal_a_cargo: boolean
          umbral_critico: number | null
          umbral_justificacion: string | null
        }
        Insert: {
          activo?: boolean
          bloque?: Database["public"]["Enums"]["bloque_evaluacion"] | null
          descripcion_que_evalua?: string | null
          dimension: Database["public"]["Enums"]["dimension_competencia"]
          empresa_id: string
          id?: string
          nivel_minimo?: Database["public"]["Enums"]["nivel_cargo"]
          nombre: string
          orden?: number | null
          peso_relativo?: number
          solo_con_personal_a_cargo?: boolean
          umbral_critico?: number | null
          umbral_justificacion?: string | null
        }
        Update: {
          activo?: boolean
          bloque?: Database["public"]["Enums"]["bloque_evaluacion"] | null
          descripcion_que_evalua?: string | null
          dimension?: Database["public"]["Enums"]["dimension_competencia"]
          empresa_id?: string
          id?: string
          nivel_minimo?: Database["public"]["Enums"]["nivel_cargo"]
          nombre?: string
          orden?: number | null
          peso_relativo?: number
          solo_con_personal_a_cargo?: boolean
          umbral_critico?: number | null
          umbral_justificacion?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competencias_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      confirmaciones_lectura: {
        Row: {
          colaborador_id: string
          comentario: string | null
          confirmado_at: string
          documento_id: string
          id: string
        }
        Insert: {
          colaborador_id: string
          comentario?: string | null
          confirmado_at?: string
          documento_id: string
          id?: string
        }
        Update: {
          colaborador_id?: string
          comentario?: string | null
          confirmado_at?: string
          documento_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "confirmaciones_lectura_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos_proceso"
            referencedColumns: ["id"]
          },
        ]
      }
      contexto_estrategias: {
        Row: {
          actividad_id: string | null
          analisis_id: string
          created_at: string
          descripcion: string
          estado: string
          id: string
          item_ids: string[]
          origen: string
          tipo: string
        }
        Insert: {
          actividad_id?: string | null
          analisis_id: string
          created_at?: string
          descripcion: string
          estado?: string
          id?: string
          item_ids?: string[]
          origen?: string
          tipo: string
        }
        Update: {
          actividad_id?: string | null
          analisis_id?: string
          created_at?: string
          descripcion?: string
          estado?: string
          id?: string
          item_ids?: string[]
          origen?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "contexto_estrategias_actividad_id_fkey"
            columns: ["actividad_id"]
            isOneToOne: false
            referencedRelation: "plan_trabajo_actividades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contexto_estrategias_analisis_id_fkey"
            columns: ["analisis_id"]
            isOneToOne: false
            referencedRelation: "analisis_contexto"
            referencedColumns: ["id"]
          },
        ]
      }
      contexto_items: {
        Row: {
          analisis_id: string
          created_at: string
          descripcion: string
          id: string
          impacto: number | null
          orden: number
          probabilidad: number | null
          riesgo_id: string | null
          sugerencia_ia: string | null
          tipo: string
        }
        Insert: {
          analisis_id: string
          created_at?: string
          descripcion: string
          id?: string
          impacto?: number | null
          orden?: number
          probabilidad?: number | null
          riesgo_id?: string | null
          sugerencia_ia?: string | null
          tipo: string
        }
        Update: {
          analisis_id?: string
          created_at?: string
          descripcion?: string
          id?: string
          impacto?: number | null
          orden?: number
          probabilidad?: number | null
          riesgo_id?: string | null
          sugerencia_ia?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "contexto_items_analisis_id_fkey"
            columns: ["analisis_id"]
            isOneToOne: false
            referencedRelation: "analisis_contexto"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contexto_items_riesgo_id_fkey"
            columns: ["riesgo_id"]
            isOneToOne: false
            referencedRelation: "matriz_riesgos_controles"
            referencedColumns: ["id"]
          },
        ]
      }
      criterios_evaluacion: {
        Row: {
          activo: boolean
          cargo_habilidad_id: string | null
          categoria: Database["public"]["Enums"]["categoria_criterio"]
          created_at: string
          descripcion: string
          empresa_id: string
          id: string
          meses_requeridos: number | null
          nivel_requerido: string | null
          origen: string
          perfil_version: string | null
          peso: number
          tipo: Database["public"]["Enums"]["tipo_criterio"]
          vacante_id: string
          valor_requerido: string | null
        }
        Insert: {
          activo?: boolean
          cargo_habilidad_id?: string | null
          categoria: Database["public"]["Enums"]["categoria_criterio"]
          created_at?: string
          descripcion: string
          empresa_id: string
          id?: string
          meses_requeridos?: number | null
          nivel_requerido?: string | null
          origen?: string
          perfil_version?: string | null
          peso?: number
          tipo?: Database["public"]["Enums"]["tipo_criterio"]
          vacante_id: string
          valor_requerido?: string | null
        }
        Update: {
          activo?: boolean
          cargo_habilidad_id?: string | null
          categoria?: Database["public"]["Enums"]["categoria_criterio"]
          created_at?: string
          descripcion?: string
          empresa_id?: string
          id?: string
          meses_requeridos?: number | null
          nivel_requerido?: string | null
          origen?: string
          perfil_version?: string | null
          peso?: number
          tipo?: Database["public"]["Enums"]["tipo_criterio"]
          vacante_id?: string
          valor_requerido?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "criterios_evaluacion_cargo_habilidad_id_fkey"
            columns: ["cargo_habilidad_id"]
            isOneToOne: false
            referencedRelation: "cargo_habilidades"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "criterios_evaluacion_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "criterios_evaluacion_vacante_id_fkey"
            columns: ["vacante_id"]
            isOneToOne: false
            referencedRelation: "vacantes"
            referencedColumns: ["id"]
          },
        ]
      }
      cultura_comportamientos: {
        Row: {
          activo: boolean
          created_at: string
          dimension: string
          empresa_id: string
          enunciado: string
          id: string
          orden: number
        }
        Insert: {
          activo?: boolean
          created_at?: string
          dimension: string
          empresa_id: string
          enunciado: string
          id?: string
          orden?: number
        }
        Update: {
          activo?: boolean
          created_at?: string
          dimension?: string
          empresa_id?: string
          enunciado?: string
          id?: string
          orden?: number
        }
        Relationships: [
          {
            foreignKeyName: "cultura_comportamientos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      cultura_participaciones: {
        Row: {
          colaborador_id: string
          created_at: string
          id: string
          ronda_id: string
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          id?: string
          ronda_id: string
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          id?: string
          ronda_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "cultura_participaciones_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "cultura_rondas"
            referencedColumns: ["id"]
          },
        ]
      }
      cultura_respuestas: {
        Row: {
          actual: number
          area: string | null
          comportamiento_id: string
          created_at: string
          deseada: number
          envio_id: string
          equipo_lider_id: string | null
          id: string
          ronda_id: string
          sede_id: string | null
        }
        Insert: {
          actual: number
          area?: string | null
          comportamiento_id: string
          created_at?: string
          deseada: number
          envio_id: string
          equipo_lider_id?: string | null
          id?: string
          ronda_id: string
          sede_id?: string | null
        }
        Update: {
          actual?: number
          area?: string | null
          comportamiento_id?: string
          created_at?: string
          deseada?: number
          envio_id?: string
          equipo_lider_id?: string | null
          id?: string
          ronda_id?: string
          sede_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cultura_respuestas_comportamiento_id_fkey"
            columns: ["comportamiento_id"]
            isOneToOne: false
            referencedRelation: "cultura_comportamientos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_equipo_lider_id_fkey"
            columns: ["equipo_lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "cultura_respuestas_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "cultura_rondas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cultura_respuestas_sede_id_fkey"
            columns: ["sede_id"]
            isOneToOne: false
            referencedRelation: "sedes"
            referencedColumns: ["id"]
          },
        ]
      }
      cultura_rondas: {
        Row: {
          created_at: string
          empresa_id: string
          estado: string
          fecha_apertura: string
          fecha_cierre: string | null
          id: string
          nombre: string
        }
        Insert: {
          created_at?: string
          empresa_id: string
          estado?: string
          fecha_apertura?: string
          fecha_cierre?: string | null
          id?: string
          nombre: string
        }
        Update: {
          created_at?: string
          empresa_id?: string
          estado?: string
          fecha_apertura?: string
          fecha_cierre?: string | null
          id?: string
          nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "cultura_rondas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      colaboradores_genero: {
        Row: {
          colaborador_id: string
          genero: string
          updated_at: string
        }
        Insert: {
          colaborador_id: string
          genero: string
          updated_at?: string
        }
        Update: {
          colaborador_id?: string
          genero?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_genero_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
        ]
      }
      dependencias_funcionales: {
        Row: {
          colaborador_id: string
          created_at: string
          detalle: string | null
          empresa_id: string
          id: string
          lider_funcional_id: string
          tipo: string
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          detalle?: string | null
          empresa_id: string
          id?: string
          lider_funcional_id: string
          tipo?: string
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          detalle?: string | null
          empresa_id?: string
          id?: string
          lider_funcional_id?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dependencias_funcionales_lider_funcional_id_fkey"
            columns: ["lider_funcional_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      diagnostico_iso9001_items: {
        Row: {
          clausula: number
          guia: string | null
          id: string
          numeral: string
          orden: number
          titulo: string
        }
        Insert: {
          clausula: number
          guia?: string | null
          id?: string
          numeral: string
          orden?: number
          titulo: string
        }
        Update: {
          clausula?: number
          guia?: string | null
          id?: string
          numeral?: string
          orden?: number
          titulo?: string
        }
        Relationships: []
      }
      diagnostico_iso9001_respuestas: {
        Row: {
          diagnostico_id: string
          id: string
          item_id: string
          nivel: string | null
          observacion: string | null
          updated_at: string
        }
        Insert: {
          diagnostico_id: string
          id?: string
          item_id: string
          nivel?: string | null
          observacion?: string | null
          updated_at?: string
        }
        Update: {
          diagnostico_id?: string
          id?: string
          item_id?: string
          nivel?: string | null
          observacion?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnostico_iso9001_respuestas_diagnostico_id_fkey"
            columns: ["diagnostico_id"]
            isOneToOne: false
            referencedRelation: "diagnosticos_iso9001"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnostico_iso9001_respuestas_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "diagnostico_iso9001_items"
            referencedColumns: ["id"]
          },
        ]
      }
      diagnosticos_iso9001: {
        Row: {
          created_at: string
          empresa_id: string
          estado: string
          fecha: string
          id: string
          realizado_por: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          empresa_id: string
          estado?: string
          fecha?: string
          id?: string
          realizado_por?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          empresa_id?: string
          estado?: string
          fecha?: string
          id?: string
          realizado_por?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "diagnosticos_iso9001_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "diagnosticos_iso9001_realizado_por_fkey"
            columns: ["realizado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      dimension_cursos_recomendados: {
        Row: {
          created_at: string
          curso_id: string
          dimension: string
          empresa_id: string
          id: string
        }
        Insert: {
          created_at?: string
          curso_id: string
          dimension: string
          empresa_id: string
          id?: string
        }
        Update: {
          created_at?: string
          curso_id?: string
          dimension?: string
          empresa_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dimension_cursos_recomendados_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dimension_cursos_recomendados_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      documentos_historial_version: {
        Row: {
          archivo_url: string
          documento_id: string
          fecha: string
          id: string
          responsable_id: string | null
          resumen_cambio: string | null
          version: string
        }
        Insert: {
          archivo_url: string
          documento_id: string
          fecha?: string
          id?: string
          responsable_id?: string | null
          resumen_cambio?: string | null
          version: string
        }
        Update: {
          archivo_url?: string
          documento_id?: string
          fecha?: string
          id?: string
          responsable_id?: string | null
          resumen_cambio?: string | null
          version?: string
        }
        Relationships: [
          {
            foreignKeyName: "documentos_historial_version_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos_proceso"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "documentos_historial_version_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      documentos_proceso: {
        Row: {
          archivo_url: string | null
          codigo: string
          created_at: string
          elaborado_por: string | null
          estado: string
          fecha_emision: string | null
          formato: string | null
          id: string
          nombre: string
          proceso_id: string
          requiere_confirmacion: boolean
          revisado_por: string | null
          tipo_documento: string
          ubicacion: string | null
          updated_at: string
          version_vigente: string
        }
        Insert: {
          archivo_url?: string | null
          codigo: string
          created_at?: string
          elaborado_por?: string | null
          estado?: string
          fecha_emision?: string | null
          formato?: string | null
          id?: string
          nombre: string
          proceso_id: string
          requiere_confirmacion?: boolean
          revisado_por?: string | null
          tipo_documento: string
          ubicacion?: string | null
          updated_at?: string
          version_vigente?: string
        }
        Update: {
          archivo_url?: string | null
          codigo?: string
          created_at?: string
          elaborado_por?: string | null
          estado?: string
          fecha_emision?: string | null
          formato?: string | null
          id?: string
          nombre?: string
          proceso_id?: string
          requiere_confirmacion?: boolean
          revisado_por?: string | null
          tipo_documento?: string
          ubicacion?: string | null
          updated_at?: string
          version_vigente?: string
        }
        Relationships: [
          {
            foreignKeyName: "documentos_proceso_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      dotacion_catalogo_articulos: {
        Row: {
          activo: boolean
          categoria: string
          created_at: string
          empresa_id: string
          es_vestuario_calzado: boolean
          id: string
          nombre: string
          referencia: string | null
          requiere_talla: boolean
          updated_at: string
        }
        Insert: {
          activo?: boolean
          categoria: string
          created_at?: string
          empresa_id: string
          es_vestuario_calzado?: boolean
          id?: string
          nombre: string
          referencia?: string | null
          requiere_talla?: boolean
          updated_at?: string
        }
        Update: {
          activo?: boolean
          categoria?: string
          created_at?: string
          empresa_id?: string
          es_vestuario_calzado?: boolean
          id?: string
          nombre?: string
          referencia?: string | null
          requiere_talla?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dotacion_catalogo_articulos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      dotacion_catalogo_tallas: {
        Row: {
          articulo_id: string
          id: string
          stock_disponible: number
          stock_minimo: number
          talla: string
          updated_at: string
        }
        Insert: {
          articulo_id: string
          id?: string
          stock_disponible?: number
          stock_minimo?: number
          talla?: string
          updated_at?: string
        }
        Update: {
          articulo_id?: string
          id?: string
          stock_disponible?: number
          stock_minimo?: number
          talla?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "dotacion_catalogo_tallas_articulo_id_fkey"
            columns: ["articulo_id"]
            isOneToOne: false
            referencedRelation: "dotacion_catalogo_articulos"
            referencedColumns: ["id"]
          },
        ]
      }
      dotacion_entregas: {
        Row: {
          acta_firmada_url: string | null
          articulo_talla_id: string | null
          buenas_condiciones: boolean
          cantidad: number
          categoria: Database["public"]["Enums"]["categoria_dotacion"]
          colaborador_id: string
          created_at: string
          empresa_id: string
          entregado_por: string | null
          estado: Database["public"]["Enums"]["estado_dotacion"]
          excepcion_motivo: string | null
          fecha_devolucion: string | null
          fecha_entrega: string
          fecha_vencimiento: string | null
          firma_confirmada: boolean
          firmado_en: string | null
          id: string
          nombre_elemento: string
          observaciones: string | null
          periodo_anio: number | null
          periodo_corte: Database["public"]["Enums"]["corte_dotacion"] | null
          talla: string | null
          tipo_entrega: Database["public"]["Enums"]["tipo_entrega_dotacion"]
          updated_at: string
          uso_observacion: string | null
          uso_verificado: boolean | null
          uso_verificado_en: string | null
        }
        Insert: {
          acta_firmada_url?: string | null
          articulo_talla_id?: string | null
          buenas_condiciones?: boolean
          cantidad?: number
          categoria: Database["public"]["Enums"]["categoria_dotacion"]
          colaborador_id: string
          created_at?: string
          empresa_id: string
          entregado_por?: string | null
          estado?: Database["public"]["Enums"]["estado_dotacion"]
          excepcion_motivo?: string | null
          fecha_devolucion?: string | null
          fecha_entrega?: string
          fecha_vencimiento?: string | null
          firma_confirmada?: boolean
          firmado_en?: string | null
          id?: string
          nombre_elemento: string
          observaciones?: string | null
          periodo_anio?: number | null
          periodo_corte?: Database["public"]["Enums"]["corte_dotacion"] | null
          talla?: string | null
          tipo_entrega?: Database["public"]["Enums"]["tipo_entrega_dotacion"]
          updated_at?: string
          uso_observacion?: string | null
          uso_verificado?: boolean | null
          uso_verificado_en?: string | null
        }
        Update: {
          acta_firmada_url?: string | null
          articulo_talla_id?: string | null
          buenas_condiciones?: boolean
          cantidad?: number
          categoria?: Database["public"]["Enums"]["categoria_dotacion"]
          colaborador_id?: string
          created_at?: string
          empresa_id?: string
          entregado_por?: string | null
          estado?: Database["public"]["Enums"]["estado_dotacion"]
          excepcion_motivo?: string | null
          fecha_devolucion?: string | null
          fecha_entrega?: string
          fecha_vencimiento?: string | null
          firma_confirmada?: boolean
          firmado_en?: string | null
          id?: string
          nombre_elemento?: string
          observaciones?: string | null
          periodo_anio?: number | null
          periodo_corte?: Database["public"]["Enums"]["corte_dotacion"] | null
          talla?: string | null
          tipo_entrega?: Database["public"]["Enums"]["tipo_entrega_dotacion"]
          updated_at?: string
          uso_observacion?: string | null
          uso_verificado?: boolean | null
          uso_verificado_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dotacion_entregas_articulo_talla_id_fkey"
            columns: ["articulo_talla_id"]
            isOneToOne: false
            referencedRelation: "dotacion_catalogo_tallas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "dotacion_entregas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dotacion_entregas_entregado_por_fkey"
            columns: ["entregado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      dotacion_kit_cargo: {
        Row: {
          articulo_id: string
          cantidad: number
          cargo_id: string
          created_at: string
          empresa_id: string
          id: string
        }
        Insert: {
          articulo_id: string
          cantidad?: number
          cargo_id: string
          created_at?: string
          empresa_id: string
          id?: string
        }
        Update: {
          articulo_id?: string
          cantidad?: number
          cargo_id?: string
          created_at?: string
          empresa_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "dotacion_kit_cargo_articulo_id_fkey"
            columns: ["articulo_id"]
            isOneToOne: false
            referencedRelation: "dotacion_catalogo_articulos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dotacion_kit_cargo_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dotacion_kit_cargo_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      elementos_proceso: {
        Row: {
          created_at: string
          descripcion: string
          id: string
          orden: number
          proceso_id: string
          proceso_relacionado_id: string | null
          tipo: string
        }
        Insert: {
          created_at?: string
          descripcion: string
          id?: string
          orden?: number
          proceso_id: string
          proceso_relacionado_id?: string | null
          tipo: string
        }
        Update: {
          created_at?: string
          descripcion?: string
          id?: string
          orden?: number
          proceso_id?: string
          proceso_relacionado_id?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "elementos_proceso_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "elementos_proceso_proceso_relacionado_id_fkey"
            columns: ["proceso_relacionado_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      empresa_identidad: {
        Row: {
          declaracion_creencias: string | null
          empresa_id: string
          proposito_superior: string | null
          updated_at: string
          updated_by: string | null
          vision: string | null
        }
        Insert: {
          declaracion_creencias?: string | null
          empresa_id: string
          proposito_superior?: string | null
          updated_at?: string
          updated_by?: string | null
          vision?: string | null
        }
        Update: {
          declaracion_creencias?: string | null
          empresa_id?: string
          proposito_superior?: string | null
          updated_at?: string
          updated_by?: string | null
          vision?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "empresa_identidad_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: true
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "empresa_identidad_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      empresa_identidad_elementos: {
        Row: {
          descripcion: string | null
          empresa_id: string
          id: string
          nombre: string
          orden: number | null
          tipo: Database["public"]["Enums"]["tipo_elemento_identidad"]
        }
        Insert: {
          descripcion?: string | null
          empresa_id: string
          id?: string
          nombre: string
          orden?: number | null
          tipo: Database["public"]["Enums"]["tipo_elemento_identidad"]
        }
        Update: {
          descripcion?: string | null
          empresa_id?: string
          id?: string
          nombre?: string
          orden?: number | null
          tipo?: Database["public"]["Enums"]["tipo_elemento_identidad"]
        }
        Relationships: [
          {
            foreignKeyName: "empresa_identidad_elementos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      empresas: {
        Row: {
          activo: boolean
          ciudad: string | null
          clima_pregunta_comunicacion: string | null
          clima_pregunta_condiciones: string | null
          clima_pregunta_desarrollo: string | null
          clima_pregunta_enps: string | null
          clima_pregunta_liderazgo: string | null
          clima_pregunta_pertenencia: string | null
          clima_pregunta_reconocimiento: string | null
          clima_umbral_cantidad: number
          clima_umbral_porcentaje: number | null
          clima_umbral_tipo: Database["public"]["Enums"]["tipo_umbral_clima"]
          color_acento: string
          color_marca: string | null
          color_secundario: string
          created_at: string
          direccion: string | null
          documental_digitos_consecutivo: number
          documental_prefijos_tipo: Json
          documental_separador_codigo: string
          documental_umbral_difusion_pct: number
          estado_facturacion: string
          fecha_fundacion: string | null
          fecha_proximo_pago: string | null
          firmante_cargo: string | null
          firmante_nombre: string | null
          id: string
          logo_url: string | null
          nit: string | null
          nombre: string
          plan_membresia: string
          precio_membresia_mensual: number | null
          riesgos_escala: Json
          siglas: string | null
          slug: string
          telefono: string | null
          umbral_anonimato_agregados: number
        }
        Insert: {
          activo?: boolean
          ciudad?: string | null
          clima_pregunta_comunicacion?: string | null
          clima_pregunta_condiciones?: string | null
          clima_pregunta_desarrollo?: string | null
          clima_pregunta_enps?: string | null
          clima_pregunta_liderazgo?: string | null
          clima_pregunta_pertenencia?: string | null
          clima_pregunta_reconocimiento?: string | null
          clima_umbral_cantidad?: number
          clima_umbral_porcentaje?: number | null
          clima_umbral_tipo?: Database["public"]["Enums"]["tipo_umbral_clima"]
          color_acento?: string
          color_marca?: string | null
          color_secundario?: string
          created_at?: string
          direccion?: string | null
          documental_digitos_consecutivo?: number
          documental_prefijos_tipo?: Json
          documental_separador_codigo?: string
          documental_umbral_difusion_pct?: number
          estado_facturacion?: string
          fecha_fundacion?: string | null
          fecha_proximo_pago?: string | null
          firmante_cargo?: string | null
          firmante_nombre?: string | null
          id?: string
          logo_url?: string | null
          nit?: string | null
          nombre: string
          plan_membresia?: string
          precio_membresia_mensual?: number | null
          riesgos_escala?: Json
          siglas?: string | null
          slug: string
          telefono?: string | null
          umbral_anonimato_agregados?: number
        }
        Update: {
          activo?: boolean
          ciudad?: string | null
          clima_pregunta_comunicacion?: string | null
          clima_pregunta_condiciones?: string | null
          clima_pregunta_desarrollo?: string | null
          clima_pregunta_enps?: string | null
          clima_pregunta_liderazgo?: string | null
          clima_pregunta_pertenencia?: string | null
          clima_pregunta_reconocimiento?: string | null
          clima_umbral_cantidad?: number
          clima_umbral_porcentaje?: number | null
          clima_umbral_tipo?: Database["public"]["Enums"]["tipo_umbral_clima"]
          color_acento?: string
          color_marca?: string | null
          color_secundario?: string
          created_at?: string
          direccion?: string | null
          documental_digitos_consecutivo?: number
          documental_prefijos_tipo?: Json
          documental_separador_codigo?: string
          documental_umbral_difusion_pct?: number
          estado_facturacion?: string
          fecha_fundacion?: string | null
          fecha_proximo_pago?: string | null
          firmante_cargo?: string | null
          firmante_nombre?: string | null
          id?: string
          logo_url?: string | null
          nit?: string | null
          nombre?: string
          plan_membresia?: string
          precio_membresia_mensual?: number | null
          riesgos_escala?: Json
          siglas?: string | null
          slug?: string
          telefono?: string | null
          umbral_anonimato_agregados?: number
        }
        Relationships: []
      }
      enlaces_evidencia_auditoria: {
        Row: {
          activo: boolean
          creado_por: string | null
          created_at: string
          empresa_id: string
          expira_en: string
          id: string
          nota: string | null
          tipo_paquete: string
          token: string
          ultima_consulta_en: string | null
          veces_consultado: number
        }
        Insert: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          empresa_id: string
          expira_en: string
          id?: string
          nota?: string | null
          tipo_paquete?: string
          token?: string
          ultima_consulta_en?: string | null
          veces_consultado?: number
        }
        Update: {
          activo?: boolean
          creado_por?: string | null
          created_at?: string
          empresa_id?: string
          expira_en?: string
          id?: string
          nota?: string | null
          tipo_paquete?: string
          token?: string
          ultima_consulta_en?: string | null
          veces_consultado?: number
        }
        Relationships: [
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "enlaces_evidencia_auditoria_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas: {
        Row: {
          created_at: string
          entrevistador_id: string | null
          estado: Database["public"]["Enums"]["estado_entrevista"]
          fecha_hora: string
          id: string
          modalidad: Database["public"]["Enums"]["modalidad_entrevista"]
          notas: string | null
          postulacion_id: string
        }
        Insert: {
          created_at?: string
          entrevistador_id?: string | null
          estado?: Database["public"]["Enums"]["estado_entrevista"]
          fecha_hora: string
          id?: string
          modalidad?: Database["public"]["Enums"]["modalidad_entrevista"]
          notas?: string | null
          postulacion_id: string
        }
        Update: {
          created_at?: string
          entrevistador_id?: string | null
          estado?: Database["public"]["Enums"]["estado_entrevista"]
          fecha_hora?: string
          id?: string
          modalidad?: Database["public"]["Enums"]["modalidad_entrevista"]
          notas?: string | null
          postulacion_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_entrevistador_id_fkey"
            columns: ["entrevistador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "entrevistas_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "postulaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      entrevistas_salida: {
        Row: {
          colaborador_id: string
          comentarios: string | null
          created_at: string
          fecha: string
          id: string
          motivo_categoria: string | null
          motivo_detalle: string | null
          realizada_por: string | null
          recomendaria_empresa: boolean | null
        }
        Insert: {
          colaborador_id: string
          comentarios?: string | null
          created_at?: string
          fecha?: string
          id?: string
          motivo_categoria?: string | null
          motivo_detalle?: string | null
          realizada_por?: string | null
          recomendaria_empresa?: boolean | null
        }
        Update: {
          colaborador_id?: string
          comentarios?: string | null
          created_at?: string
          fecha?: string
          id?: string
          motivo_categoria?: string | null
          motivo_detalle?: string | null
          realizada_por?: string | null
          recomendaria_empresa?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "entrevistas_salida_realizada_por_fkey"
            columns: ["realizada_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      escala_niveles: {
        Row: {
          descripcion_general: string | null
          empresa_id: string
          etiqueta: string
          id: string
          nivel: number
        }
        Insert: {
          descripcion_general?: string | null
          empresa_id: string
          etiqueta: string
          id?: string
          nivel: number
        }
        Update: {
          descripcion_general?: string | null
          empresa_id?: string
          etiqueta?: string
          id?: string
          nivel?: number
        }
        Relationships: [
          {
            foreignKeyName: "escala_niveles_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      etapas_proceso: {
        Row: {
          color: string
          created_at: string
          id: string
          nombre: string
          orden: number
          proceso_id: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          proceso_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          proceso_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "etapas_proceso_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluacion_items: {
        Row: {
          activo: boolean
          agregado_manualmente: boolean
          bloque: Database["public"]["Enums"]["bloque_evaluacion"]
          cargo_funcion_id: string | null
          competencia_id: string | null
          created_at: string
          criterios_congelados: Json | null
          descripcion: string | null
          evaluacion_id: string
          id: string
          orden: number | null
          origen: Database["public"]["Enums"]["origen_item_evaluacion"]
          titulo: string
        }
        Insert: {
          activo?: boolean
          agregado_manualmente?: boolean
          bloque: Database["public"]["Enums"]["bloque_evaluacion"]
          cargo_funcion_id?: string | null
          competencia_id?: string | null
          created_at?: string
          criterios_congelados?: Json | null
          descripcion?: string | null
          evaluacion_id: string
          id?: string
          orden?: number | null
          origen?: Database["public"]["Enums"]["origen_item_evaluacion"]
          titulo: string
        }
        Update: {
          activo?: boolean
          agregado_manualmente?: boolean
          bloque?: Database["public"]["Enums"]["bloque_evaluacion"]
          cargo_funcion_id?: string | null
          competencia_id?: string | null
          created_at?: string
          criterios_congelados?: Json | null
          descripcion?: string | null
          evaluacion_id?: string
          id?: string
          orden?: number | null
          origen?: Database["public"]["Enums"]["origen_item_evaluacion"]
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "evaluacion_items_cargo_funcion_id_fkey"
            columns: ["cargo_funcion_id"]
            isOneToOne: false
            referencedRelation: "cargo_funciones_principales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluacion_items_competencia_id_fkey"
            columns: ["competencia_id"]
            isOneToOne: false
            referencedRelation: "competencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluacion_items_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluacion_tareas: {
        Row: {
          completada: boolean
          evaluacion_id: string
          evaluador_colaborador_id: string
          fecha_completada: string | null
          id: string
          notificado_en: string | null
          recordatorios_enviados: number
          tipo_evaluador: Database["public"]["Enums"]["tipo_evaluador"]
        }
        Insert: {
          completada?: boolean
          evaluacion_id: string
          evaluador_colaborador_id: string
          fecha_completada?: string | null
          id?: string
          notificado_en?: string | null
          recordatorios_enviados?: number
          tipo_evaluador: Database["public"]["Enums"]["tipo_evaluador"]
        }
        Update: {
          completada?: boolean
          evaluacion_id?: string
          evaluador_colaborador_id?: string
          fecha_completada?: string | null
          id?: string
          notificado_en?: string | null
          recordatorios_enviados?: number
          tipo_evaluador?: Database["public"]["Enums"]["tipo_evaluador"]
        }
        Relationships: [
          {
            foreignKeyName: "evaluacion_tareas_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluacion_tareas_evaluador_colaborador_id_fkey"
            columns: ["evaluador_colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      evaluaciones: {
        Row: {
          ciclo_id: string
          colaborador_evaluado_id: string
          created_at: string
          id: string
          pesos_integral_congelados: Json | null
          porcentaje_avance: number
          publicado: boolean
          tenia_personal_a_cargo: boolean
        }
        Insert: {
          ciclo_id: string
          colaborador_evaluado_id: string
          created_at?: string
          id?: string
          pesos_integral_congelados?: Json | null
          porcentaje_avance?: number
          publicado?: boolean
          tenia_personal_a_cargo?: boolean
        }
        Update: {
          ciclo_id?: string
          colaborador_evaluado_id?: string
          created_at?: string
          id?: string
          pesos_integral_congelados?: Json | null
          porcentaje_avance?: number
          publicado?: boolean
          tenia_personal_a_cargo?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "evaluaciones_ciclo_id_fkey"
            columns: ["ciclo_id"]
            isOneToOne: false
            referencedRelation: "ciclos_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "evaluaciones_colaborador_evaluado_id_fkey"
            columns: ["colaborador_evaluado_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      examenes_medicos_colaborador: {
        Row: {
          colaborador_id: string
          concepto: string
          created_at: string
          entidad: string | null
          fecha_realizado: string
          id: string
          proxima_fecha: string | null
          registrado_por: string | null
          soporte_url: string | null
          tipo: string
        }
        Insert: {
          colaborador_id: string
          concepto?: string
          created_at?: string
          entidad?: string | null
          fecha_realizado: string
          id?: string
          proxima_fecha?: string | null
          registrado_por?: string | null
          soporte_url?: string | null
          tipo: string
        }
        Update: {
          colaborador_id?: string
          concepto?: string
          created_at?: string
          entidad?: string | null
          fecha_realizado?: string
          id?: string
          proxima_fecha?: string | null
          registrado_por?: string | null
          soporte_url?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "examenes_medicos_colaborador_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      externos_seguimiento: {
        Row: {
          calificacion: number | null
          colaborador_id: string
          comentario: string
          created_at: string
          empresa_id: string
          fecha: string
          id: string
          registrado_por: string | null
        }
        Insert: {
          calificacion?: number | null
          colaborador_id: string
          comentario: string
          created_at?: string
          empresa_id: string
          fecha?: string
          id?: string
          registrado_por?: string | null
        }
        Update: {
          calificacion?: number | null
          colaborador_id?: string
          comentario?: string
          created_at?: string
          empresa_id?: string
          fecha?: string
          id?: string
          registrado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "externos_seguimiento_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "externos_seguimiento_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      fechas_especiales_colaborador: {
        Row: {
          colaborador_id: string
          creado_por: string | null
          created_at: string
          descripcion: string
          fecha: string
          id: string
        }
        Insert: {
          colaborador_id: string
          creado_por?: string | null
          created_at?: string
          descripcion: string
          fecha: string
          id?: string
        }
        Update: {
          colaborador_id?: string
          creado_por?: string | null
          created_at?: string
          descripcion?: string
          fecha?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "fechas_especiales_colaborador_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      fechas_personales_colaborador: {
        Row: {
          colaborador_id: string
          en_embarazo: boolean
          fecha_baby_shower: string | null
          fecha_matrimonio: string | null
          fecha_probable_parto: string | null
          id: string
          updated_at: string
        }
        Insert: {
          colaborador_id: string
          en_embarazo?: boolean
          fecha_baby_shower?: string | null
          fecha_matrimonio?: string | null
          fecha_probable_parto?: string | null
          id?: string
          updated_at?: string
        }
        Update: {
          colaborador_id?: string
          en_embarazo?: boolean
          fecha_baby_shower?: string | null
          fecha_matrimonio?: string | null
          fecha_probable_parto?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "fechas_personales_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      flow_carta_intake: {
        Row: {
          created_at: string
          cuestionamiento_1: string
          cuestionamiento_2: string
          cuestionamiento_3: string
          cuestionario_id: string
          id: string
          razon: string
        }
        Insert: {
          created_at?: string
          cuestionamiento_1: string
          cuestionamiento_2: string
          cuestionamiento_3: string
          cuestionario_id: string
          id?: string
          razon: string
        }
        Update: {
          created_at?: string
          cuestionamiento_1?: string
          cuestionamiento_2?: string
          cuestionamiento_3?: string
          cuestionario_id?: string
          id?: string
          razon?: string
        }
        Relationships: [
          {
            foreignKeyName: "flow_carta_intake_cuestionario_id_fkey"
            columns: ["cuestionario_id"]
            isOneToOne: false
            referencedRelation: "flow_cuestionarios"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_cuestionarios: {
        Row: {
          completado_at: string | null
          correo_documentos_enviado_at: string | null
          correo_documentos_error: string | null
          created_at: string
          id: string
          liberado_at: string | null
          respuestas: Json
          updated_at: string
          usuario_id: string
        }
        Insert: {
          completado_at?: string | null
          correo_documentos_enviado_at?: string | null
          correo_documentos_error?: string | null
          created_at?: string
          id?: string
          liberado_at?: string | null
          respuestas?: Json
          updated_at?: string
          usuario_id: string
        }
        Update: {
          completado_at?: string | null
          correo_documentos_enviado_at?: string | null
          correo_documentos_error?: string | null
          created_at?: string
          id?: string
          liberado_at?: string | null
          respuestas?: Json
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flow_cuestionarios_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "flow_perfiles"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_documentos: {
        Row: {
          contenido: Json | null
          created_at: string
          cuestionario_id: string
          error_detalle: string | null
          estado: Database["public"]["Enums"]["flow_documento_estado"]
          generado_at: string | null
          id: string
          storage_path: string | null
          tipo: Database["public"]["Enums"]["flow_documento_tipo"]
        }
        Insert: {
          contenido?: Json | null
          created_at?: string
          cuestionario_id: string
          error_detalle?: string | null
          estado?: Database["public"]["Enums"]["flow_documento_estado"]
          generado_at?: string | null
          id?: string
          storage_path?: string | null
          tipo: Database["public"]["Enums"]["flow_documento_tipo"]
        }
        Update: {
          contenido?: Json | null
          created_at?: string
          cuestionario_id?: string
          error_detalle?: string | null
          estado?: Database["public"]["Enums"]["flow_documento_estado"]
          generado_at?: string | null
          id?: string
          storage_path?: string | null
          tipo?: Database["public"]["Enums"]["flow_documento_tipo"]
        }
        Relationships: [
          {
            foreignKeyName: "flow_documentos_cuestionario_id_fkey"
            columns: ["cuestionario_id"]
            isOneToOne: false
            referencedRelation: "flow_cuestionarios"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_estados_manuales: {
        Row: {
          actualizado_at: string
          colaborador_id: string
          creado_at: string
          estado: string
          id: string
          nota: string | null
        }
        Insert: {
          actualizado_at?: string
          colaborador_id: string
          creado_at?: string
          estado: string
          id?: string
          nota?: string | null
        }
        Update: {
          actualizado_at?: string
          colaborador_id?: string
          creado_at?: string
          estado?: string
          id?: string
          nota?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_estados_manuales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      flow_links_envio: {
        Row: {
          correo_destino: string | null
          creado_at: string
          etiqueta: string | null
          id: string
          modo: string
        }
        Insert: {
          correo_destino?: string | null
          creado_at?: string
          etiqueta?: string | null
          id?: string
          modo?: string
        }
        Update: {
          correo_destino?: string | null
          creado_at?: string
          etiqueta?: string | null
          id?: string
          modo?: string
        }
        Relationships: []
      }
      flow_perfiles: {
        Row: {
          autorizacion_circulo_en: string | null
          autorizacion_envio_en: string | null
          colaborador_circulo_id: string | null
          created_at: string
          email: string
          envio_link_id: string | null
          fecha_nacimiento: string | null
          id: string
          nombre_completo: string
        }
        Insert: {
          autorizacion_circulo_en?: string | null
          autorizacion_envio_en?: string | null
          colaborador_circulo_id?: string | null
          created_at?: string
          email: string
          envio_link_id?: string | null
          fecha_nacimiento?: string | null
          id: string
          nombre_completo: string
        }
        Update: {
          autorizacion_circulo_en?: string | null
          autorizacion_envio_en?: string | null
          colaborador_circulo_id?: string | null
          created_at?: string
          email?: string
          envio_link_id?: string | null
          fecha_nacimiento?: string | null
          id?: string
          nombre_completo?: string
        }
        Relationships: [
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "flow_perfiles_colaborador_circulo_id_fkey"
            columns: ["colaborador_circulo_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "flow_perfiles_envio_link_id_fkey"
            columns: ["envio_link_id"]
            isOneToOne: false
            referencedRelation: "flow_links_envio"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_pilares_links: {
        Row: {
          activo: boolean
          creado_at: string
          etiqueta: string
          id: string
        }
        Insert: {
          activo?: boolean
          creado_at?: string
          etiqueta: string
          id?: string
        }
        Update: {
          activo?: boolean
          creado_at?: string
          etiqueta?: string
          id?: string
        }
        Relationships: []
      }
      flow_pilares_sesiones: {
        Row: {
          clasificacion: Json
          correo: string
          correo_enviado_at: string | null
          correo_error: string | null
          creado_at: string
          error_detalle: string | null
          estado: Database["public"]["Enums"]["flow_pilares_estado"]
          historia: Json
          id: string
          link_id: string | null
          nombre: string
          reflexiones: Json
          resultado: Json | null
          storage_path: string | null
        }
        Insert: {
          clasificacion?: Json
          correo: string
          correo_enviado_at?: string | null
          correo_error?: string | null
          creado_at?: string
          error_detalle?: string | null
          estado?: Database["public"]["Enums"]["flow_pilares_estado"]
          historia?: Json
          id?: string
          link_id?: string | null
          nombre: string
          reflexiones?: Json
          resultado?: Json | null
          storage_path?: string | null
        }
        Update: {
          clasificacion?: Json
          correo?: string
          correo_enviado_at?: string | null
          correo_error?: string | null
          creado_at?: string
          error_detalle?: string | null
          estado?: Database["public"]["Enums"]["flow_pilares_estado"]
          historia?: Json
          id?: string
          link_id?: string | null
          nombre?: string
          reflexiones?: Json
          resultado?: Json | null
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "flow_pilares_sesiones_link_id_fkey"
            columns: ["link_id"]
            isOneToOne: false
            referencedRelation: "flow_pilares_links"
            referencedColumns: ["id"]
          },
        ]
      }
      flow_resultados: {
        Row: {
          aspectos: Json
          calculado_at: string
          cuestionario_id: string
          id: string
        }
        Insert: {
          aspectos: Json
          calculado_at?: string
          cuestionario_id: string
          id?: string
        }
        Update: {
          aspectos?: Json
          calculado_at?: string
          cuestionario_id?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "flow_resultados_cuestionario_id_fkey"
            columns: ["cuestionario_id"]
            isOneToOne: false
            referencedRelation: "flow_cuestionarios"
            referencedColumns: ["id"]
          },
        ]
      }
      guia_del_flow: {
        Row: {
          colaborador_id: string
          created_at: string
          cuestionario_flow_id: string | null
          documento_pdf_url: string | null
          etapa_evolucion_personal: string | null
          fecha_aplicacion: string
          id: string
          informe_colaborador: string | null
          informe_colaborador_generado_at: string | null
          informe_lider: string | null
          informe_lider_generado_at: string | null
          manejo_emocional: string | null
          motivaciones_profundas: string | null
          origen_flow: string | null
          perfil_narrativo_completo: string | null
          proposito: string | null
          respuestas_cuestionario: Json | null
          senales_apoyo: Json | null
          talentos_naturales: string | null
          temperamento: string | null
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          cuestionario_flow_id?: string | null
          documento_pdf_url?: string | null
          etapa_evolucion_personal?: string | null
          fecha_aplicacion?: string
          id?: string
          informe_colaborador?: string | null
          informe_colaborador_generado_at?: string | null
          informe_lider?: string | null
          informe_lider_generado_at?: string | null
          manejo_emocional?: string | null
          motivaciones_profundas?: string | null
          origen_flow?: string | null
          perfil_narrativo_completo?: string | null
          proposito?: string | null
          respuestas_cuestionario?: Json | null
          senales_apoyo?: Json | null
          talentos_naturales?: string | null
          temperamento?: string | null
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          cuestionario_flow_id?: string | null
          documento_pdf_url?: string | null
          etapa_evolucion_personal?: string | null
          fecha_aplicacion?: string
          id?: string
          informe_colaborador?: string | null
          informe_colaborador_generado_at?: string | null
          informe_lider?: string | null
          informe_lider_generado_at?: string | null
          manejo_emocional?: string | null
          motivaciones_profundas?: string | null
          origen_flow?: string | null
          perfil_narrativo_completo?: string | null
          proposito?: string | null
          respuestas_cuestionario?: Json | null
          senales_apoyo?: Json | null
          talentos_naturales?: string | null
          temperamento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      guia_del_flow_invitaciones: {
        Row: {
          colaborador_id: string
          creado_por: string | null
          created_at: string
          id: string
          token: string
          usado_at: string | null
          usado_por_usuario_flow_id: string | null
        }
        Insert: {
          colaborador_id: string
          creado_por?: string | null
          created_at?: string
          id?: string
          token?: string
          usado_at?: string | null
          usado_por_usuario_flow_id?: string | null
        }
        Update: {
          colaborador_id?: string
          creado_por?: string | null
          created_at?: string
          id?: string
          token?: string
          usado_at?: string | null
          usado_por_usuario_flow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "guia_del_flow_invitaciones_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      guia_del_flow_sincronizaciones: {
        Row: {
          colaborador_id: string | null
          correo: string
          detalle: string | null
          empresa_id: string | null
          guia_del_flow_id: string | null
          id: string
          intentado_at: string
          nombre_flow: string | null
          resultado: string
        }
        Insert: {
          colaborador_id?: string | null
          correo: string
          detalle?: string | null
          empresa_id?: string | null
          guia_del_flow_id?: string | null
          id?: string
          intentado_at?: string
          nombre_flow?: string | null
          resultado: string
        }
        Update: {
          colaborador_id?: string | null
          correo?: string
          detalle?: string | null
          empresa_id?: string | null
          guia_del_flow_id?: string | null
          id?: string
          intentado_at?: string
          nombre_flow?: string | null
          resultado?: string
        }
        Relationships: [
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guia_del_flow_sincronizaciones_guia_del_flow_id_fkey"
            columns: ["guia_del_flow_id"]
            isOneToOne: false
            referencedRelation: "guia_del_flow"
            referencedColumns: ["id"]
          },
        ]
      }
      hallazgos_auditoria: {
        Row: {
          auditoria_id: string
          codigo: string | null
          created_at: string
          descripcion: string
          estado: string
          fecha_cierre: string | null
          fecha_deteccion: string
          id: string
          proceso_id: string | null
          requisito_incumplido: string | null
          responsable_id: string | null
          tipo: string
          updated_at: string
        }
        Insert: {
          auditoria_id: string
          codigo?: string | null
          created_at?: string
          descripcion: string
          estado?: string
          fecha_cierre?: string | null
          fecha_deteccion?: string
          id?: string
          proceso_id?: string | null
          requisito_incumplido?: string | null
          responsable_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Update: {
          auditoria_id?: string
          codigo?: string | null
          created_at?: string
          descripcion?: string
          estado?: string
          fecha_cierre?: string | null
          fecha_deteccion?: string
          id?: string
          proceso_id?: string | null
          requisito_incumplido?: string | null
          responsable_id?: string | null
          tipo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hallazgos_auditoria_auditoria_id_fkey"
            columns: ["auditoria_id"]
            isOneToOne: false
            referencedRelation: "auditorias_internas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hallazgos_auditoria_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      historial_movimientos: {
        Row: {
          cargo_anterior_id: string | null
          cargo_nuevo_id: string | null
          colaborador_id: string
          created_at: string
          descripcion: string | null
          fecha: string
          gravedad: string | null
          id: string
          registrado_por: string | null
          soporte_url: string | null
          tipo: string | null
        }
        Insert: {
          cargo_anterior_id?: string | null
          cargo_nuevo_id?: string | null
          colaborador_id: string
          created_at?: string
          descripcion?: string | null
          fecha?: string
          gravedad?: string | null
          id?: string
          registrado_por?: string | null
          soporte_url?: string | null
          tipo?: string | null
        }
        Update: {
          cargo_anterior_id?: string | null
          cargo_nuevo_id?: string | null
          colaborador_id?: string
          created_at?: string
          descripcion?: string | null
          fecha?: string
          gravedad?: string | null
          id?: string
          registrado_por?: string | null
          soporte_url?: string | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "historial_movimientos_cargo_anterior_id_fkey"
            columns: ["cargo_anterior_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historial_movimientos_cargo_nuevo_id_fkey"
            columns: ["cargo_nuevo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "historial_movimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "historial_movimientos_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      hoja_vida_formacion: {
        Row: {
          colaborador_id: string
          created_at: string
          documento_url: string | null
          fecha_fin: string | null
          fecha_inicio: string | null
          fecha_vencimiento: string | null
          id: string
          institucion: string | null
          tipo: string | null
          titulo: string
          verificado: boolean
          verificado_por: string | null
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          documento_url?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          fecha_vencimiento?: string | null
          id?: string
          institucion?: string | null
          tipo?: string | null
          titulo: string
          verificado?: boolean
          verificado_por?: string | null
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          documento_url?: string | null
          fecha_fin?: string | null
          fecha_inicio?: string | null
          fecha_vencimiento?: string | null
          id?: string
          institucion?: string | null
          tipo?: string | null
          titulo?: string
          verificado?: boolean
          verificado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "hoja_vida_formacion_verificado_por_fkey"
            columns: ["verificado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      incapacidades_colaborador: {
        Row: {
          colaborador_id: string
          created_at: string
          dias: number | null
          entidad_emisora: string | null
          fecha_fin: string
          fecha_inicio: string
          id: string
          registrada_por: string | null
          soporte_url: string | null
          tipo: Database["public"]["Enums"]["tipo_incapacidad"]
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          dias?: number | null
          entidad_emisora?: string | null
          fecha_fin: string
          fecha_inicio: string
          id?: string
          registrada_por?: string | null
          soporte_url?: string | null
          tipo?: Database["public"]["Enums"]["tipo_incapacidad"]
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          dias?: number | null
          entidad_emisora?: string | null
          fecha_fin?: string
          fecha_inicio?: string
          id?: string
          registrada_por?: string | null
          soporte_url?: string | null
          tipo?: Database["public"]["Enums"]["tipo_incapacidad"]
        }
        Relationships: [
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "incapacidades_colaborador_registrada_por_fkey"
            columns: ["registrada_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      indicadores_proceso: {
        Row: {
          activo: boolean
          created_at: string
          formula: string | null
          frecuencia_medicion: string | null
          id: string
          meta: number | null
          nombre: string
          objetivo: string | null
          proceso_id: string
          recursos: string | null
          responsable_id: string | null
          sentido: string
          unidad: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          formula?: string | null
          frecuencia_medicion?: string | null
          id?: string
          meta?: number | null
          nombre: string
          objetivo?: string | null
          proceso_id: string
          recursos?: string | null
          responsable_id?: string | null
          sentido?: string
          unidad?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          formula?: string | null
          frecuencia_medicion?: string | null
          id?: string
          meta?: number | null
          nombre?: string
          objetivo?: string | null
          proceso_id?: string
          recursos?: string | null
          responsable_id?: string | null
          sentido?: string
          unidad?: string
        }
        Relationships: [
          {
            foreignKeyName: "indicadores_proceso_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "indicadores_proceso_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      induccion_item_clave: {
        Row: {
          correcta: number
          item_id: string
        }
        Insert: {
          correcta: number
          item_id: string
        }
        Update: {
          correcta?: number
          item_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "induccion_item_clave_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: true
            referencedRelation: "induccion_items"
            referencedColumns: ["id"]
          },
        ]
      }
      induccion_items: {
        Row: {
          activo: boolean
          cargo_id: string | null
          categoria: Database["public"]["Enums"]["categoria_induccion"]
          created_at: string
          curso_id: string | null
          descripcion: string | null
          empresa_id: string
          id: string
          opciones: Json | null
          orden: number | null
          pregunta: string | null
          titulo: string
        }
        Insert: {
          activo?: boolean
          cargo_id?: string | null
          categoria?: Database["public"]["Enums"]["categoria_induccion"]
          created_at?: string
          curso_id?: string | null
          descripcion?: string | null
          empresa_id: string
          id?: string
          opciones?: Json | null
          orden?: number | null
          pregunta?: string | null
          titulo: string
        }
        Update: {
          activo?: boolean
          cargo_id?: string | null
          categoria?: Database["public"]["Enums"]["categoria_induccion"]
          created_at?: string
          curso_id?: string | null
          descripcion?: string | null
          empresa_id?: string
          id?: string
          opciones?: Json | null
          orden?: number | null
          pregunta?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "induccion_items_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "induccion_items_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "induccion_items_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      informes_revision_direccion: {
        Row: {
          cambios_contexto: string | null
          decisiones: string | null
          empresa_id: string
          id: string
          periodo_fin: string
          periodo_inicio: string
          updated_at: string
        }
        Insert: {
          cambios_contexto?: string | null
          decisiones?: string | null
          empresa_id: string
          id?: string
          periodo_fin: string
          periodo_inicio: string
          updated_at?: string
        }
        Update: {
          cambios_contexto?: string | null
          decisiones?: string | null
          empresa_id?: string
          id?: string
          periodo_fin?: string
          periodo_inicio?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "informes_revision_direccion_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      interacciones_proceso: {
        Row: {
          created_at: string
          descripcion: string | null
          id: string
          proceso_destino_id: string
          proceso_origen_id: string
          tipo: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          id?: string
          proceso_destino_id: string
          proceso_origen_id: string
          tipo?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          id?: string
          proceso_destino_id?: string
          proceso_origen_id?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "interacciones_proceso_proceso_destino_id_fkey"
            columns: ["proceso_destino_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interacciones_proceso_proceso_origen_id_fkey"
            columns: ["proceso_origen_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      match_evaluacion_detalles: {
        Row: {
          categoria: Database["public"]["Enums"]["categoria_criterio"]
          created_at: string
          criterio_id: string | null
          descripcion_criterio: string
          evaluacion_id: string
          evidencia: string | null
          id: string
          motivo: string | null
          peso: number
          puntaje: number | null
          resultado: Database["public"]["Enums"]["resultado_criterio"]
          tipo: Database["public"]["Enums"]["tipo_criterio"]
        }
        Insert: {
          categoria: Database["public"]["Enums"]["categoria_criterio"]
          created_at?: string
          criterio_id?: string | null
          descripcion_criterio: string
          evaluacion_id: string
          evidencia?: string | null
          id?: string
          motivo?: string | null
          peso: number
          puntaje?: number | null
          resultado: Database["public"]["Enums"]["resultado_criterio"]
          tipo: Database["public"]["Enums"]["tipo_criterio"]
        }
        Update: {
          categoria?: Database["public"]["Enums"]["categoria_criterio"]
          created_at?: string
          criterio_id?: string | null
          descripcion_criterio?: string
          evaluacion_id?: string
          evidencia?: string | null
          id?: string
          motivo?: string | null
          peso?: number
          puntaje?: number | null
          resultado?: Database["public"]["Enums"]["resultado_criterio"]
          tipo?: Database["public"]["Enums"]["tipo_criterio"]
        }
        Relationships: [
          {
            foreignKeyName: "match_evaluacion_detalles_criterio_id_fkey"
            columns: ["criterio_id"]
            isOneToOne: false
            referencedRelation: "criterios_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_evaluacion_detalles_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "match_evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      match_evaluaciones: {
        Row: {
          brechas: Json
          calculada_por: string | null
          clasificacion: string
          cobertura: number
          created_at: string
          empresa_id: string
          fortalezas: Json
          id: string
          obligatorios_estado: string
          postulacion_id: string
          provisional: boolean
          puntaje: number | null
          vacante_id: string
          version_perfil: string | null
          version_reglas: string
          vigente: boolean
        }
        Insert: {
          brechas?: Json
          calculada_por?: string | null
          clasificacion: string
          cobertura: number
          created_at?: string
          empresa_id: string
          fortalezas?: Json
          id?: string
          obligatorios_estado: string
          postulacion_id: string
          provisional?: boolean
          puntaje?: number | null
          vacante_id: string
          version_perfil?: string | null
          version_reglas: string
          vigente?: boolean
        }
        Update: {
          brechas?: Json
          calculada_por?: string | null
          clasificacion?: string
          cobertura?: number
          created_at?: string
          empresa_id?: string
          fortalezas?: Json
          id?: string
          obligatorios_estado?: string
          postulacion_id?: string
          provisional?: boolean
          puntaje?: number | null
          vacante_id?: string
          version_perfil?: string | null
          version_reglas?: string
          vigente?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "match_evaluaciones_calculada_por_fkey"
            columns: ["calculada_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_evaluaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_evaluaciones_postulacion_id_fkey"
            columns: ["postulacion_id"]
            isOneToOne: false
            referencedRelation: "postulaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "match_evaluaciones_vacante_id_fkey"
            columns: ["vacante_id"]
            isOneToOne: false
            referencedRelation: "vacantes"
            referencedColumns: ["id"]
          },
        ]
      }
      matriz_comunicaciones: {
        Row: {
          a_quien: string
          como: string
          created_at: string
          empresa_id: string
          frecuencia: string | null
          id: string
          observaciones: string | null
          proceso_id: string | null
          que_comunicar: string
          responsable_id: string | null
          ultima_fecha: string | null
          updated_at: string
        }
        Insert: {
          a_quien: string
          como: string
          created_at?: string
          empresa_id: string
          frecuencia?: string | null
          id?: string
          observaciones?: string | null
          proceso_id?: string | null
          que_comunicar: string
          responsable_id?: string | null
          ultima_fecha?: string | null
          updated_at?: string
        }
        Update: {
          a_quien?: string
          como?: string
          created_at?: string
          empresa_id?: string
          frecuencia?: string | null
          id?: string
          observaciones?: string | null
          proceso_id?: string | null
          que_comunicar?: string
          responsable_id?: string | null
          ultima_fecha?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "matriz_comunicaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_comunicaciones_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      matriz_riesgos_controles: {
        Row: {
          acciones_a_realizar: string | null
          categoria: string
          consecuencia: string | null
          control: string | null
          created_at: string
          empresa_id: string
          estado: string
          fecha_ultima_revision: string | null
          frecuencia_revision: string | null
          grado_efectividad_control: number | null
          grado_impacto: number
          grado_probabilidad: number
          id: string
          marco_normativo: string
          proceso_id: string | null
          responsable_id: string | null
          riesgo: string
          tipo: string
        }
        Insert: {
          acciones_a_realizar?: string | null
          categoria?: string
          consecuencia?: string | null
          control?: string | null
          created_at?: string
          empresa_id: string
          estado?: string
          fecha_ultima_revision?: string | null
          frecuencia_revision?: string | null
          grado_efectividad_control?: number | null
          grado_impacto?: number
          grado_probabilidad?: number
          id?: string
          marco_normativo: string
          proceso_id?: string | null
          responsable_id?: string | null
          riesgo: string
          tipo?: string
        }
        Update: {
          acciones_a_realizar?: string | null
          categoria?: string
          consecuencia?: string | null
          control?: string | null
          created_at?: string
          empresa_id?: string
          estado?: string
          fecha_ultima_revision?: string | null
          frecuencia_revision?: string | null
          grado_efectividad_control?: number | null
          grado_impacto?: number
          grado_probabilidad?: number
          id?: string
          marco_normativo?: string
          proceso_id?: string | null
          responsable_id?: string | null
          riesgo?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "matriz_riesgos_controles_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "matriz_riesgos_controles_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      mediciones_indicador: {
        Row: {
          created_at: string
          fecha_medicion: string
          id: string
          indicador_id: string
          observaciones: string | null
          periodo: string
          valor: number
        }
        Insert: {
          created_at?: string
          fecha_medicion?: string
          id?: string
          indicador_id: string
          observaciones?: string | null
          periodo: string
          valor: number
        }
        Update: {
          created_at?: string
          fecha_medicion?: string
          id?: string
          indicador_id?: string
          observaciones?: string | null
          periodo?: string
          valor?: number
        }
        Relationships: [
          {
            foreignKeyName: "mediciones_indicador_indicador_id_fkey"
            columns: ["indicador_id"]
            isOneToOne: false
            referencedRelation: "indicadores_proceso"
            referencedColumns: ["id"]
          },
        ]
      }
      mensajes_directos: {
        Row: {
          contenido: string
          created_at: string
          destinatario_id: string
          empresa_id: string
          id: string
          leido: boolean
          leido_en: string | null
          remitente_id: string
        }
        Insert: {
          contenido: string
          created_at?: string
          destinatario_id: string
          empresa_id: string
          id?: string
          leido?: boolean
          leido_en?: string | null
          remitente_id: string
        }
        Update: {
          contenido?: string
          created_at?: string
          destinatario_id?: string
          empresa_id?: string
          id?: string
          leido?: boolean
          leido_en?: string | null
          remitente_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mensajes_directos_destinatario_id_fkey"
            columns: ["destinatario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_directos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mensajes_directos_remitente_id_fkey"
            columns: ["remitente_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_asistente_conversaciones: {
        Row: {
          categoria: string | null
          created_at: string
          id: string
          pregunta: string
          respuesta: string | null
          usuario_id: string
          util: boolean | null
        }
        Insert: {
          categoria?: string | null
          created_at?: string
          id?: string
          pregunta: string
          respuesta?: string | null
          usuario_id: string
          util?: boolean | null
        }
        Update: {
          categoria?: string | null
          created_at?: string
          id?: string
          pregunta?: string
          respuesta?: string | null
          usuario_id?: string
          util?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "nexa_asistente_conversaciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_curso_opciones: {
        Row: {
          correcta: boolean
          id: string
          orden: number
          pregunta_id: string
          texto: string
        }
        Insert: {
          correcta?: boolean
          id?: string
          orden?: number
          pregunta_id: string
          texto: string
        }
        Update: {
          correcta?: boolean
          id?: string
          orden?: number
          pregunta_id?: string
          texto?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_curso_opciones_pregunta_id_fkey"
            columns: ["pregunta_id"]
            isOneToOne: false
            referencedRelation: "nexa_curso_preguntas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_curso_preguntas: {
        Row: {
          created_at: string
          curso_id: string
          enunciado: string
          id: string
          orden: number
        }
        Insert: {
          created_at?: string
          curso_id: string
          enunciado: string
          id?: string
          orden?: number
        }
        Update: {
          created_at?: string
          curso_id?: string
          enunciado?: string
          id?: string
          orden?: number
        }
        Relationships: [
          {
            foreignKeyName: "nexa_curso_preguntas_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_cursos: {
        Row: {
          activo: boolean
          categoria: string | null
          contenido_archivo_nombre: string | null
          contenido_archivo_path: string | null
          contenido_url: string | null
          created_at: string
          curso_previo_id: string | null
          descripcion: string | null
          duracion_minutos: number | null
          empresa_id: string
          id: string
          puntos_otorgados: number
          quiz_umbral_aprobacion: number
          titulo: string
        }
        Insert: {
          activo?: boolean
          categoria?: string | null
          contenido_archivo_nombre?: string | null
          contenido_archivo_path?: string | null
          contenido_url?: string | null
          created_at?: string
          curso_previo_id?: string | null
          descripcion?: string | null
          duracion_minutos?: number | null
          empresa_id: string
          id?: string
          puntos_otorgados?: number
          quiz_umbral_aprobacion?: number
          titulo: string
        }
        Update: {
          activo?: boolean
          categoria?: string | null
          contenido_archivo_nombre?: string | null
          contenido_archivo_path?: string | null
          contenido_url?: string | null
          created_at?: string
          curso_previo_id?: string | null
          descripcion?: string | null
          duracion_minutos?: number | null
          empresa_id?: string
          id?: string
          puntos_otorgados?: number
          quiz_umbral_aprobacion?: number
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_cursos_curso_previo_id_fkey"
            columns: ["curso_previo_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_cursos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_directorio_aliados: {
        Row: {
          contacto: string | null
          empresa_id: string
          id: string
          nombre: string
          notas: string | null
          tipo: string | null
        }
        Insert: {
          contacto?: string | null
          empresa_id: string
          id?: string
          nombre: string
          notas?: string | null
          tipo?: string | null
        }
        Update: {
          contacto?: string | null
          empresa_id?: string
          id?: string
          nombre?: string
          notas?: string | null
          tipo?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nexa_directorio_aliados_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_documentos_politica: {
        Row: {
          activo: boolean
          archivo_url: string | null
          categoria: string
          contenido: string
          created_at: string
          empresa_id: string
          id: string
          subido_por: string | null
          titulo: string
        }
        Insert: {
          activo?: boolean
          archivo_url?: string | null
          categoria?: string
          contenido: string
          created_at?: string
          empresa_id: string
          id?: string
          subido_por?: string | null
          titulo: string
        }
        Update: {
          activo?: boolean
          archivo_url?: string | null
          categoria?: string
          contenido?: string
          created_at?: string
          empresa_id?: string
          id?: string
          subido_por?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_documentos_politica_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_documentos_politica_subido_por_fkey"
            columns: ["subido_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_feed_publicaciones: {
        Row: {
          archivo_nombre: string | null
          archivo_tamano_bytes: number | null
          archivo_url: string | null
          autor_id: string | null
          contenido: string | null
          created_at: string
          empresa_id: string
          fijado: boolean
          id: string
          imagen_url: string | null
          link_preview_descripcion: string | null
          link_preview_imagen: string | null
          link_preview_titulo: string | null
          link_url: string | null
          tipo: Database["public"]["Enums"]["tipo_publicacion"]
          tipo_adjunto: Database["public"]["Enums"]["tipo_adjunto_feed"]
          titulo: string
        }
        Insert: {
          archivo_nombre?: string | null
          archivo_tamano_bytes?: number | null
          archivo_url?: string | null
          autor_id?: string | null
          contenido?: string | null
          created_at?: string
          empresa_id: string
          fijado?: boolean
          id?: string
          imagen_url?: string | null
          link_preview_descripcion?: string | null
          link_preview_imagen?: string | null
          link_preview_titulo?: string | null
          link_url?: string | null
          tipo?: Database["public"]["Enums"]["tipo_publicacion"]
          tipo_adjunto?: Database["public"]["Enums"]["tipo_adjunto_feed"]
          titulo: string
        }
        Update: {
          archivo_nombre?: string | null
          archivo_tamano_bytes?: number | null
          archivo_url?: string | null
          autor_id?: string | null
          contenido?: string | null
          created_at?: string
          empresa_id?: string
          fijado?: boolean
          id?: string
          imagen_url?: string | null
          link_preview_descripcion?: string | null
          link_preview_imagen?: string | null
          link_preview_titulo?: string | null
          link_url?: string | null
          tipo?: Database["public"]["Enums"]["tipo_publicacion"]
          tipo_adjunto?: Database["public"]["Enums"]["tipo_adjunto_feed"]
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_feed_publicaciones_autor_id_fkey"
            columns: ["autor_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_feed_publicaciones_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_feed_reacciones: {
        Row: {
          created_at: string
          id: string
          publicacion_id: string
          tipo: string
          usuario_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          publicacion_id: string
          tipo?: string
          usuario_id: string
        }
        Update: {
          created_at?: string
          id?: string
          publicacion_id?: string
          tipo?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_feed_reacciones_publicacion_id_fkey"
            columns: ["publicacion_id"]
            isOneToOne: false
            referencedRelation: "nexa_feed_publicaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_feed_reacciones_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_insignias: {
        Row: {
          criterio_otorgamiento: string | null
          descripcion: string | null
          empresa_id: string
          icono: string | null
          id: string
          nombre: string
        }
        Insert: {
          criterio_otorgamiento?: string | null
          descripcion?: string | null
          empresa_id: string
          icono?: string | null
          id?: string
          nombre: string
        }
        Update: {
          criterio_otorgamiento?: string | null
          descripcion?: string | null
          empresa_id?: string
          icono?: string | null
          id?: string
          nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_insignias_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_carriles: {
        Row: {
          created_at: string
          id: string
          nombre: string
          orden: number
          reto_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          reto_id: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          reto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_carriles_reto_id_fkey"
            columns: ["reto_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_retos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_cazas: {
        Row: {
          colaborador_id: string
          comentario: string | null
          created_at: string
          id: string
          paso_id: string
          reto_id: string
          tipo_desperdicio: string
        }
        Insert: {
          colaborador_id: string
          comentario?: string | null
          created_at?: string
          id?: string
          paso_id: string
          reto_id: string
          tipo_desperdicio: string
        }
        Update: {
          colaborador_id?: string
          comentario?: string | null
          created_at?: string
          id?: string
          paso_id?: string
          reto_id?: string
          tipo_desperdicio?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_paso_id_fkey"
            columns: ["paso_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_pasos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_cazas_reto_id_fkey"
            columns: ["reto_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_retos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_pasos: {
        Row: {
          carril_id: string
          clasificacion: string | null
          created_at: string
          descripcion: string
          documento_sistema: string | null
          id: string
          orden: number
          reto_id: string
          tiempo_espera_min: number
          tiempo_trabajo_min: number
        }
        Insert: {
          carril_id: string
          clasificacion?: string | null
          created_at?: string
          descripcion: string
          documento_sistema?: string | null
          id?: string
          orden?: number
          reto_id: string
          tiempo_espera_min?: number
          tiempo_trabajo_min?: number
        }
        Update: {
          carril_id?: string
          clasificacion?: string | null
          created_at?: string
          descripcion?: string
          documento_sistema?: string | null
          id?: string
          orden?: number
          reto_id?: string
          tiempo_espera_min?: number
          tiempo_trabajo_min?: number
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_pasos_carril_id_fkey"
            columns: ["carril_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_carriles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_pasos_reto_id_fkey"
            columns: ["reto_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_retos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_propuestas: {
        Row: {
          accion: string
          acpm_id: string | null
          ahorro_estimado_min: number
          colaborador_id: string
          created_at: string
          descripcion: string
          estado: string
          id: string
          paso_id: string | null
          puntos_aprobacion_otorgados: boolean
          reto_id: string
        }
        Insert: {
          accion?: string
          acpm_id?: string | null
          ahorro_estimado_min?: number
          colaborador_id: string
          created_at?: string
          descripcion: string
          estado?: string
          id?: string
          paso_id?: string | null
          puntos_aprobacion_otorgados?: boolean
          reto_id: string
        }
        Update: {
          accion?: string
          acpm_id?: string | null
          ahorro_estimado_min?: number
          colaborador_id?: string
          created_at?: string
          descripcion?: string
          estado?: string
          id?: string
          paso_id?: string | null
          puntos_aprobacion_otorgados?: boolean
          reto_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_propuestas_acpm_id_fkey"
            columns: ["acpm_id"]
            isOneToOne: false
            referencedRelation: "acpm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_paso_id_fkey"
            columns: ["paso_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_pasos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_propuestas_reto_id_fkey"
            columns: ["reto_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_retos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_retos: {
        Row: {
          cerrado_en: string | null
          creado_por: string | null
          created_at: string
          descripcion: string | null
          empresa_id: string
          estado: string
          fecha_limite: string | null
          fin_proceso: string | null
          id: string
          inicio_proceso: string | null
          proceso_id: string | null
          puntos_caceria_otorgados: boolean
          puntos_rediseno_otorgados: boolean
          titulo: string
        }
        Insert: {
          cerrado_en?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id: string
          estado?: string
          fecha_limite?: string | null
          fin_proceso?: string | null
          id?: string
          inicio_proceso?: string | null
          proceso_id?: string | null
          puntos_caceria_otorgados?: boolean
          puntos_rediseno_otorgados?: boolean
          titulo: string
        }
        Update: {
          cerrado_en?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id?: string
          estado?: string
          fecha_limite?: string | null
          fin_proceso?: string | null
          id?: string
          inicio_proceso?: string | null
          proceso_id?: string | null
          puntos_caceria_otorgados?: boolean
          puntos_rediseno_otorgados?: boolean
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_retos_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_makigami_votos: {
        Row: {
          colaborador_id: string
          created_at: string
          propuesta_id: string
        }
        Insert: {
          colaborador_id: string
          created_at?: string
          propuesta_id: string
        }
        Update: {
          colaborador_id?: string
          created_at?: string
          propuesta_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_makigami_votos_propuesta_id_fkey"
            columns: ["propuesta_id"]
            isOneToOne: false
            referencedRelation: "nexa_makigami_propuestas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_reconocimiento_categorias: {
        Row: {
          activa: boolean
          creado_en: string
          descripcion: string | null
          empresa_id: string
          id: string
          nombre: string
          orden: number
          puntos: number
        }
        Insert: {
          activa?: boolean
          creado_en?: string
          descripcion?: string | null
          empresa_id: string
          id?: string
          nombre: string
          orden?: number
          puntos?: number
        }
        Update: {
          activa?: boolean
          creado_en?: string
          descripcion?: string | null
          empresa_id?: string
          id?: string
          nombre?: string
          orden?: number
          puntos?: number
        }
        Relationships: [
          {
            foreignKeyName: "nexa_reconocimiento_categorias_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_reconocimientos: {
        Row: {
          categoria_id: string | null
          colaborador_id: string
          evaluacion_origen_id: string | null
          id: string
          insignia_id: string | null
          motivo: string | null
          otorgado_en: string
          otorgado_por: string | null
          puntos: number
        }
        Insert: {
          categoria_id?: string | null
          colaborador_id: string
          evaluacion_origen_id?: string | null
          id?: string
          insignia_id?: string | null
          motivo?: string | null
          otorgado_en?: string
          otorgado_por?: string | null
          puntos?: number
        }
        Update: {
          categoria_id?: string | null
          colaborador_id?: string
          evaluacion_origen_id?: string | null
          id?: string
          insignia_id?: string | null
          motivo?: string | null
          otorgado_en?: string
          otorgado_por?: string | null
          puntos?: number
        }
        Relationships: [
          {
            foreignKeyName: "nexa_reconocimientos_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "nexa_reconocimiento_categorias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_evaluacion_origen_id_fkey"
            columns: ["evaluacion_origen_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_insignia_id_fkey"
            columns: ["insignia_id"]
            isOneToOne: false
            referencedRelation: "nexa_insignias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_reconocimientos_otorgado_por_fkey"
            columns: ["otorgado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_rutas_formacion: {
        Row: {
          alerta_origen_id: string | null
          asignado_en: string
          colaborador_id: string
          completado_en: string | null
          curso_id: string
          estado: Database["public"]["Enums"]["estado_curso_colaborador"]
          evidencia_url: string | null
          fecha_limite: string | null
          id: string
          pdi_origen_id: string | null
          progreso_pct: number
          quiz_aprobado_en: string | null
          quiz_intentos: number
          quiz_puntaje_pct: number | null
          verificacion_saber_origen_id: string | null
        }
        Insert: {
          alerta_origen_id?: string | null
          asignado_en?: string
          colaborador_id: string
          completado_en?: string | null
          curso_id: string
          estado?: Database["public"]["Enums"]["estado_curso_colaborador"]
          evidencia_url?: string | null
          fecha_limite?: string | null
          id?: string
          pdi_origen_id?: string | null
          progreso_pct?: number
          quiz_aprobado_en?: string | null
          quiz_intentos?: number
          quiz_puntaje_pct?: number | null
          verificacion_saber_origen_id?: string | null
        }
        Update: {
          alerta_origen_id?: string | null
          asignado_en?: string
          colaborador_id?: string
          completado_en?: string | null
          curso_id?: string
          estado?: Database["public"]["Enums"]["estado_curso_colaborador"]
          evidencia_url?: string | null
          fecha_limite?: string | null
          id?: string
          pdi_origen_id?: string | null
          progreso_pct?: number
          quiz_aprobado_en?: string | null
          quiz_intentos?: number
          quiz_puntaje_pct?: number | null
          verificacion_saber_origen_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nexa_rutas_formacion_alerta_origen_id_fkey"
            columns: ["alerta_origen_id"]
            isOneToOne: false
            referencedRelation: "alertas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_alerta_origen_id_fkey"
            columns: ["alerta_origen_id"]
            isOneToOne: false
            referencedRelation: "v_alertas_proximas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_pdi_origen_id_fkey"
            columns: ["pdi_origen_id"]
            isOneToOne: false
            referencedRelation: "planes_desarrollo"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_formacion_verificacion_saber_origen_id_fkey"
            columns: ["verificacion_saber_origen_id"]
            isOneToOne: false
            referencedRelation: "verificaciones_saber"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_rutas_por_cargo: {
        Row: {
          cargo_id: string
          curso_id: string
          id: string
          nivel_riesgo: Database["public"]["Enums"]["nivel_riesgo_cargo"]
          obligatorio: boolean
        }
        Insert: {
          cargo_id: string
          curso_id: string
          id?: string
          nivel_riesgo?: Database["public"]["Enums"]["nivel_riesgo_cargo"]
          obligatorio?: boolean
        }
        Update: {
          cargo_id?: string
          curso_id?: string
          id?: string
          nivel_riesgo?: Database["public"]["Enums"]["nivel_riesgo_cargo"]
          obligatorio?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "nexa_rutas_por_cargo_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_rutas_por_cargo_curso_id_fkey"
            columns: ["curso_id"]
            isOneToOne: false
            referencedRelation: "nexa_cursos"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_simulacro_hallazgos: {
        Row: {
          acpm_id: string | null
          categoria: string
          creado_en: string
          descripcion: string
          id: string
          severidad: string
          simulacro_id: string
        }
        Insert: {
          acpm_id?: string | null
          categoria?: string
          creado_en?: string
          descripcion: string
          id?: string
          severidad?: string
          simulacro_id: string
        }
        Update: {
          acpm_id?: string | null
          categoria?: string
          creado_en?: string
          descripcion?: string
          id?: string
          severidad?: string
          simulacro_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_simulacro_hallazgos_acpm_id_fkey"
            columns: ["acpm_id"]
            isOneToOne: false
            referencedRelation: "acpm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_simulacro_hallazgos_simulacro_id_fkey"
            columns: ["simulacro_id"]
            isOneToOne: false
            referencedRelation: "nexa_simulacros"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_simulacro_participantes: {
        Row: {
          asistio: boolean
          calificacion_desempeno: number | null
          colaborador_id: string
          id: string
          simulacro_id: string
        }
        Insert: {
          asistio?: boolean
          calificacion_desempeno?: number | null
          colaborador_id: string
          id?: string
          simulacro_id: string
        }
        Update: {
          asistio?: boolean
          calificacion_desempeno?: number | null
          colaborador_id?: string
          id?: string
          simulacro_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "nexa_simulacro_participantes_simulacro_id_fkey"
            columns: ["simulacro_id"]
            isOneToOne: false
            referencedRelation: "nexa_simulacros"
            referencedColumns: ["id"]
          },
        ]
      }
      nexa_simulacros: {
        Row: {
          adjuntos: Json
          brigadistas_participantes: number | null
          created_at: string
          descripcion: string | null
          duracion_minutos: number | null
          empresa_id: string
          escenario: string | null
          fecha: string | null
          id: string
          observaciones_brigada: string | null
          participantes_esperados: number | null
          sede: string | null
          tiempo_evacuacion_esperado_min: number | null
          tiempo_evacuacion_real_min: number | null
          tipo: string | null
          titulo: string
        }
        Insert: {
          adjuntos?: Json
          brigadistas_participantes?: number | null
          created_at?: string
          descripcion?: string | null
          duracion_minutos?: number | null
          empresa_id: string
          escenario?: string | null
          fecha?: string | null
          id?: string
          observaciones_brigada?: string | null
          participantes_esperados?: number | null
          sede?: string | null
          tiempo_evacuacion_esperado_min?: number | null
          tiempo_evacuacion_real_min?: number | null
          tipo?: string | null
          titulo: string
        }
        Update: {
          adjuntos?: Json
          brigadistas_participantes?: number | null
          created_at?: string
          descripcion?: string | null
          duracion_minutos?: number | null
          empresa_id?: string
          escenario?: string | null
          fecha?: string | null
          id?: string
          observaciones_brigada?: string | null
          participantes_esperados?: number | null
          sede?: string | null
          tiempo_evacuacion_esperado_min?: number | null
          tiempo_evacuacion_real_min?: number | null
          tipo?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "nexa_simulacros_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      notebook_notas: {
        Row: {
          contenido: string | null
          created_at: string
          id: string
          titulo: string
          updated_at: string
          usuario_id: string
        }
        Insert: {
          contenido?: string | null
          created_at?: string
          id?: string
          titulo: string
          updated_at?: string
          usuario_id: string
        }
        Update: {
          contenido?: string | null
          created_at?: string
          id?: string
          titulo?: string
          updated_at?: string
          usuario_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notebook_notas_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      notificaciones: {
        Row: {
          alerta_id: string | null
          asunto: string | null
          canal: Database["public"]["Enums"]["canal_notificacion"]
          created_at: string
          cuerpo: string | null
          destinatario_usuario_id: string | null
          enviado: boolean
          enviado_en: string | null
          evaluacion_tarea_id: string | null
          id: string
          leido: boolean
          leido_en: string | null
        }
        Insert: {
          alerta_id?: string | null
          asunto?: string | null
          canal?: Database["public"]["Enums"]["canal_notificacion"]
          created_at?: string
          cuerpo?: string | null
          destinatario_usuario_id?: string | null
          enviado?: boolean
          enviado_en?: string | null
          evaluacion_tarea_id?: string | null
          id?: string
          leido?: boolean
          leido_en?: string | null
        }
        Update: {
          alerta_id?: string | null
          asunto?: string | null
          canal?: Database["public"]["Enums"]["canal_notificacion"]
          created_at?: string
          cuerpo?: string | null
          destinatario_usuario_id?: string | null
          enviado?: boolean
          enviado_en?: string | null
          evaluacion_tarea_id?: string | null
          id?: string
          leido?: boolean
          leido_en?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notificaciones_alerta_id_fkey"
            columns: ["alerta_id"]
            isOneToOne: false
            referencedRelation: "alertas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificaciones_alerta_id_fkey"
            columns: ["alerta_id"]
            isOneToOne: false
            referencedRelation: "v_alertas_proximas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificaciones_destinatario_usuario_id_fkey"
            columns: ["destinatario_usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notificaciones_evaluacion_tarea_id_fkey"
            columns: ["evaluacion_tarea_id"]
            isOneToOne: false
            referencedRelation: "evaluacion_tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      objetivos_ciclo: {
        Row: {
          aceptado_en: string | null
          cerrado_en: string | null
          cerrado_por_nombre: string | null
          cierre_comentario: string | null
          colaborador_id: string
          comentario_colaborador: string | null
          creado_por_nombre: string | null
          created_at: string
          criterio_exito: string
          descripcion: string | null
          empresa_id: string
          evaluacion_id: string
          fecha_meta: string | null
          id: string
          resultado: string | null
          titulo: string
          updated_at: string
        }
        Insert: {
          aceptado_en?: string | null
          cerrado_en?: string | null
          cerrado_por_nombre?: string | null
          cierre_comentario?: string | null
          colaborador_id: string
          comentario_colaborador?: string | null
          creado_por_nombre?: string | null
          created_at?: string
          criterio_exito: string
          descripcion?: string | null
          empresa_id: string
          evaluacion_id: string
          fecha_meta?: string | null
          id?: string
          resultado?: string | null
          titulo: string
          updated_at?: string
        }
        Update: {
          aceptado_en?: string | null
          cerrado_en?: string | null
          cerrado_por_nombre?: string | null
          cierre_comentario?: string | null
          colaborador_id?: string
          comentario_colaborador?: string | null
          creado_por_nombre?: string | null
          created_at?: string
          criterio_exito?: string
          descripcion?: string | null
          empresa_id?: string
          evaluacion_id?: string
          fecha_meta?: string | null
          id?: string
          resultado?: string | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "objetivos_ciclo_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      parametros_legales: {
        Row: {
          anio: number
          empresa_id: string
          smlmv: number
          updated_at: string
        }
        Insert: {
          anio: number
          empresa_id: string
          smlmv: number
          updated_at?: string
        }
        Update: {
          anio?: number
          empresa_id?: string
          smlmv?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parametros_legales_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles_integrales: {
        Row: {
          acciones: string | null
          actualizado_por_nombre: string | null
          colaborador_id: string
          created_at: string
          empresa_id: string
          evaluacion_id: string
          fuente: string
          hipotesis_ser: string | null
          id: string
          interpretacion: string | null
          lectura_deber: string | null
          lectura_hacer: string | null
          lectura_saber: string | null
          updated_at: string
        }
        Insert: {
          acciones?: string | null
          actualizado_por_nombre?: string | null
          colaborador_id: string
          created_at?: string
          empresa_id: string
          evaluacion_id: string
          fuente?: string
          hipotesis_ser?: string | null
          id?: string
          interpretacion?: string | null
          lectura_deber?: string | null
          lectura_hacer?: string | null
          lectura_saber?: string | null
          updated_at?: string
        }
        Update: {
          acciones?: string | null
          actualizado_por_nombre?: string | null
          colaborador_id?: string
          created_at?: string
          empresa_id?: string
          evaluacion_id?: string
          fuente?: string
          hipotesis_ser?: string | null
          id?: string
          interpretacion?: string | null
          lectura_deber?: string | null
          lectura_hacer?: string | null
          lectura_saber?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "perfiles_integrales_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "perfiles_integrales_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: true
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      perfiles_usuario: {
        Row: {
          activo: boolean
          created_at: string
          email: string
          empresa_id: string
          id: string
          nombre_completo: string
          nombre_preferido: string | null
          rol: Database["public"]["Enums"]["rol_usuario"]
          rol_personalizado_id: string | null
          usuario: string
        }
        Insert: {
          activo?: boolean
          created_at?: string
          email: string
          empresa_id: string
          id: string
          nombre_completo: string
          nombre_preferido?: string | null
          rol?: Database["public"]["Enums"]["rol_usuario"]
          rol_personalizado_id?: string | null
          usuario: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          email?: string
          empresa_id?: string
          id?: string
          nombre_completo?: string
          nombre_preferido?: string | null
          rol?: Database["public"]["Enums"]["rol_usuario"]
          rol_personalizado_id?: string | null
          usuario?: string
        }
        Relationships: [
          {
            foreignKeyName: "perfiles_usuario_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "perfiles_usuario_rol_personalizado_id_fkey"
            columns: ["rol_personalizado_id"]
            isOneToOne: false
            referencedRelation: "roles_empresa"
            referencedColumns: ["id"]
          },
        ]
      }
      permisos_rol: {
        Row: {
          borrar: boolean
          escribir: boolean
          leer: boolean
          modulo: string
          rol_id: string
        }
        Insert: {
          borrar?: boolean
          escribir?: boolean
          leer?: boolean
          modulo: string
          rol_id: string
        }
        Update: {
          borrar?: boolean
          escribir?: boolean
          leer?: boolean
          modulo?: string
          rol_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "permisos_rol_rol_id_fkey"
            columns: ["rol_id"]
            isOneToOne: false
            referencedRelation: "roles_empresa"
            referencedColumns: ["id"]
          },
        ]
      }
      plan_trabajo_actividades: {
        Row: {
          acpm_id: string | null
          adjuntos: Json
          aliado_id: string | null
          calificacion: number | null
          creado_por: string | null
          created_at: string
          empresa_id: string
          estado: string
          fecha_ejecutada: string | null
          fecha_programada: string
          horas: number | null
          id: string
          nombre: string
          notas: string | null
          personas_alcanzadas: number | null
          personas_objetivo: number | null
          poblacion_detalle: string | null
          poblacion_tipo: string
          presupuesto_ejecutado: number | null
          presupuesto_estimado: number | null
          responsable_id: string | null
          sistema: string
          tipo: string
        }
        Insert: {
          acpm_id?: string | null
          adjuntos?: Json
          aliado_id?: string | null
          calificacion?: number | null
          creado_por?: string | null
          created_at?: string
          empresa_id: string
          estado?: string
          fecha_ejecutada?: string | null
          fecha_programada: string
          horas?: number | null
          id?: string
          nombre: string
          notas?: string | null
          personas_alcanzadas?: number | null
          personas_objetivo?: number | null
          poblacion_detalle?: string | null
          poblacion_tipo?: string
          presupuesto_ejecutado?: number | null
          presupuesto_estimado?: number | null
          responsable_id?: string | null
          sistema?: string
          tipo?: string
        }
        Update: {
          acpm_id?: string | null
          adjuntos?: Json
          aliado_id?: string | null
          calificacion?: number | null
          creado_por?: string | null
          created_at?: string
          empresa_id?: string
          estado?: string
          fecha_ejecutada?: string | null
          fecha_programada?: string
          horas?: number | null
          id?: string
          nombre?: string
          notas?: string | null
          personas_alcanzadas?: number | null
          personas_objetivo?: number | null
          poblacion_detalle?: string | null
          poblacion_tipo?: string
          presupuesto_ejecutado?: number | null
          presupuesto_estimado?: number | null
          responsable_id?: string | null
          sistema?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "plan_trabajo_actividades_acpm_id_fkey"
            columns: ["acpm_id"]
            isOneToOne: false
            referencedRelation: "acpm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_aliado_id_fkey"
            columns: ["aliado_id"]
            isOneToOne: false
            referencedRelation: "nexa_directorio_aliados"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "plan_trabajo_actividades_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      planes_desarrollo: {
        Row: {
          accion: string
          brecha_detectada: string
          ciclo_origen_id: string | null
          colaborador_id: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_pdi"]
          evidencia_url: string | null
          fecha_compromiso: string | null
          fecha_cumplimiento: string | null
          generado_automaticamente: boolean
          id: string
          notas: string | null
          origen: Database["public"]["Enums"]["origen_pdi"]
          responsable_id: string | null
          updated_at: string
        }
        Insert: {
          accion: string
          brecha_detectada: string
          ciclo_origen_id?: string | null
          colaborador_id: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_pdi"]
          evidencia_url?: string | null
          fecha_compromiso?: string | null
          fecha_cumplimiento?: string | null
          generado_automaticamente?: boolean
          id?: string
          notas?: string | null
          origen?: Database["public"]["Enums"]["origen_pdi"]
          responsable_id?: string | null
          updated_at?: string
        }
        Update: {
          accion?: string
          brecha_detectada?: string
          ciclo_origen_id?: string | null
          colaborador_id?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_pdi"]
          evidencia_url?: string | null
          fecha_compromiso?: string | null
          fecha_cumplimiento?: string | null
          generado_automaticamente?: boolean
          id?: string
          notas?: string | null
          origen?: Database["public"]["Enums"]["origen_pdi"]
          responsable_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "planes_desarrollo_ciclo_origen_id_fkey"
            columns: ["ciclo_origen_id"]
            isOneToOne: false
            referencedRelation: "ciclos_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "planes_desarrollo_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      ponderacion_dimensiones_nivel: {
        Row: {
          actualizado_en: string
          empresa_id: string
          id: string
          nivel_cargo: Database["public"]["Enums"]["nivel_cargo"]
          peso_deber: number
          peso_hacer: number
          peso_saber: number
        }
        Insert: {
          actualizado_en?: string
          empresa_id: string
          id?: string
          nivel_cargo: Database["public"]["Enums"]["nivel_cargo"]
          peso_deber: number
          peso_hacer: number
          peso_saber: number
        }
        Update: {
          actualizado_en?: string
          empresa_id?: string
          id?: string
          nivel_cargo?: Database["public"]["Enums"]["nivel_cargo"]
          peso_deber?: number
          peso_hacer?: number
          peso_saber?: number
        }
        Relationships: [
          {
            foreignKeyName: "ponderacion_dimensiones_nivel_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      postulaciones: {
        Row: {
          calificacion: number | null
          candidato_id: string
          created_at: string
          descartado_motivo: string | null
          etapa: Database["public"]["Enums"]["etapa_postulacion"]
          evaluacion_lider: string | null
          evaluacion_lider_en: string | null
          id: string
          notas: string | null
          orden: number
          updated_at: string
          vacante_id: string
        }
        Insert: {
          calificacion?: number | null
          candidato_id: string
          created_at?: string
          descartado_motivo?: string | null
          etapa?: Database["public"]["Enums"]["etapa_postulacion"]
          evaluacion_lider?: string | null
          evaluacion_lider_en?: string | null
          id?: string
          notas?: string | null
          orden?: number
          updated_at?: string
          vacante_id: string
        }
        Update: {
          calificacion?: number | null
          candidato_id?: string
          created_at?: string
          descartado_motivo?: string | null
          etapa?: Database["public"]["Enums"]["etapa_postulacion"]
          evaluacion_lider?: string | null
          evaluacion_lider_en?: string | null
          id?: string
          notas?: string | null
          orden?: number
          updated_at?: string
          vacante_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "postulaciones_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "postulaciones_vacante_id_fkey"
            columns: ["vacante_id"]
            isOneToOne: false
            referencedRelation: "vacantes"
            referencedColumns: ["id"]
          },
        ]
      }
      proceso_marcos_normativos: {
        Row: {
          created_at: string
          id: string
          marco_normativo: string
          proceso_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          marco_normativo: string
          proceso_id: string
        }
        Update: {
          created_at?: string
          id?: string
          marco_normativo?: string
          proceso_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proceso_marcos_normativos_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
        ]
      }
      procesos_gestion: {
        Row: {
          area_proceso: string
          codigo: string | null
          created_at: string
          descripcion: string | null
          empresa_id: string
          estado: string
          fecha_actualizacion: string
          flujograma_url: string | null
          id: string
          nombre: string
          objetivo: string | null
          responsable_id: string | null
          tipo: string | null
          version: string | null
        }
        Insert: {
          area_proceso: string
          codigo?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id: string
          estado?: string
          fecha_actualizacion?: string
          flujograma_url?: string | null
          id?: string
          nombre: string
          objetivo?: string | null
          responsable_id?: string | null
          tipo?: string | null
          version?: string | null
        }
        Update: {
          area_proceso?: string
          codigo?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id?: string
          estado?: string
          fecha_actualizacion?: string
          flujograma_url?: string | null
          id?: string
          nombre?: string
          objetivo?: string | null
          responsable_id?: string | null
          tipo?: string | null
          version?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "procesos_gestion_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "procesos_gestion_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      proveedores: {
        Row: {
          activo: boolean
          creado_en: string
          email: string
          id: string
          nombre: string
          rol: string
          ultimo_acceso_en: string | null
        }
        Insert: {
          activo?: boolean
          creado_en?: string
          email: string
          id: string
          nombre: string
          rol?: string
          ultimo_acceso_en?: string | null
        }
        Update: {
          activo?: boolean
          creado_en?: string
          email?: string
          id?: string
          nombre?: string
          rol?: string
          ultimo_acceso_en?: string | null
        }
        Relationships: []
      }
      referencias_candidato: {
        Row: {
          candidato_id: string
          created_at: string
          id: string
          nombre_referencia: string
          notas: string | null
          relacion: string | null
          telefono_referencia: string | null
          verificada: boolean
          verificado_en: string | null
          verificado_por: string | null
        }
        Insert: {
          candidato_id: string
          created_at?: string
          id?: string
          nombre_referencia: string
          notas?: string | null
          relacion?: string | null
          telefono_referencia?: string | null
          verificada?: boolean
          verificado_en?: string | null
          verificado_por?: string | null
        }
        Update: {
          candidato_id?: string
          created_at?: string
          id?: string
          nombre_referencia?: string
          notas?: string | null
          relacion?: string | null
          telefono_referencia?: string | null
          verificada?: boolean
          verificado_en?: string | null
          verificado_por?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referencias_candidato_candidato_id_fkey"
            columns: ["candidato_id"]
            isOneToOne: false
            referencedRelation: "candidatos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "referencias_candidato_verificado_por_fkey"
            columns: ["verificado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      requerimientos: {
        Row: {
          adjuntos: Json
          consulta: string | null
          correo_enviado: boolean
          correo_usuario: string
          creado_en: string
          empresa_id: string
          estado: string
          id: string
          nombre_usuario: string
          pagina: string | null
          que_esperaba: string
          que_pasa: string
          respuesta_mostrada: string | null
          solucion_imaginada: string
          tipo: string
          usuario_id: string | null
        }
        Insert: {
          adjuntos?: Json
          consulta?: string | null
          correo_enviado?: boolean
          correo_usuario: string
          creado_en?: string
          empresa_id: string
          estado?: string
          id?: string
          nombre_usuario: string
          pagina?: string | null
          que_esperaba: string
          que_pasa: string
          respuesta_mostrada?: string | null
          solucion_imaginada: string
          tipo?: string
          usuario_id?: string | null
        }
        Update: {
          adjuntos?: Json
          consulta?: string | null
          correo_enviado?: boolean
          correo_usuario?: string
          creado_en?: string
          empresa_id?: string
          estado?: string
          id?: string
          nombre_usuario?: string
          pagina?: string | null
          que_esperaba?: string
          que_pasa?: string
          respuesta_mostrada?: string | null
          solucion_imaginada?: string
          tipo?: string
          usuario_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "requerimientos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requerimientos_usuario_id_fkey"
            columns: ["usuario_id"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      requisitos_legales: {
        Row: {
          acciones_a_seguir: string | null
          anio: number | null
          articulo: string | null
          asunto: string | null
          created_at: string
          cumple: boolean | null
          descripcion_articulo: string | null
          empresa_id: string
          entidad_emisora: string | null
          fecha_ultima_revision: string | null
          id: string
          nombre_articulo: string | null
          norma: string
          observaciones: string | null
          proceso_id: string | null
          responsable_id: string | null
          soporte_cumplimiento: string | null
        }
        Insert: {
          acciones_a_seguir?: string | null
          anio?: number | null
          articulo?: string | null
          asunto?: string | null
          created_at?: string
          cumple?: boolean | null
          descripcion_articulo?: string | null
          empresa_id: string
          entidad_emisora?: string | null
          fecha_ultima_revision?: string | null
          id?: string
          nombre_articulo?: string | null
          norma: string
          observaciones?: string | null
          proceso_id?: string | null
          responsable_id?: string | null
          soporte_cumplimiento?: string | null
        }
        Update: {
          acciones_a_seguir?: string | null
          anio?: number | null
          articulo?: string | null
          asunto?: string | null
          created_at?: string
          cumple?: boolean | null
          descripcion_articulo?: string | null
          empresa_id?: string
          entidad_emisora?: string | null
          fecha_ultima_revision?: string | null
          id?: string
          nombre_articulo?: string | null
          norma?: string
          observaciones?: string | null
          proceso_id?: string | null
          responsable_id?: string | null
          soporte_cumplimiento?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "requisitos_legales_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requisitos_legales_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "requisitos_legales_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      respuestas_evaluacion: {
        Row: {
          adjuntos: Json
          comentario: string | null
          competencia_id: string | null
          created_at: string
          evaluacion_item_id: string | null
          evaluacion_tarea_id: string
          id: string
          no_aplica: boolean
          nota: number | null
          observacion: string | null
          resultado_real: string | null
        }
        Insert: {
          adjuntos?: Json
          comentario?: string | null
          competencia_id?: string | null
          created_at?: string
          evaluacion_item_id?: string | null
          evaluacion_tarea_id: string
          id?: string
          no_aplica?: boolean
          nota?: number | null
          observacion?: string | null
          resultado_real?: string | null
        }
        Update: {
          adjuntos?: Json
          comentario?: string | null
          competencia_id?: string | null
          created_at?: string
          evaluacion_item_id?: string | null
          evaluacion_tarea_id?: string
          id?: string
          no_aplica?: boolean
          nota?: number | null
          observacion?: string | null
          resultado_real?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "respuestas_evaluacion_competencia_id_fkey"
            columns: ["competencia_id"]
            isOneToOne: false
            referencedRelation: "competencias"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "respuestas_evaluacion_evaluacion_item_id_fkey"
            columns: ["evaluacion_item_id"]
            isOneToOne: false
            referencedRelation: "evaluacion_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "respuestas_evaluacion_evaluacion_tarea_id_fkey"
            columns: ["evaluacion_tarea_id"]
            isOneToOne: false
            referencedRelation: "evaluacion_tareas"
            referencedColumns: ["id"]
          },
        ]
      }
      resultados_evaluacion: {
        Row: {
          actualizado_en: string
          brecha_deber: number | null
          brecha_hacer: number | null
          detalle_por_competencia: Json | null
          evaluacion_id: string
          indice_deber: number | null
          indice_hacer: number | null
          items_evaluados: number | null
          items_no_aplica: number | null
          semaforo_deber: string | null
          semaforo_hacer: string | null
        }
        Insert: {
          actualizado_en?: string
          brecha_deber?: number | null
          brecha_hacer?: number | null
          detalle_por_competencia?: Json | null
          evaluacion_id: string
          indice_deber?: number | null
          indice_hacer?: number | null
          items_evaluados?: number | null
          items_no_aplica?: number | null
          semaforo_deber?: string | null
          semaforo_hacer?: string | null
        }
        Update: {
          actualizado_en?: string
          brecha_deber?: number | null
          brecha_hacer?: number | null
          detalle_por_competencia?: Json | null
          evaluacion_id?: string
          indice_deber?: number | null
          indice_hacer?: number | null
          items_evaluados?: number | null
          items_no_aplica?: number | null
          semaforo_deber?: string | null
          semaforo_hacer?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "resultados_evaluacion_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: true
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      roles_empresa: {
        Row: {
          created_at: string
          descripcion: string | null
          empresa_id: string
          id: string
          nombre: string
        }
        Insert: {
          created_at?: string
          descripcion?: string | null
          empresa_id: string
          id?: string
          nombre: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          empresa_id?: string
          id?: string
          nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "roles_empresa_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      sedes: {
        Row: {
          activa: boolean
          ciudad: string | null
          created_at: string
          direccion: string | null
          empresa_id: string
          id: string
          nombre: string
        }
        Insert: {
          activa?: boolean
          ciudad?: string | null
          created_at?: string
          direccion?: string | null
          empresa_id: string
          id?: string
          nombre: string
        }
        Update: {
          activa?: boolean
          ciudad?: string | null
          created_at?: string
          direccion?: string | null
          empresa_id?: string
          id?: string
          nombre?: string
        }
        Relationships: [
          {
            foreignKeyName: "sedes_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      ser_aspectos: {
        Row: {
          bloque: Database["public"]["Enums"]["bloque_ser"]
          empresa_id: string
          id: string
          nombre: string
          orden: number | null
          sensible: boolean
        }
        Insert: {
          bloque: Database["public"]["Enums"]["bloque_ser"]
          empresa_id: string
          id?: string
          nombre: string
          orden?: number | null
          sensible?: boolean
        }
        Update: {
          bloque?: Database["public"]["Enums"]["bloque_ser"]
          empresa_id?: string
          id?: string
          nombre?: string
          orden?: number | null
          sensible?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "ser_aspectos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      ser_comentarios_colaborador: {
        Row: {
          aspecto_id: string | null
          colaborador_id: string
          comentario: string
          created_at: string
          guia_del_flow_id: string
          id: string
          updated_at: string
        }
        Insert: {
          aspecto_id?: string | null
          colaborador_id: string
          comentario: string
          created_at?: string
          guia_del_flow_id: string
          id?: string
          updated_at?: string
        }
        Update: {
          aspecto_id?: string | null
          colaborador_id?: string
          comentario?: string
          created_at?: string
          guia_del_flow_id?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ser_comentarios_colaborador_aspecto_id_fkey"
            columns: ["aspecto_id"]
            isOneToOne: false
            referencedRelation: "ser_aspectos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "ser_comentarios_colaborador_guia_del_flow_id_fkey"
            columns: ["guia_del_flow_id"]
            isOneToOne: false
            referencedRelation: "guia_del_flow"
            referencedColumns: ["id"]
          },
        ]
      }
      ser_consentimientos: {
        Row: {
          aceptado_en: string
          actualizado_en: string
          colaborador_id: string
          comparte_con_lider: boolean
          empresa_id: string
          id: string
          version_finalidad: string
        }
        Insert: {
          aceptado_en?: string
          actualizado_en?: string
          colaborador_id: string
          comparte_con_lider?: boolean
          empresa_id: string
          id?: string
          version_finalidad: string
        }
        Update: {
          aceptado_en?: string
          actualizado_en?: string
          colaborador_id?: string
          comparte_con_lider?: boolean
          empresa_id?: string
          id?: string
          version_finalidad?: string
        }
        Relationships: [
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: true
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "ser_consentimientos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      ser_puntajes: {
        Row: {
          acompanar: string | null
          aprovechar: string | null
          aspecto_id: string
          created_at: string
          descripcion: string | null
          enfoque: string | null
          guia_del_flow_id: string
          id: string
          nota: string | null
          puntaje: number | null
          updated_at: string
        }
        Insert: {
          acompanar?: string | null
          aprovechar?: string | null
          aspecto_id: string
          created_at?: string
          descripcion?: string | null
          enfoque?: string | null
          guia_del_flow_id: string
          id?: string
          nota?: string | null
          puntaje?: number | null
          updated_at?: string
        }
        Update: {
          acompanar?: string | null
          aprovechar?: string | null
          aspecto_id?: string
          created_at?: string
          descripcion?: string | null
          enfoque?: string | null
          guia_del_flow_id?: string
          id?: string
          nota?: string | null
          puntaje?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ser_puntajes_aspecto_id_fkey"
            columns: ["aspecto_id"]
            isOneToOne: false
            referencedRelation: "ser_aspectos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_puntajes_guia_del_flow_id_fkey"
            columns: ["guia_del_flow_id"]
            isOneToOne: false
            referencedRelation: "guia_del_flow"
            referencedColumns: ["id"]
          },
        ]
      }
      ser_seguimientos: {
        Row: {
          acuerdos: string | null
          colaborador_id: string
          created_at: string
          empresa_id: string
          fecha: string
          fortalezas_en_practica: string | null
          id: string
          motivadores: string | null
          proxima_revision: string | null
          registrado_por: string | null
          registrado_por_nombre: string | null
          updated_at: string
        }
        Insert: {
          acuerdos?: string | null
          colaborador_id: string
          created_at?: string
          empresa_id: string
          fecha?: string
          fortalezas_en_practica?: string | null
          id?: string
          motivadores?: string | null
          proxima_revision?: string | null
          registrado_por?: string | null
          registrado_por_nombre?: string | null
          updated_at?: string
        }
        Update: {
          acuerdos?: string | null
          colaborador_id?: string
          created_at?: string
          empresa_id?: string
          fecha?: string
          fortalezas_en_practica?: string | null
          id?: string
          motivadores?: string | null
          proxima_revision?: string | null
          registrado_por?: string | null
          registrado_por_nombre?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "ser_seguimientos_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ser_seguimientos_registrado_por_fkey"
            columns: ["registrado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
        ]
      }
      solicitudes_cambio: {
        Row: {
          aprobador_id: string | null
          codigo: string | null
          descripcion: string
          estado: string
          evaluacion: string | null
          fecha_implementacion: string | null
          fecha_resolucion: string | null
          fecha_solicitud: string
          id: string
          impacto: string | null
          motivo: string | null
          origen_contexto_item_id: string | null
          origen_riesgo_id: string | null
          origen_tipo: string | null
          proceso_id: string
          solicitante_id: string | null
          tipo_cambio: string
          titulo: string
        }
        Insert: {
          aprobador_id?: string | null
          codigo?: string | null
          descripcion: string
          estado?: string
          evaluacion?: string | null
          fecha_implementacion?: string | null
          fecha_resolucion?: string | null
          fecha_solicitud?: string
          id?: string
          impacto?: string | null
          motivo?: string | null
          origen_contexto_item_id?: string | null
          origen_riesgo_id?: string | null
          origen_tipo?: string | null
          proceso_id: string
          solicitante_id?: string | null
          tipo_cambio?: string
          titulo: string
        }
        Update: {
          aprobador_id?: string | null
          codigo?: string | null
          descripcion?: string
          estado?: string
          evaluacion?: string | null
          fecha_implementacion?: string | null
          fecha_resolucion?: string | null
          fecha_solicitud?: string
          id?: string
          impacto?: string | null
          motivo?: string | null
          origen_contexto_item_id?: string | null
          origen_riesgo_id?: string | null
          origen_tipo?: string | null
          proceso_id?: string
          solicitante_id?: string | null
          tipo_cambio?: string
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_origen_contexto_item_id_fkey"
            columns: ["origen_contexto_item_id"]
            isOneToOne: false
            referencedRelation: "contexto_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_origen_riesgo_id_fkey"
            columns: ["origen_riesgo_id"]
            isOneToOne: false
            referencedRelation: "matriz_riesgos_controles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_cambio_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      solicitudes_documento: {
        Row: {
          aprobador_id: string | null
          archivo_propuesto_url: string | null
          comentarios_aprobador: string | null
          comentarios_revisor: string | null
          comentarios_validador: string | null
          documento_id: string | null
          elaborado_por: string | null
          enviado_revision_at: string | null
          estado: string
          fecha_resolucion: string | null
          fecha_solicitud: string
          formato: string | null
          id: string
          justificacion: string | null
          nombre_documento: string | null
          proceso_id: string
          revisado_at: string | null
          revisado_por: string | null
          revisor_id: string | null
          solicitante_id: string | null
          tipo_documento: string | null
          tipo_solicitud: string
          ubicacion: string | null
          validado_at: string | null
          validador_id: string | null
        }
        Insert: {
          aprobador_id?: string | null
          archivo_propuesto_url?: string | null
          comentarios_aprobador?: string | null
          comentarios_revisor?: string | null
          comentarios_validador?: string | null
          documento_id?: string | null
          elaborado_por?: string | null
          enviado_revision_at?: string | null
          estado?: string
          fecha_resolucion?: string | null
          fecha_solicitud?: string
          formato?: string | null
          id?: string
          justificacion?: string | null
          nombre_documento?: string | null
          proceso_id: string
          revisado_at?: string | null
          revisado_por?: string | null
          revisor_id?: string | null
          solicitante_id?: string | null
          tipo_documento?: string | null
          tipo_solicitud: string
          ubicacion?: string | null
          validado_at?: string | null
          validador_id?: string | null
        }
        Update: {
          aprobador_id?: string | null
          archivo_propuesto_url?: string | null
          comentarios_aprobador?: string | null
          comentarios_revisor?: string | null
          comentarios_validador?: string | null
          documento_id?: string | null
          elaborado_por?: string | null
          enviado_revision_at?: string | null
          estado?: string
          fecha_resolucion?: string | null
          fecha_solicitud?: string
          formato?: string | null
          id?: string
          justificacion?: string | null
          nombre_documento?: string | null
          proceso_id?: string
          revisado_at?: string | null
          revisado_por?: string | null
          revisor_id?: string | null
          solicitante_id?: string | null
          tipo_documento?: string | null
          tipo_solicitud?: string
          ubicacion?: string | null
          validado_at?: string | null
          validador_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_aprobador_id_fkey"
            columns: ["aprobador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_documento_id_fkey"
            columns: ["documento_id"]
            isOneToOne: false
            referencedRelation: "documentos_proceso"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_proceso_id_fkey"
            columns: ["proceso_id"]
            isOneToOne: false
            referencedRelation: "procesos_gestion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_revisor_id_fkey"
            columns: ["revisor_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_solicitante_id_fkey"
            columns: ["solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "solicitudes_documento_validador_id_fkey"
            columns: ["validador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      solicitudes_titular: {
        Row: {
          atendida_en: string | null
          correo: string | null
          detalle: string
          empresa_id: string
          estado: string
          id: string
          nombre_titular: string
          numero_documento: string | null
          recibida_en: string
          tipo: string
        }
        Insert: {
          atendida_en?: string | null
          correo?: string | null
          detalle: string
          empresa_id: string
          estado?: string
          id?: string
          nombre_titular: string
          numero_documento?: string | null
          recibida_en?: string
          tipo: string
        }
        Update: {
          atendida_en?: string | null
          correo?: string | null
          detalle?: string
          empresa_id?: string
          estado?: string
          id?: string
          nombre_titular?: string
          numero_documento?: string | null
          recibida_en?: string
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "solicitudes_titular_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      tareas_acpm: {
        Row: {
          acpm_id: string
          completada: boolean
          created_at: string
          descripcion: string
          fecha_limite: string | null
          id: string
          orden: number
          responsable_id: string | null
        }
        Insert: {
          acpm_id: string
          completada?: boolean
          created_at?: string
          descripcion: string
          fecha_limite?: string | null
          id?: string
          orden?: number
          responsable_id?: string | null
        }
        Update: {
          acpm_id?: string
          completada?: boolean
          created_at?: string
          descripcion?: string
          fecha_limite?: string | null
          id?: string
          orden?: number
          responsable_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tareas_acpm_acpm_id_fkey"
            columns: ["acpm_id"]
            isOneToOne: false
            referencedRelation: "acpm"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "tareas_acpm_responsable_id_fkey"
            columns: ["responsable_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      vacantes: {
        Row: {
          beneficios: string | null
          cargo_id: string
          ciudad: string | null
          creado_por: string | null
          created_at: string
          descripcion: string | null
          empresa_id: string
          estado: Database["public"]["Enums"]["estado_vacante"]
          fecha_apertura: string
          fecha_cierre: string | null
          horario: string | null
          id: string
          lider_solicitante_id: string | null
          modalidad: string | null
          perfil_version: string | null
          presupuesto_salarial: number | null
          requisitos: string | null
          tipo_contrato: string | null
          titulo: string
        }
        Insert: {
          beneficios?: string | null
          cargo_id: string
          ciudad?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id: string
          estado?: Database["public"]["Enums"]["estado_vacante"]
          fecha_apertura?: string
          fecha_cierre?: string | null
          horario?: string | null
          id?: string
          lider_solicitante_id?: string | null
          modalidad?: string | null
          perfil_version?: string | null
          presupuesto_salarial?: number | null
          requisitos?: string | null
          tipo_contrato?: string | null
          titulo: string
        }
        Update: {
          beneficios?: string | null
          cargo_id?: string
          ciudad?: string | null
          creado_por?: string | null
          created_at?: string
          descripcion?: string | null
          empresa_id?: string
          estado?: Database["public"]["Enums"]["estado_vacante"]
          fecha_apertura?: string
          fecha_cierre?: string | null
          horario?: string | null
          id?: string
          lider_solicitante_id?: string | null
          modalidad?: string | null
          perfil_version?: string | null
          presupuesto_salarial?: number | null
          requisitos?: string | null
          tipo_contrato?: string | null
          titulo?: string
        }
        Relationships: [
          {
            foreignKeyName: "vacantes_cargo_id_fkey"
            columns: ["cargo_id"]
            isOneToOne: false
            referencedRelation: "cargos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacantes_creado_por_fkey"
            columns: ["creado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacantes_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "vacantes_lider_solicitante_id_fkey"
            columns: ["lider_solicitante_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      verificaciones_saber: {
        Row: {
          bloque: Database["public"]["Enums"]["bloque_saber"]
          certificado_por: string | null
          ciclo_id: string | null
          colaborador_id: string
          created_at: string
          estado: Database["public"]["Enums"]["estado_verificacion"]
          evidencia_url: string | null
          fecha_evidencia: string | null
          fecha_verificacion: string
          fuente_evidencia: string | null
          id: string
          item_evaluado: string
          nivel_dominio: number | null
          nivel_requerido: number | null
          observaciones: string | null
        }
        Insert: {
          bloque: Database["public"]["Enums"]["bloque_saber"]
          certificado_por?: string | null
          ciclo_id?: string | null
          colaborador_id: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_verificacion"]
          evidencia_url?: string | null
          fecha_evidencia?: string | null
          fecha_verificacion?: string
          fuente_evidencia?: string | null
          id?: string
          item_evaluado: string
          nivel_dominio?: number | null
          nivel_requerido?: number | null
          observaciones?: string | null
        }
        Update: {
          bloque?: Database["public"]["Enums"]["bloque_saber"]
          certificado_por?: string | null
          ciclo_id?: string | null
          colaborador_id?: string
          created_at?: string
          estado?: Database["public"]["Enums"]["estado_verificacion"]
          evidencia_url?: string | null
          fecha_evidencia?: string | null
          fecha_verificacion?: string
          fuente_evidencia?: string | null
          id?: string
          item_evaluado?: string
          nivel_dominio?: number | null
          nivel_requerido?: number | null
          observaciones?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "verificaciones_saber_certificado_por_fkey"
            columns: ["certificado_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verificaciones_saber_ciclo_id_fkey"
            columns: ["ciclo_id"]
            isOneToOne: false
            referencedRelation: "ciclos_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
    }
    Views: {
      v_colaboradores_datos_privados: {
        Row: {
          afp: string | null
          arl: string | null
          caja_compensacion: string | null
          contrato_url: string | null
          empresa_id: string
          eps: string | null
          es_externo: boolean
          estado: Database["public"]["Enums"]["estado_colaborador"]
          id: string
          nombre_completo: string
          numero_documento: string | null
          salario: number | null
        }
        Relationships: []
      }
      v_360_detalle_evaluador: {
        Row: {
          dimension: Database["public"]["Enums"]["dimension_competencia"] | null
          evaluacion_id: string | null
          promedio: number | null
          tipo_evaluador: Database["public"]["Enums"]["tipo_evaluador"] | null
          total_respuestas: number | null
        }
        Relationships: [
          {
            foreignKeyName: "evaluacion_tareas_evaluacion_id_fkey"
            columns: ["evaluacion_id"]
            isOneToOne: false
            referencedRelation: "evaluaciones"
            referencedColumns: ["id"]
          },
        ]
      }
      v_alertas_proximas: {
        Row: {
          ciclo_evaluacion_id: string | null
          colaborador_empresa_id: string | null
          colaborador_id: string | null
          colaborador_nombre: string | null
          created_at: string | null
          descripcion: string | null
          dias_anticipacion: number | null
          empresa_id: string | null
          estado: Database["public"]["Enums"]["estado_alerta"] | null
          fecha_objetivo: string | null
          hoja_vida_formacion_id: string | null
          id: string | null
          nexa_ruta_formacion_disparada_id: string | null
          resuelta_en: string | null
          resuelta_por: string | null
          severidad: Database["public"]["Enums"]["severidad_alerta"] | null
          tipo: Database["public"]["Enums"]["tipo_alerta"] | null
          titulo: string | null
        }
        Relationships: [
          {
            foreignKeyName: "alertas_ciclo_evaluacion_id_fkey"
            columns: ["ciclo_evaluacion_id"]
            isOneToOne: false
            referencedRelation: "ciclos_evaluacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "alertas_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "alertas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_hoja_vida_formacion_id_fkey"
            columns: ["hoja_vida_formacion_id"]
            isOneToOne: false
            referencedRelation: "hoja_vida_formacion"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "alertas_resuelta_por_fkey"
            columns: ["resuelta_por"]
            isOneToOne: false
            referencedRelation: "perfiles_usuario"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["colaborador_empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_alertas_nexa_ruta"
            columns: ["nexa_ruta_formacion_disparada_id"]
            isOneToOne: false
            referencedRelation: "nexa_rutas_formacion"
            referencedColumns: ["id"]
          },
        ]
      }
      v_alineacion_talento_rol: {
        Row: {
          alineado: boolean | null
          colaborador_id: string | null
          empresa_id: string | null
          semaforo_hacer: string | null
          tiene_guia_flow: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_clima_equipo_resumen: {
        Row: {
          empresa_id: string | null
          enps: number | null
          indice_clima_general: number | null
          lider_id: string | null
          num_respuestas: number | null
          ronda_id: string | null
          umbral_respuestas: number | null
        }
        Relationships: [
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "clima_respuestas_equipo_lider_id_fkey"
            columns: ["lider_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
          {
            foreignKeyName: "clima_respuestas_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "clima_rondas"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "clima_respuestas_ronda_id_fkey"
            columns: ["ronda_id"]
            isOneToOne: false
            referencedRelation: "v_clima_ronda_resumen"
            referencedColumns: ["ronda_id"]
          },
          {
            foreignKeyName: "clima_rondas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_clima_ronda_resumen: {
        Row: {
          empresa_id: string | null
          enps: number | null
          estado: Database["public"]["Enums"]["estado_ronda_clima"] | null
          fecha_apertura: string | null
          fecha_cierre: string | null
          indice_clima_general: number | null
          nombre: string | null
          num_respuestas: number | null
          prom_comunicacion: number | null
          prom_condiciones: number | null
          prom_desarrollo: number | null
          prom_liderazgo: number | null
          prom_pertenencia: number | null
          prom_reconocimiento: number | null
          ronda_id: string | null
          umbral_respuestas: number | null
        }
        Relationships: [
          {
            foreignKeyName: "clima_rondas_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_indicadores_empresa: {
        Row: {
          activos_hace_12_meses: number | null
          alertas_abiertas: number | null
          alertas_criticas: number | null
          empresa_id: string | null
          en_proceso_salida: number | null
          pct_alineacion_talento_rol: number | null
          promedio_deber_empresa: number | null
          promedio_hacer_empresa: number | null
          promedio_saber_empresa: number | null
          salidas_ultimo_anio: number | null
          salidas_voluntarias_ultimo_anio: number | null
          tasa_rotacion_anual: number | null
          tasa_rotacion_voluntaria: number | null
          total_activos: number | null
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_indicadores_equipo: {
        Row: {
          alertas_criticas_abiertas: number | null
          empresa_id: string | null
          lider_id: string | null
          lider_nombre: string | null
          pdi_cumplidos: number | null
          pdi_pendientes: number | null
          promedio_deber: number | null
          promedio_hacer: number | null
          promedio_saber: number | null
          tamano_equipo: number | null
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_lideres_de_linea_sin_lider_interno: {
        Row: {
          colaborador_id: string | null
        }
        Relationships: []
      }
      v_nexa_curso_opciones: {
        Row: {
          id: string | null
          orden: number | null
          pregunta_id: string | null
          texto: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nexa_curso_opciones_pregunta_id_fkey"
            columns: ["pregunta_id"]
            isOneToOne: false
            referencedRelation: "nexa_curso_preguntas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_organigrama_colaboradores_a_cargo: {
        Row: {
          colaborador_a_cargo_id: string | null
          colaborador_id: string | null
        }
        Relationships: []
      }
      v_organigrama_evaluadores: {
        Row: {
          colaborador_id: string | null
          evaluador_id: string | null
          tipo_evaluador: Database["public"]["Enums"]["tipo_evaluador"] | null
        }
        Relationships: []
      }
      v_organigrama_pares: {
        Row: {
          colaborador_id: string | null
          par_id: string | null
        }
        Relationships: []
      }
      v_rotacion_mensual: {
        Row: {
          empresa_id: string | null
          mes: string | null
          salidas: number | null
          salidas_voluntarias: number | null
        }
        Relationships: [
          {
            foreignKeyName: "colaboradores_empresa_id_fkey"
            columns: ["empresa_id"]
            isOneToOne: false
            referencedRelation: "empresas"
            referencedColumns: ["id"]
          },
        ]
      }
      v_saber_cumplimiento: {
        Row: {
          colaborador_id: string | null
          items_cumple: number | null
          items_parcial: number | null
          items_pendiente: number | null
          porcentaje_cumplimiento: number | null
          total_items: number | null
        }
        Relationships: [
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "verificaciones_saber_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
      v_ser_promedio: {
        Row: {
          colaborador_id: string | null
          promedio_ser: number | null
          total_aspectos_calificados: number | null
        }
        Relationships: [
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "colaboradores"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_alineacion_talento_rol"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_indicadores_equipo"
            referencedColumns: ["lider_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_lideres_de_linea_sin_lider_interno"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_a_cargo_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_colaboradores_a_cargo"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["colaborador_id"]
          },
          {
            foreignKeyName: "guia_del_flow_colaborador_id_fkey"
            columns: ["colaborador_id"]
            isOneToOne: false
            referencedRelation: "v_organigrama_pares"
            referencedColumns: ["par_id"]
          },
        ]
      }
    }
    Functions: {
      empresa_id_de_vacante: { Args: { p_vacante_id: string }; Returns: string }
      fn_calificar_intento_quiz: {
        Args: { p_respuestas: Json; p_ruta_id: string }
        Returns: {
          aprobado: boolean
          puntaje_pct: number
          umbral: number
        }[]
      }
      fn_clima_umbral: {
        Args: { p_empresa_id: string; p_poblacion: number }
        Returns: number
      }
      fn_cumplimiento_dotacion: {
        Args: { p_anio: number }
        Returns: {
          con_excepcion: number
          corte: Database["public"]["Enums"]["corte_dotacion"]
          elegibles: number
          entregados: number
          entregas: number
          fecha_corte: string
          uso_no_verificado: number
          uso_pendiente: number
          uso_verificado: number
        }[]
      }
      fn_debo_evaluar_a: {
        Args: { p_colaborador_id: string }
        Returns: boolean
      }
      fn_entregar_desde_catalogo: {
        Args: {
          p_articulo_talla_id: string
          p_cantidad: number
          p_categoria: Database["public"]["Enums"]["categoria_dotacion"]
          p_colaborador_id: string
          p_excepcion_motivo?: string
          p_fecha_entrega: string
          p_tipo?: Database["public"]["Enums"]["tipo_entrega_dotacion"]
        }
        Returns: string
      }
      fn_es_mi_equipo: { Args: { p_colaborador_id: string }; Returns: boolean }
      fn_evaluar_elegibilidad_dotacion: {
        Args: { p_colaborador_id: string; p_fecha: string }
        Returns: Json
      }
      fn_fecha_corte_dotacion: {
        Args: {
          p_anio: number
          p_corte: Database["public"]["Enums"]["corte_dotacion"]
        }
        Returns: string
      }
      fn_generar_pdi_y_formacion_por_dimension: {
        Args: {
          p_dimension: string
          p_evaluacion_id: string
          p_semaforo: string
        }
        Returns: undefined
      }
      fn_lider_ve_candidato: {
        Args: { p_candidato_id: string }
        Returns: boolean
      }
      fn_lider_ve_postulacion: {
        Args: { p_postulacion_id: string }
        Returns: boolean
      }
      fn_makigami_puedo_facilitar: {
        Args: { p_reto_id: string }
        Returns: boolean
      }
      fn_makigami_reto_de_mi_empresa: {
        Args: { p_reto_id: string }
        Returns: boolean
      }
      fn_mi_colaborador_id: { Args: never; Returns: string }
      fn_mi_empresa_id: { Args: never; Returns: string }
      fn_mi_rol: {
        Args: never
        Returns: Database["public"]["Enums"]["rol_usuario"]
      }
      fn_ordinal_periodo_dotacion: {
        Args: {
          p_anio: number
          p_corte: Database["public"]["Enums"]["corte_dotacion"]
        }
        Returns: number
      }
      fn_periodo_dotacion_de_fecha: {
        Args: { p_fecha: string }
        Returns: Record<string, unknown>
      }
      fn_proximo_corte_dotacion: { Args: { p_fecha: string }; Returns: string }
      fn_puedo_ver_respuestas_de: {
        Args: { p_evaluacion_tarea_id: string }
        Returns: boolean
      }
      fn_recalcular_resultados_evaluacion: {
        Args: { p_evaluacion_id: string }
        Returns: undefined
      }
      fn_recibir_en_catalogo: {
        Args: { p_articulo_talla_id: string; p_cantidad: number }
        Returns: undefined
      }
      fn_sembrar_ser_aspectos: {
        Args: { p_empresa: string }
        Returns: undefined
      }
      fn_ser_comparte_con_lider: {
        Args: { p_colaborador_id: string }
        Returns: boolean
      }
      fn_soy_evaluador_de: {
        Args: { p_evaluacion_id: string }
        Returns: boolean
      }
      limpiar_espacios: { Args: { txt: string }; Returns: string }
      match_enum_label: {
        Args: { p_enum_type: unknown; p_raw_value: string }
        Returns: string
      }
      normalizar_texto: { Args: { txt: string }; Returns: string }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      unaccent: { Args: { "": string }; Returns: string }
    }
    Enums: {
      bloque_evaluacion:
        | "competencias_organizacionales"
        | "competencias_funcionales"
        | "competencias_liderazgo"
        | "roles_y_funciones"
        | "cultura"
      bloque_saber:
        | "formacion_academica"
        | "habilidades_funcionales_tecnicas"
        | "certificaciones"
        | "experiencia"
      bloque_ser:
        | "esencia"
        | "emociones"
        | "pertenencia_compromiso"
        | "desafios"
      canal_notificacion: "email" | "whatsapp" | "in_app"
      categoria_criterio:
        | "formacion"
        | "experiencia"
        | "competencia_tecnica"
        | "competencia_conductual"
        | "certificacion_idioma"
        | "requisito_adicional"
      categoria_dotacion: "elemento_personal" | "equipo_trabajo"
      categoria_induccion:
        | "proposito_organizacional"
        | "funciones"
        | "riesgos_sst"
        | "epp"
        | "examenes_medicos"
        | "formacion"
        | "otro"
      corte_dotacion: "abril" | "agosto" | "diciembre"
      dimension_competencia: "hacer" | "deber"
      estado_alerta:
        | "pendiente"
        | "notificada"
        | "resuelta"
        | "vencida"
        | "descartada"
      estado_ciclo:
        | "planeado"
        | "abierto"
        | "en_consolidacion"
        | "publicado"
        | "cerrado"
      estado_colaborador:
        | "activo"
        | "inactivo"
        | "en_proceso_salida"
        | "periodo_prueba"
      estado_curso_colaborador:
        | "asignado"
        | "en_curso"
        | "completado"
        | "vencido"
      estado_dotacion: "entregado" | "devuelto" | "perdido" | "danado"
      estado_entrevista: "programada" | "realizada" | "cancelada"
      estado_pdi: "pendiente" | "en_curso" | "cumplido" | "vencido"
      estado_procesamiento_ia:
        | "pendiente"
        | "procesando"
        | "completado"
        | "requiere_revision"
        | "error"
      estado_ronda_clima: "abierta" | "cerrada"
      estado_vacante:
        | "abierta"
        | "pausada"
        | "cerrada"
        | "cancelada"
        | "cubierta"
      estado_verificacion: "cumple" | "cumple_parcial" | "no_cumple_pendiente"
      etapa_postulacion:
        | "recibido"
        | "preseleccionado"
        | "entrevista"
        | "prueba"
        | "oferta"
        | "contratado"
        | "descartado"
        | "evaluacion_lider"
        | "devuelto_th"
      flow_documento_estado: "pendiente" | "generando" | "listo" | "error"
      flow_documento_tipo: "guia" | "carta"
      flow_pilares_estado: "generando" | "listo" | "error"
      modalidad_entrevista: "presencial" | "virtual" | "telefonica"
      nivel_cargo:
        | "operativo"
        | "tecnico_administrativo"
        | "supervision"
        | "directivo"
      nivel_esperado: "bajo" | "medio" | "alto"
      nivel_riesgo_cargo: "alto" | "medio" | "bajo"
      origen_item_evaluacion: "competencia" | "funcion_cargo"
      origen_pdi: "hacer" | "deber" | "saber" | "ser" | "mixto"
      procedencia_dato:
        | "extraido"
        | "normalizado"
        | "inferido"
        | "declarado"
        | "verificado"
        | "no_informado"
        | "en_conflicto"
      resultado_criterio:
        | "cumple"
        | "cumple_parcialmente"
        | "no_cumple"
        | "no_informado"
        | "contradictorio"
        | "pendiente_validacion"
      rol_usuario:
        | "admin_th"
        | "lider"
        | "colaborador"
        | "gerencia"
        | "auditor_externo"
      severidad_alerta: "info" | "atencion" | "critica"
      tipo_adjunto_feed: "ninguno" | "documento" | "link" | "video_imagen"
      tipo_alerta:
        | "contrato_vencimiento"
        | "periodo_prueba_fin"
        | "sst_examen_medico"
        | "sst_certificacion"
        | "sst_induccion"
        | "sst_epp"
        | "formacion_vencimiento"
        | "ciclo_evaluacion"
        | "cumpleanos"
        | "aniversario_ingreso"
        | "otro"
        | "aniversario_bodas"
        | "baby_shower"
        | "fecha_especial"
        | "dotacion_vencimiento"
        | "dotacion_corte"
      tipo_contrato:
        | "indefinido"
        | "fijo"
        | "obra_labor"
        | "prestacion_servicios"
        | "aprendizaje"
        | "externo"
        | "empleado_mision"
        | "aprendizaje_lectiva"
        | "aprendizaje_productiva"
        | "pasantia"
      tipo_criterio: "obligatorio" | "deseable" | "informativo"
      tipo_elemento_identidad: "principio" | "valor"
      tipo_entrega_dotacion: "especie" | "bono_vestuario"
      tipo_evaluador:
        | "autoevaluacion"
        | "lider"
        | "par"
        | "colaborador_a_cargo"
        | "cliente_interno"
      tipo_habilidad: "funcional" | "tecnica"
      tipo_incapacidad:
        | "enfermedad_general"
        | "accidente_laboral"
        | "enfermedad_laboral"
        | "licencia_maternidad"
        | "licencia_paternidad"
        | "otra"
      tipo_publicacion:
        | "anuncio"
        | "politica_sst"
        | "reconocimiento"
        | "logro"
        | "general"
      tipo_umbral_clima: "cantidad" | "porcentaje"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      bloque_evaluacion: [
        "competencias_organizacionales",
        "competencias_funcionales",
        "competencias_liderazgo",
        "roles_y_funciones",
        "cultura",
      ],
      bloque_saber: [
        "formacion_academica",
        "habilidades_funcionales_tecnicas",
        "certificaciones",
        "experiencia",
      ],
      bloque_ser: [
        "esencia",
        "emociones",
        "pertenencia_compromiso",
        "desafios",
      ],
      canal_notificacion: ["email", "whatsapp", "in_app"],
      categoria_criterio: [
        "formacion",
        "experiencia",
        "competencia_tecnica",
        "competencia_conductual",
        "certificacion_idioma",
        "requisito_adicional",
      ],
      categoria_dotacion: ["elemento_personal", "equipo_trabajo"],
      categoria_induccion: [
        "proposito_organizacional",
        "funciones",
        "riesgos_sst",
        "epp",
        "examenes_medicos",
        "formacion",
        "otro",
      ],
      corte_dotacion: ["abril", "agosto", "diciembre"],
      dimension_competencia: ["hacer", "deber"],
      estado_alerta: [
        "pendiente",
        "notificada",
        "resuelta",
        "vencida",
        "descartada",
      ],
      estado_ciclo: [
        "planeado",
        "abierto",
        "en_consolidacion",
        "publicado",
        "cerrado",
      ],
      estado_colaborador: [
        "activo",
        "inactivo",
        "en_proceso_salida",
        "periodo_prueba",
      ],
      estado_curso_colaborador: [
        "asignado",
        "en_curso",
        "completado",
        "vencido",
      ],
      estado_dotacion: ["entregado", "devuelto", "perdido", "danado"],
      estado_entrevista: ["programada", "realizada", "cancelada"],
      estado_pdi: ["pendiente", "en_curso", "cumplido", "vencido"],
      estado_procesamiento_ia: [
        "pendiente",
        "procesando",
        "completado",
        "requiere_revision",
        "error",
      ],
      estado_ronda_clima: ["abierta", "cerrada"],
      estado_vacante: [
        "abierta",
        "pausada",
        "cerrada",
        "cancelada",
        "cubierta",
      ],
      estado_verificacion: ["cumple", "cumple_parcial", "no_cumple_pendiente"],
      etapa_postulacion: [
        "recibido",
        "preseleccionado",
        "entrevista",
        "prueba",
        "oferta",
        "contratado",
        "descartado",
        "evaluacion_lider",
        "devuelto_th",
      ],
      flow_documento_estado: ["pendiente", "generando", "listo", "error"],
      flow_documento_tipo: ["guia", "carta"],
      flow_pilares_estado: ["generando", "listo", "error"],
      modalidad_entrevista: ["presencial", "virtual", "telefonica"],
      nivel_cargo: [
        "operativo",
        "tecnico_administrativo",
        "supervision",
        "directivo",
      ],
      nivel_esperado: ["bajo", "medio", "alto"],
      nivel_riesgo_cargo: ["alto", "medio", "bajo"],
      origen_item_evaluacion: ["competencia", "funcion_cargo"],
      origen_pdi: ["hacer", "deber", "saber", "ser", "mixto"],
      procedencia_dato: [
        "extraido",
        "normalizado",
        "inferido",
        "declarado",
        "verificado",
        "no_informado",
        "en_conflicto",
      ],
      resultado_criterio: [
        "cumple",
        "cumple_parcialmente",
        "no_cumple",
        "no_informado",
        "contradictorio",
        "pendiente_validacion",
      ],
      rol_usuario: [
        "admin_th",
        "lider",
        "colaborador",
        "gerencia",
        "auditor_externo",
      ],
      severidad_alerta: ["info", "atencion", "critica"],
      tipo_adjunto_feed: ["ninguno", "documento", "link", "video_imagen"],
      tipo_alerta: [
        "contrato_vencimiento",
        "periodo_prueba_fin",
        "sst_examen_medico",
        "sst_certificacion",
        "sst_induccion",
        "sst_epp",
        "formacion_vencimiento",
        "ciclo_evaluacion",
        "cumpleanos",
        "aniversario_ingreso",
        "otro",
        "aniversario_bodas",
        "baby_shower",
        "fecha_especial",
        "dotacion_vencimiento",
        "dotacion_corte",
      ],
      tipo_contrato: [
        "indefinido",
        "fijo",
        "obra_labor",
        "prestacion_servicios",
        "aprendizaje",
        "externo",
        "empleado_mision",
        "aprendizaje_lectiva",
        "aprendizaje_productiva",
        "pasantia",
      ],
      tipo_criterio: ["obligatorio", "deseable", "informativo"],
      tipo_elemento_identidad: ["principio", "valor"],
      tipo_entrega_dotacion: ["especie", "bono_vestuario"],
      tipo_evaluador: [
        "autoevaluacion",
        "lider",
        "par",
        "colaborador_a_cargo",
        "cliente_interno",
      ],
      tipo_habilidad: ["funcional", "tecnica"],
      tipo_incapacidad: [
        "enfermedad_general",
        "accidente_laboral",
        "enfermedad_laboral",
        "licencia_maternidad",
        "licencia_paternidad",
        "otra",
      ],
      tipo_publicacion: [
        "anuncio",
        "politica_sst",
        "reconocimiento",
        "logro",
        "general",
      ],
      tipo_umbral_clima: ["cantidad", "porcentaje"],
    },
  },
} as const
