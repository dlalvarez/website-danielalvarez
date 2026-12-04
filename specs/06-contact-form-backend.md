# SPEC 06 — Formulario de contacto con endpoint propio, Resend y contenedor Docker

> **Status:** Implementado
> **Depends on:** —
> **Date:** 2026-12-03
> **Objective:** Conectar el formulario de contacto a un endpoint propio `/api/contact` que envía el mensaje por Resend, y empaquetar el sitio en un contenedor Docker para la Synology DS923+.

## Por qué existe este spec

El formulario valida en el cliente pero el envío es un `setTimeout` simulado (`src/scripts/contact-form.ts`). Además, la página de éxito promete "une copie de votre message vient d'être envoyée" y el formulario afirma "données hébergées au Canada", y ninguna de las dos cosas es cierta. El sitio se aloja en un contenedor en una Synology DS923+ detrás de Nginx Proxy Manager, así que el endpoint corre en un servidor Node propio y no en un servicio serverless de terceros.

## Scope

**In:**

- Adaptador `@astrojs/node` en modo `standalone`. El sitio sigue prerenderizado (`output: 'static'`); solo `/api/contact` se ejecuta bajo demanda.
- Endpoint `src/pages/api/contact.ts` (`prerender = false`, método `POST`) que valida, filtra spam y envía un correo con la API de Resend.
- Validación compartida entre cliente y servidor en `src/utils/contact-validation.ts`; listas de opciones en `src/config/contact.ts`.
- Antispam: campo honeypot, tiempo mínimo, comprobación de `Origin`, límite de tamaño y límite de envíos por IP en memoria.
- Cliente: envío real con `fetch` cuando existe `PUBLIC_CONTACT_ENDPOINT`; modo demo simulado con aviso cuando no existe; estado de error de red o de servidor.
- Textos veraces: sin promesa de copia al visitante y nueva nota de privacidad; actualizar `legal.astro`.
- `Dockerfile`, `.dockerignore`, `compose.yaml` y `docs/deploy-synology.md`.
- `.env.example` con las variables del formulario.

**Out of scope (para specs futuros):**

- Copia o autorrespuesta al visitante.
- Captcha (Turnstile u otros) y almacenamiento de mensajes en base de datos.
- Configuración de Nginx Proxy Manager, DNS y certificados (se documenta, no se automatiza).
- Verificación del dominio en Resend y compra o registro de dominio.
- Panel de administración o bandeja de mensajes.
- Traducciones del formulario (SPEC 07).
- Limpieza de CSS y estilos del formulario.

## Data model

```ts
// src/config/contact.ts
export const CONTACT_TYPES   = ['Identité visuelle', 'Refonte de marque', 'Design graphique', 'Direction artistique', 'UX/UI', 'Autre'] as const;
export const CONTACT_BUDGETS = ['Moins de 15 000 $', '15 000 – 30 000 $', '30 000 – 60 000 $', 'Plus de 60 000 $', 'À définir ensemble'] as const;
export const CONTACT_DELAYS  = ['Dans les 3 mois', 'Printemps 2027', 'Été 2027 ou plus tard', 'Pas de date fixe'] as const;
export const CONTACT_LIMITS  = { messageMin: 20, messageMax: 1000, minElapsedMs: 3000, maxBodyBytes: 10_000, perIpPerHour: 5 } as const;
```

```ts
// src/utils/contact-validation.ts
export interface ContactPayload {
  nom: string;
  mail: string;
  entreprise?: string;
  type: string;                 // '' o uno de CONTACT_TYPES
  budget?: string;              // '' o uno de CONTACT_BUDGETS
  delai?: string;               // '' o uno de CONTACT_DELAYS
  message: string;
  consentement: boolean;
  website: string;              // honeypot: debe llegar vacío
  elapsedMs: number;            // tiempo entre carga del formulario y envío
}
export type ContactErrors = Partial<Record<'mail' | 'message' | 'consentement' | 'type', string>>;
export function validateContact(p: ContactPayload): ContactErrors;   // sin dependencias; usada en cliente y servidor
```

```ts
// Respuestas de POST /api/contact (JSON)
type ContactResponse =
  | { ok: true }                                         // 200
  | { ok: false; errors: ContactErrors }                 // 400
  | { ok: false; error: 'rate_limited' }                 // 429
  | { ok: false; error: 'unavailable' };                 // 500 / 502
```

Variables de entorno:

```sh
PUBLIC_CONTACT_ENDPOINT=/api/contact   # en build: sin ella el formulario funciona en modo demo
RESEND_API_KEY=                        # solo servidor
CONTACT_FROM=                          # ej. onboarding@resend.dev en pruebas
CONTACT_TO=                            # destinatario de los mensajes
RESEND_API_URL=                        # opcional; por defecto https://api.resend.com/emails (permite un mock local)
```

