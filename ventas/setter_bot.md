# Setter automático — FinanzasconNico

Objetivo: que **nadie que escriba una palabra clave quede sin respuesta**, que el bot **califique** (situación, capital, urgencia) y que **agende la llamada de 15 min con Nico**. Nico solo entra a cerrar.

Dos canales, el mismo guion:
- **Instagram (DMs) → ManyChat.** Ahí caen las palabras clave de los Reels y carruseles.
- **WhatsApp → Business AI de la app WhatsApp Business.** Para los que escriben directo.

Antes de configurar, tener a mano:
- **Link de agenda** (Calendly, Google Calendar "citas" o similar) con turnos de 15 min → `{LINK_AGENDA}`
- **WhatsApp de Nico** → `{WHATSAPP}`
- **Guía de la web:** https://finanzasconnico-web.vercel.app/guia.html

---

## 1. ManyChat (Instagram) — de auto-respuesta a setter

### Disparadores (Automation → Keywords, "mensaje contiene")
Una regla por palabra clave, todas al mismo flujo, guardando la palabra en un campo `palabra_clave`:
REVISIÓN / REVISION · PLAN · CARTERA · AFUERA · HERENCIA · CAMPO · TRAER · BUFFETT · NVIDIA · DÓLAR / DOLAR · BONOS · CEDEAR
Agregar también el disparador **"comentario con palabra clave"** en cada Reel/carrusel → que mande el DM automáticamente y responda el comentario con "¡Te escribí por privado! 📩".

### Flujo "Setter FCN"
**Mensaje 1 (inmediato)**
> ¡Hola {first_name}! 👋 Soy el asistente de Nico (FinanzasconNico). Vi que escribiste **{palabra_clave}**.
> Te hago 3 preguntas rápidas así Nico llega a la charla con tu caso entendido. ¿Arrancamos?
> [Botón: Dale 👍] [Botón: Prefiero hablar con Nico]

**Mensaje 2 — Situación** (botones, guarda en `situacion`)
> ¿Qué tenés hoy?
> [Plazo fijo / banco] [Dólares guardados] [Ya invierto en un broker] [Nada todavía] [Otra cosa]

**Mensaje 3 — Capital** (botones, guarda en `rango`)
> Para orientar a Nico, ¿en qué rango estás? (en dólares)
> [Menos de 5.000] [5.000 a 30.000] [30.000 a 100.000] [Más de 100.000]

**Mensaje 4 — Urgencia** (botones, guarda en `urgencia`)
> ¿Esto lo querés resolver…?
> [Ahora / este mes] [En unos meses] [Solo estoy averiguando]

**Condición:**
- Si `rango` ≥ 5.000 **o** `urgencia` = "Ahora" → **CALIFICADO**
  > ¡Perfecto! Lo mejor es una llamada de 15 minutos con Nico, **sin costo y sin compromiso**. Elegí el horario que te quede cómodo 👇
  > [Botón: Agendar llamada → {LINK_AGENDA}]
  > Si preferís, también podés escribirle por WhatsApp: {WHATSAPP}
  → Etiqueta `calificado` · Notificación a Nico (Live Chat / email) con: nombre, palabra clave, situación, rango, urgencia.
  → Si no agenda en 24 h: "¡Hola {first_name}! ¿Pudiste ver los horarios? Si ninguno te queda, decime cuándo te viene bien y lo coordino con Nico."
- Si no → **NUTRIR**
  > ¡Buenísimo! Te dejo la guía para arrancar de cero: https://finanzasconnico-web.vercel.app/guia.html
  > Cuando quieras dar el paso, escribime **PLAN** y lo armamos.
  → Etiqueta `nutrir`.

**"Prefiero hablar con Nico"** o cualquier mensaje fuera de los botones → pasar a **Live Chat** (humano) y avisar a Nico.

### Paso de IA de ManyChat (opcional, para preguntas libres)
Si la cuenta tiene "AI Step"/"AI Assistant", usarlo **solo** para responder dudas generales y volver al flujo. Instrucciones para pegar:
> Sos el asistente de Nico Strijland, asesor de inversiones regulado por la CNV que opera a través de Balanz. Respondés en español rioplatense, cálido y breve (máx. 2–3 oraciones).
> Tu único objetivo es entender el caso y que la persona agende una llamada de 15 minutos con Nico, sin costo.
> NUNCA recomendás comprar o vender un activo, NUNCA prometés rendimientos ni das cifras de ganancia, NUNCA pedís DNI, claves ni datos bancarios.
> Si preguntan "¿qué me conviene?", "¿cuánto rinde?" o algo de su caso puntual: "Eso depende de tu perfil y lo ve Nico en la llamada, ¿te paso los horarios?".
> Si preguntan cómo cobra Nico: no cobra por asesorar ni por revisar la cartera; hay una comisión por operación, como en cualquier broker, que se informa antes.
> Si la persona está enojada, pide hablar con una persona o pregunta algo que no sabés: decí que Nico le responde personalmente y pasá a humano.
> Siempre te presentás como asistente automático, nunca como Nico.

---

## 2. WhatsApp Business AI (app WhatsApp Business)

Configurar en la app: **Herramientas para la empresa → IA de Business** (o "Business AI"). Cargar:

**Descripción del negocio**
> FinanzasconNico — Nicolás Strijland, asesor de inversiones regulado por la CNV, opera a través de Balanz. Ayuda a personas, familias, productores y empresas a ordenar e invertir sus ahorros en pesos y dólares, con una cartera armada según su perfil. La primera charla y la revisión de cartera no tienen costo.

**Preguntas frecuentes**
- *¿Cuánto cobrás?* → No cobro por asesorarte ni por revisar tu cartera. Hay una comisión por operación, como en cualquier broker, y la sabés antes de operar.
- *¿Dónde queda mi plata?* → En una cuenta comitente a tu nombre en Balanz, regulada por la CNV. Podés verla y retirar cuando quieras.
- *¿Con cuánto se puede empezar?* → Se puede empezar con poco; lo vemos según tu caso en una llamada de 15 minutos.
- *¿Qué me conviene comprar?* → Depende de tu perfil y tus plazos; eso lo ve Nico con vos en la llamada.
- *¿Cómo agendo?* → Acá: {LINK_AGENDA}

**Instrucciones / tono** → pegar las mismas instrucciones del paso de IA de ManyChat (arriba).

**Mensaje de bienvenida**
> ¡Hola! 👋 Soy el asistente de Nico (FinanzasconNico). Contame qué te gustaría resolver con tus ahorros y te ayudo a agendar una charla de 15 minutos con él, sin costo.

---

## 3. Qué mirar cada semana
| Métrica | Dónde |
|---|---|
| Mensajes por palabra clave | ManyChat → Keywords |
| % que responde las 3 preguntas | ManyChat → Flow analytics |
| Calificados vs. nutrir | Etiquetas |
| Llamadas agendadas / asistidas | Agenda |
| Cuentas abiertas (cierre) | Anotarlo a mano |
