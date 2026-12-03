# Carruseles semanales — FinanzasconNico

Objetivo: **consultas de calidad como si hubiera pauta, sin pagar pauta.** Cada post tiene que llevar a un mensaje (palabra clave), no solo a vistas.

## Datos fijos
- Metricool brand id: `7674832` · zona horaria `America/Buenos_Aires`
- Plan de Metricool: **20 publicaciones por mes calendario** (cuenta todo: Reels y carruseles, publicados y programados).
- Reels (los graba Nico): reservar **domingo, miércoles y viernes a las 10:00** → ~13 por mes.
- Carruseles (los hace Claude): rellenan lo que sobra del cupo, **martes y/o jueves a las 10:00** (si un día ya tiene post, usar otro día libre a las 10:00 o 18:00, que son las horas pico).
- Redes para carruseles: **Instagram (POST con varias imágenes) + Facebook (POST)**.

## Pasos cada semana
1. **Ver la grilla.** `getScheduledPosts` desde hoy hasta fin del mes siguiente. Contar cuántos posts hay en el mes en curso (publicados + pendientes). Cupo libre = 20 − ese número, **dejando lugar para los Reels de dom/mié/vie que todavía no estén programados**.
2. **Medir.** `getAnalyticsDataByMetrics` de las últimas 4 semanas: Reels (`IGRE03,IGRE11,IGRE21,IGRE12,IGRE07,IGRE30`) y posts (`IGPO…` si existen). Anotar qué temas trajeron más alcance, guardados, compartidos y comentarios.
2b. **Competencia y virales.** `getAnalyticsDataByMetrics` con `IGCR01,IGCR03,IGCR04,IGCR05,IGCR07,IGCR08,IGCR10` (Reels de competidores cargados en Metricool, últimas 2 semanas). Anotar los 5 con más interacción: tema, gancho (primera frase del texto), formato. Sumar WebSearch de "video viral finanzas Argentina" de la semana. Adaptar lo que funciona al estilo de Nico, nunca copiar.
   **Pilares de contenido (proporción mensual):** 40% plata del día a día argentina (dólar, sueldo, aguinaldo, plazo fijo, alquiler, colchón, cuentas con números concretos) · 25% casos reales de clientes (sin nombres) · 20% noticia del día traducida a "qué significa para tu bolsillo" · 15% autoridad y confianza (cómo cobro, mitos, preguntas de seguidores, "no te vendo humo"). Posicionamiento: el asesor regulado que habla claro, contra los "gurús" que prometen hacerte rico.
3. **Investigar.** WebSearch de noticias económicas de Argentina y mercados de la semana (dólar, riesgo país, bonos, inflación/INDEC, BCRA, CEDEARs, empresas grandes de EE.UU., Brasil). Elegir temas que: (a) estén pasando ahora, o (b) se guarden mucho (glosarios, "3 errores", "cómo funciona X", checklists).
4. **Elegir 1–2 carruseles** para la semana siguiente (sin pasar el cupo). Cada uno con una **palabra clave** distinta para poder medir: REVISIÓN, PLAN, CARTERA, AFUERA, BONOS, CEDEAR, DÓLAR, etc.
5. **Escribir el spec** en `carruseles/specs/AAAA-MM-DD-tema.json` (ver `buffett.json`). Estructura: placa 1 `cover` con gancho fuerte → 4–6 placas `point`/`stat` con UNA idea y, si se puede, un número concreto → última `cta` con la palabra clave. Máximo ~35 palabras por placa.
6. **Generar:** `node carruseles/render.js carruseles/specs/<archivo>.json` → PNG en `carruseles/out/<nombre>/`. No puede aparecer "AVISO: placa X desborda".
7. **Revisar CADA placa mirando la imagen** (Read de cada PNG): texto que no se corte ni desborde, tildes y ñ bien, voseo argentino (escribime, mirá, tenés), datos con fuente, nada que tape el pie. Si algo no está perfecto, corregir y volver a generar.
8. **Subir:** commit + push de spec y PNG a la rama de trabajo. Verificar que cada imagen responda 200 en `https://raw.githubusercontent.com/finanzasconnico/Finanzasconnico/<rama>/carruseles/out/<nombre>/NN.png`.
9. **Programar** con `createScheduledPost`: `media` = las URLs raw en orden, providers instagram + facebook, `instagramData.type = "POST"`, `facebookData.type = "POST"`, `autoPublish: true`, **mínimo 48 h de anticipación** (así Nico puede frenarlo). Texto del post: gancho + 3–4 líneas de resumen + "👉 Escribime <PALABRA> por mensaje" + aclaración + 5–6 hashtags (siempre `#finanzasconnico`). `firstCommentText`: una pregunta para generar comentarios.
10. **Avisar a Nico** con un resumen: qué carruseles, qué día y hora, palabra clave, link del planner, cupo usado del mes y qué temas de Reel le conviene grabar esa semana (con guion corto línea por línea, para grabar cada línea como clip).

## Reglas (Nico es asesor regulado por la CNV)
- Nunca recomendar comprar/vender un activo puntual ni prometer rendimientos. Hablar de conceptos, contexto y "depende de tu perfil".
- Toda cifra o noticia con fuente verificada en la investigación; si no se puede verificar, no va.
- Siempre la aclaración: `Operaciones a través de Balanz, a nombre del titular. Rendimientos no garantizados. Contenido informativo, no es una recomendación de inversión.`
- No pasar el cupo de 20 por mes. Si no hay cupo, no programar y avisar.
- No tocar ni borrar posts ya programados por Nico o por otras sesiones.
