-- La base trabajaba en hora universal: desde las 7 p. m. en Colombia, las fechas
-- que se llenan solas (current_date) quedaban en el día siguiente.
-- Idempotente. Las marcas de tiempo (timestamptz) no cambian: solo la zona con la que se leen.
alter database postgres set timezone to 'America/Bogota';
