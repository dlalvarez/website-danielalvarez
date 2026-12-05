# Envío de correos con Resend

Los dos formularios del sitio envían por Resend, con el mismo código (`src/utils/resend.ts`):

| Formulario | Ruta | Cuándo existe |
| --- | --- | --- |
| Contacto (`/contact`, `/en/contact`, `/es/contacto`) | `POST /api/contact` | `SITE_MODE=production` |
| «Me prévenir» de la página de espera | `POST /api/bientot` | `SITE_MODE=construction` o `maintenance` |

Cada mensaje llega a `CONTACT_TO`, en francés, con **Reply-To** = el correo del visitante: responder al
correo escribe directamente a esa persona.

## Variables

| Variable | Cuándo se lee | Valor |
| --- | --- | --- |
| `RESEND_API_KEY` | En cada envío (servidor) | Clave `re_...` de Resend. Permiso «Sending access» basta. |
| `CONTACT_FROM` | En cada envío (servidor) | Remitente, p. ej. `Daniel Alvarez <hola@dominio.ca>`. El dominio tiene que estar verificado en Resend. |
| `CONTACT_TO` | En cada envío (servidor) | Destinatario. Varios: separados por comas. |
| `PUBLIC_CONTACT_ENDPOINT` | Al construir | `/api/contact`. **Sin valor, el formulario de contacto queda en modo demo** (no envía nada). |
| `RESEND_API_URL` | En cada envío (servidor) | Opcional, solo para un mock local. Déjala vacía. |

Las cuatro variables de servidor se declaran en `astro.config.mjs` (`astro:env`, `access: 'secret'`): nunca
entran en el código enviado al navegador.

## Antes de producción: dominio

Sin dominio verificado, Resend solo permite `onboarding@resend.dev` como remitente y solo envía al correo de
la cuenta de Resend. Para enviar a cualquier `CONTACT_TO`:

1. Resend → **Domains → Add Domain** (mejor un subdominio, p. ej. `mail.dominio.ca`).
2. Copia los registros DNS (SPF, DKIM y opcionalmente DMARC) en el proveedor del dominio.
3. Espera el estado **Verified**. Después usa una dirección de ese dominio en `CONTACT_FROM`.

## En Vercel

1. **Settings → Environment Variables**: añade `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO` y
   `PUBLIC_CONTACT_ENDPOINT=/api/contact`. Marca `RESEND_API_KEY` como **Sensitive**.
2. **Deployments → ⋯ → Redeploy** (`PUBLIC_CONTACT_ENDPOINT` se lee al construir).
3. Prueba el formulario. Si falla, mira **Logs** del despliegue: las líneas `[resend]` dan el código y el
   mensaje de Resend (el visitante solo ve un mensaje de error genérico).

## En local

En `.env` (no se versiona):

```sh
RESEND_API_KEY=re_...
CONTACT_FROM=onboarding@resend.dev
CONTACT_TO=correo-de-la-cuenta-resend@ejemplo.com
PUBLIC_CONTACT_ENDPOINT=/api/contact
```

Reinicia `npm run dev`. Con `onboarding@resend.dev`, `CONTACT_TO` tiene que ser el correo de la cuenta de
Resend.

Para probar sin enviar correos reales: un servidor mock y `RESEND_API_URL=http://127.0.0.1:PUERTO/emails`.

## Respuestas de las rutas

| Código | Significado |
| --- | --- |
| 200 | Enviado (o robot detectado: se responde OK sin enviar). |
| 400 | Datos inválidos. |
| 403 | `Origin` distinto del host. |
| 413 | Cuerpo demasiado grande. |
| 429 | Límite por IP alcanzado. |
| 500 `unavailable` | Falta alguna de las tres variables de servidor. |
| 502 | Resend rechazó el envío o no respondió en 8 s (ver logs `[resend]`). |
