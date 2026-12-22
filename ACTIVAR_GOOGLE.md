# Activar la cuenta Google del colegio (lista de pasos)

Nada de esto está hecho todavía. Cada paso que publica o cambia Google Cloud lo haces tú o me das el visto bueno.

## Opción recomendada: reutilizar PlanifiK2
PlanifiK2 ya tiene proyecto interno (`planifik2-518413`), cliente OAuth web y la página en `https://agazmuri-ui.github.io`.
Google autoriza **orígenes** (sin ruta), así que si el dojo se publica bajo el mismo dominio, por ejemplo
`https://agazmuri-ui.github.io/samurais8/`, **no hay que agregar origen nuevo**.

1. **Publicar** (requiere tu aprobación): crear un repositorio de Pages con el contenido de esta carpeta, sin reportes ni notas (el `.gitignore` los excluye).
   Antes, cambiar los códigos de taller en `js/config.js`. Si no quieres que las preguntas y códigos sean públicos, la alternativa es alojarlo en un sitio del colegio.
2. **Google Cloud > Google Auth Platform > Acceso a los datos**: agregar los permisos
   `.../auth/drive.appdata` (ya está), `.../auth/drive.file` y `.../auth/drive.readonly`. El público es «Interno», así que no pide verificación.
3. **`js/config.js`**: poner
   - `GOOGLE_CLIENT_ID: '579425298539-ual69ibljkvschamrqspd4o5gevsdh1e.apps.googleusercontent.com'` (el mismo de PlanifiK2; es público)
   - `CORREO_PROFESOR: ` tu correo del colegio.
4. **Confirmar el dominio de los alumnos**. Si no usan `@colegiosanbenito.org`, ajustar `DOMINIO`; además el público «Interno» solo admite cuentas de tu organización de Workspace.
5. **Probar con una cuenta de alumno de prueba**: entrar, jugar un nivel, «Enviar a mi profesor», y luego en `profesor.html` «Cargar desde Google Drive».

## Qué hace cada permiso
- `drive.appdata`: carpeta oculta de la app en el Drive del alumno (su progreso).
- `drive.file`: crear su archivo `samurais8-reporte.json` y compartirlo con el profesor.
- `drive.readonly` (solo en el panel del profesor): leer los reportes compartidos contigo.

## Riesgos conocidos
- El código de Google nunca se ha ejecutado en línea: la primera prueba puede requerir ajustes menores.
- Si un alumno no completa el curso, queda en blanco; el progreso de cada alumno es independiente.
- Los reportes contienen nombre y curso: viven en el Drive del alumno y en el tuyo, no en el repositorio.
