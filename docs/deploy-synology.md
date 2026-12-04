# Despliegue en Synology DS923+ (Container Manager + Nginx Proxy Manager)

El sitio corre en un único contenedor Node (`@astrojs/node`, modo `standalone`) que sirve las páginas estáticas y `POST /api/contact`. Puerto interno: **4321**.

## 1. Variables

Crea un archivo `.env` junto a `compose.yaml` (no se versiona):

```sh
SITE_URL=https://tu-dominio.example      # canónicos, Open Graph y sitemap (se fija al construir)
RESEND_API_KEY=re_...                    # clave de la cuenta de Resend
CONTACT_FROM=onboarding@resend.dev       # en pruebas; en producción, un remitente de dominio verificado
CONTACT_TO=tu-correo@example.com         # en pruebas con onboarding@resend.dev, el correo de la cuenta de Resend
```

`PUBLIC_CONTACT_ENDPOINT` ya vale `/api/contact` como `ARG` en `Dockerfile` y `compose.yaml`; sin él el formulario queda en modo demo. `SITE_URL` y `PUBLIC_CONTACT_ENDPOINT` se fijan **al construir**: si los cambias, reconstruye la imagen.

## 2. Container Manager

1. Copia el repositorio a la Synology (por ejemplo `/volume1/docker/portfolio-daniel`) junto con el `.env`.
2. Container Manager → **Proyecto** → **Crear**. Elige esa carpeta; usará `compose.yaml`.
3. Activa la construcción de la imagen y arranca el proyecto. `restart: unless-stopped` lo reinicia tras un corte.
4. Comprueba `http://IP-DE-LA-NAS:4321` desde la red local.

Por línea de comandos: `docker compose up --build -d`.

## 3. Nginx Proxy Manager

**Hosts → Proxy Hosts → Add Proxy Host**

| Campo | Valor |
| --- | --- |
| Domain Names | tu dominio |
| Scheme | `http` |
| Forward Hostname / IP | IP de la NAS (o nombre del contenedor si comparten red Docker) |
| Forward Port | `4321` |
| Block Common Exploits | activado |
| Websockets Support | **desactivado** (el sitio no usa WebSockets) |

Pestaña **SSL**: solicita un certificado Let's Encrypt, activa **Force SSL** y **HTTP/2**.

Pestaña **Advanced** (cabeceras; NPM ya añade `X-Forwarded-For`, pero conviene fijarlo):

```nginx
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header Host $host;
```

- `X-Forwarded-For` es necesaria: el límite de 5 envíos por hora y por IP lee su primera dirección. Sin ella, todas las visitas parecerían venir de la IP de NPM.
- `Host` debe conservarse: el endpoint rechaza con 403 un `Origin` que no coincida con el `Host`.

## 4. Pruebas

- `curl -i https://tu-dominio/` responde 200.
- Envía el formulario desde el sitio; debe llegar un correo a `CONTACT_TO` con `Reply-To` igual al correo del visitante.
- Resend con `onboarding@resend.dev` solo entrega a la dirección de tu cuenta de Resend. Para producción verifica un dominio en Resend y usa un remitente de ese dominio.

## 5. Actualizar

```sh
git pull && docker compose up --build -d
```
