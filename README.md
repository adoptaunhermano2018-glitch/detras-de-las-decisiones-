# Detrás de las decisiones

Blog estático con Eleventy + panel de escritura Decap CMS. Se publica en Netlify desde GitHub.

## Puesta en marcha (una sola vez)

1. **GitHub**: crea un repositorio vacío y sube todo el contenido de esta carpeta (sin `node_modules` ni `_site`).
2. **Config del panel**: en `src/admin/config.yml` cambia `repo: TU_USUARIO/TU_REPOSITORIO` por tu repositorio real y guarda el cambio en GitHub.
3. **Netlify**: "Add new site" > "Import from Git" > elige tu repositorio. Netlify detecta `netlify.toml` y publica.
4. **Acceso al panel**: en Netlify, ve a Site configuration > Access & security > OAuth, instala el proveedor de GitHub (te pide crear una OAuth App en GitHub; sigue los pasos en pantalla). Si la ruta cambió, consulta la documentación de Decap: https://decapcms.org/docs/github-backend/
5. Entra a `https://TU-SITIO.netlify.app/admin/`, inicia sesión con GitHub y escribe.

Solo las cuentas de GitHub con permiso de escritura en el repositorio podrán entrar al panel.

## Escribir y publicar

- En /admin/ elige "Artículos" > "Nuevo artículo". La plantilla ya trae la estructura: escenario, protagonista, alternativas, decisión, señales, desenlace y reflexión.
- "Borrador" activado = no se publica. Desactívalo y guarda para que salga en el sitio (Netlify tarda un minuto).
- El artículo `sesgo-retrospectivo` es de ejemplo: edítalo o bórralo.

## Suscriptores

El formulario guarda los correos en Netlify Forms (panel de Netlify > Forms). No envía correos. Para enviar newsletters, exporta la lista a Buttondown, MailerLite o similar.

## Probar en tu computadora

    npm install
    npm start

Abre http://localhost:8080. Para probar el panel en local: `npx decap-server` en otra terminal y entra a /admin/.