Convenciones:

- El honeypot se llama `website`, está fuera de pantalla y fuera del orden de tabulación, con `aria-hidden="true"` y `autocomplete="off"`.
- Si `website` no está vacío o `elapsedMs < minElapsedMs`, el servidor responde `200 { ok: true }` sin enviar nada, para no avisar al bot.
- `Origin`, si existe, debe coincidir con el `Host` de la petición; si no coincide responde `403`.
- Límite por IP: lee la primera dirección de `X-Forwarded-For` (el sitio está detrás de Nginx Proxy Manager) y si no existe usa `clientAddress`.
- Correo: asunto `Nouveau message — <type> — <nom>` sin saltos de línea, `reply_to` = correo del visitante, cuerpo de texto plano.
- El servidor nunca devuelve la clave de API ni el mensaje de error del proveedor al cliente.
- Cada archivo nuevo de ejemplo de configuración usa valores vacíos o claramente falsos.

## Implementation plan

1. Instalar `@astrojs/node`, añadir `adapter: node({ mode: 'standalone' })` a `astro.config.mjs` sin cambiar `output`. Prueba: `npm run build` y `HOST=0.0.0.0 PORT=4321 node dist/server/entry.mjs` sirve la home y las demás páginas. Si ya existen `scripts/check-links.mjs` o `scripts/check-seo.mjs`, apuntarlos a `dist/client`.
2. Crear `src/config/contact.ts` y `src/utils/contact-validation.ts`; hacer que `contact.astro` y `src/scripts/contact-form.ts` los usen en lugar de sus constantes locales. Prueba: el formulario valida igual que antes.
3. Crear `src/pages/api/contact.ts` con validación servidora y envío a Resend mediante `fetch`. Responde 400 con `errors` si la validación falla, 500 `unavailable` si faltan variables y 502 `unavailable` si Resend falla. Prueba con `curl` y un mock de `RESEND_API_URL`.
4. Añadir antispam al endpoint: honeypot, `elapsedMs`, `Origin`, límite de `maxBodyBytes` y límite por IP en `src/utils/rate-limit.ts`. Prueba con `curl` repetido.
5. Actualizar `contact.astro` y `src/scripts/contact-form.ts`: campo honeypot, `elapsedMs` desde la carga, envío con `fetch` si existe `PUBLIC_CONTACT_ENDPOINT`, modo demo con aviso "Mode démo — votre message n'a pas été envoyé" si no existe, y mensaje de error con enlace `mailto:` de respaldo en fallos de red o de servidor. El estado de envío no se pierde si falla: el formulario conserva los datos.
6. Reescribir los textos: quitar de la página de éxito la frase de la copia y el `data-mail`, y cambiar la nota del formulario a "Aucun témoin publicitaire · message transmis par courriel (Resend)".
7. Actualizar `legal.astro` para nombrar a Resend como proveedor que procesa el mensaje y el correo.
8. Crear `Dockerfile` (compilación en dos etapas con Node ≥ 22.23.4, `HOST=0.0.0.0`, `PORT=4321`, `PUBLIC_CONTACT_ENDPOINT` como `ARG`), `.dockerignore`, `compose.yaml` con las variables de entorno y `restart: unless-stopped`. Prueba: `docker compose up --build` y abrir `http://localhost:4321`.
9. Escribir `docs/deploy-synology.md`: pasos para Container Manager y una entrada de Nginx Proxy Manager (host de reenvío, puerto 4321, WebSockets desactivados, cabecera `X-Forwarded-For`, certificado).
10. Crear o ampliar `.env.example` con las cinco variables y actualizar `CLAUDE.md` con el adaptador, el endpoint y el modo demo.

## Acceptance criteria

