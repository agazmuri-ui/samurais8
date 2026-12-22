# Activar la cuenta Google del colegio (lista de pasos)

Nada de esto está hecho todavía. Cada paso que publica o cambia Google Cloud lo haces tú o me das el visto bueno.

## Plan (los alumnos tienen cuentas de otros dominios)
Los alumnos entran con cuentas @alumno.csb.cl, @manquehue.org y @colegiosananselmo.org (editable en `DOMINIOS_ALUMNOS` de `js/config.js`). Eso son organizaciones de Google distintas de colegiosanbenito.org, así que un proyecto «Interno» (como PlanifiK2) **no las deja entrar**. Por eso hay dos clientes:
- **Alumnos**: proyecto nuevo (por ejemplo «Samurais8») con público **Externo**, publicado en producción, solo con permisos no sensibles (`openid`, `email`, `profile`, `drive.appdata`, `drive.file`): no requiere verificación de Google. Origen autorizado: `https://agazmuri-ui.github.io`. Su ID de cliente va en `GOOGLE_CLIENT_ID`.
- **Profesor**: el cliente interno de PlanifiK2 (ya en `GOOGLE_CLIENT_ID_PROFESOR`). Falta agregar `drive.readonly` en su acceso a los datos.

Pasos:
1. Crear el proyecto nuevo, habilitar Drive API, configurar el público Externo con los permisos no sensibles, crear el cliente OAuth web y copiar su ID a `GOOGLE_CLIENT_ID`.
2. Agregar `drive.readonly` al proyecto PlanifiK2 (solo lo usa el panel del profesor).
3. Si algún colegio bloquea apps de terceros en su Workspace, el administrador de ese dominio debe permitir el ID de cliente (Seguridad > Controles de API).
4. Probar con una cuenta de alumno de cada dominio: entrar, jugar un nivel, «Enviar a mi profesor» y luego en `profesor.html` «Cargar desde Google Drive».

## Qué hace cada permiso
- `drive.appdata`: carpeta oculta de la app en el Drive del alumno (su progreso).
- `drive.file`: crear su archivo `samurais8-reporte.json` y compartirlo con el profesor.
- `drive.readonly` (solo en el panel del profesor): leer los reportes compartidos contigo.

## Riesgos conocidos
- El código de Google nunca se ha ejecutado en línea: la primera prueba puede requerir ajustes menores.
- Si un alumno no completa el curso, queda en blanco; el progreso de cada alumno es independiente.
- Los reportes contienen nombre y curso: viven en el Drive del alumno y en el tuyo, no en el repositorio.