- [ ] `npm run build` termina sin errores con y sin `PUBLIC_CONTACT_ENDPOINT`.
- [ ] `node dist/server/entry.mjs` sirve las páginas estáticas y `POST /api/contact`.
- [ ] Sin `PUBLIC_CONTACT_ENDPOINT`, enviar un formulario válido muestra la página de éxito y un aviso visible "Mode démo", y no hace ninguna petición de red.
- [ ] Con `PUBLIC_CONTACT_ENDPOINT=/api/contact`, enviar un formulario válido hace un `POST` y la página de éxito aparece solo si la respuesta es `{ ok: true }`.
- [ ] Un `POST` con un correo inválido, un mensaje de menos de 20 caracteres o sin consentimiento devuelve 400 con `errors` correspondientes.
- [ ] Un `POST` válido con un mock de Resend produce exactamente 1 petición al mock, con `reply_to` igual al correo enviado y el asunto sin saltos de línea.
- [ ] Un `POST` con `website` relleno o `elapsedMs` menor de 3000 devuelve 200 y no envía ningún correo.
- [ ] Un `POST` con `Origin` de otro host devuelve 403.
- [ ] Un cuerpo de más de 10 000 bytes devuelve 413.
- [ ] La sexta petición válida desde la misma IP en una hora devuelve 429.
- [ ] Sin `RESEND_API_KEY`, `CONTACT_FROM` o `CONTACT_TO`, el endpoint devuelve 500 `unavailable` y no revela qué variable falta.
- [ ] Si el mock de Resend responde 500, el cliente muestra un mensaje de error con enlace `mailto:` y el formulario conserva lo que escribió el visitante.
- [ ] La página de éxito no contiene "copie" ni el correo del visitante.
- [ ] La nota del formulario ya no contiene "Canada".
- [ ] `legal.astro` nombra a Resend como proveedor.
- [ ] La clave `RESEND_API_KEY` no aparece en `dist/client` ni en ningún archivo versionado.
- [ ] `docker compose up --build` arranca el contenedor y responde en el puerto 4321.
- [ ] `docs/deploy-synology.md` existe y describe la entrada de Nginx Proxy Manager.

## Decisions

- **Yes:** endpoint propio con Resend. Hosting propio en la Synology; los datos pasan por el servidor de Daniel y solo se delega el envío del correo.
- **No:** Formspree o Web3Forms. Decidido por el propio servidor y control de datos.
- **Yes:** `@astrojs/node` en modo `standalone`. Un único proceso Node sirve el sitio estático y la API dentro del contenedor.
- **No:** nginx para servir estáticos más un proceso Node aparte. Dos contenedores para un sitio pequeño.
- **Yes:** `output: 'static'` con una sola ruta bajo demanda. Todo el sitio sigue prerenderizado.
- **Yes:** `PUBLIC_CONTACT_ENDPOINT` y modo demo. El spec se implementa y se prueba sin cuenta de Resend.
- **Yes:** honeypot + tiempo mínimo + `Origin` + límite por IP. Frena bots sencillos sin cookies ni scripts externos.
- **No:** Turnstile. Carga un script externo y necesita cuenta; si el spam crece se añade en otro spec.
- **Yes:** quitar la copia al visitante. Evita que el endpoint envíe correo a direcciones arbitrarias.
- **Yes:** `CONTACT_FROM` y `CONTACT_TO` por variables. No se inventa un dominio en el código; en pruebas sirve `onboarding@resend.dev`.
- **Yes:** `fetch` directo a la API de Resend. Evita una dependencia por una sola llamada.
- **Yes:** `RESEND_API_URL` opcional. Permite probar el endpoint con un mock local sin tocar la cuenta.
- **Yes:** límite por IP en memoria. Hay un solo contenedor; el contador se reinicia al reiniciarlo y es aceptable.
- **Yes:** documentar Nginx Proxy Manager, no automatizarlo. Es configuración manual del NAS.

## Risks

| Risk | Mitigation |
| ---- | ---------- |
| Detrás de Nginx Proxy Manager todas las peticiones parecen venir de la misma IP | Leer `X-Forwarded-For` y documentar la cabecera en `docs/deploy-synology.md`. |
| Un cliente puede falsear `X-Forwarded-For` y saltarse el límite | Aceptado: el límite es una defensa débil; el honeypot y el tiempo mínimo siguen activos. |
| Resend rechaza el remitente si el dominio no está verificado | En pruebas usar `onboarding@resend.dev` con `CONTACT_TO` igual al correo de la cuenta; documentarlo. |
| `dist/` pasa a tener `client/` y `server/` y rompe los scripts de otros specs | El paso 1 actualiza `check-links` y `check-seo` si existen, y se prueba con el build. |
| `PUBLIC_CONTACT_ENDPOINT` se fija en build y el sitio queda en modo demo si se olvida el `ARG` de Docker | El Dockerfile fija el valor por defecto `/api/contact` y la prueba de aceptación lo verifica. |
| El contador por IP crece sin límite | Eliminar entradas con más de 1 hora en cada petición. |
| Si el contenedor se cae, el formulario deja de funcionar | El fallback `mailto:` del paso 5 y `restart: unless-stopped` en `compose.yaml`. |

## What is **not** in this spec

- Copia o autorrespuesta al visitante.
- Captcha y base de datos de mensajes.
- Configuración de Nginx Proxy Manager, DNS y certificados.
- Verificación del dominio en Resend.
- Traducciones del formulario (SPEC 07).
