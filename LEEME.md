# 8° Guerreros del Pensamiento

App de Filosofía 8° (U1, U2 y U3) en una página web simple: HTML + JS, sin instalar nada.
Abre `index.html` (alumnos) o `profesor.html` (panel del profesor) con doble clic en Chrome. No hay que instalar nada.
La cuenta Google solo funcionará cuando la página esté publicada (ver más abajo).

## Para el alumno
- **Modo Estudio**: ideas clave y tarjetas de pregunta/respuesta por desafío.
- **Modo Entrenamiento**: práctica libre de 5 a 20 preguntas; las que más fallas salen más seguido.
- **Modo Juego**: 20 niveles (5 de U1, 9 de U2, 6 de U3). Se supera con 70%. Escudos: blanco → amarillo (5 niveles) → naranja (10) → verde (14) → azul (17) → marrón (20) → **negro** con la Prueba del Maestro (80%) y el título *Guerrero del Pensamiento*. Hay XP, rachas, sonidos, efectos, ceremonia de escudo y un avatar personalizable (accesorios y espada se desbloquean).
- **Taller con nota**: solo en clase, con un código que dicta el profesor. Se rinde una vez. Lo que se practica en casa nunca cambia la nota.

## Los dos talleres de computación (40 min cada uno, nota dentro de la bitácora)
| Taller | Cuándo | Qué evalúa | Código |
|---|---|---|---|
| 1 · Boecio y la persona | U1 clase 5, semana del 5 abr | Definición de Boecio (sustancia individual de naturaleza racional), casos de persona, grados de vida, tipos de preguntas | `CONFIG.CODIGOS_TALLER.n1` |
| 2 · Cuerpo, mapa, sentidos y afectos | U2 clase 5, semana del 14 jun | Hilemorfismo, 3 facultades, sentidos externos e internos, apetito concupiscible | `CONFIG.CODIGOS_TALLER.n2` |

Cómo se usa en clase: 1) el profesor dicta el código; 2) el alumno entra, abre «Taller con nota» y rinde los 4 desafíos (cada desafío permite un segundo intento que vale la mitad; las pistas restan 0,25; hay 1 o 2 respuestas escritas por taller); 3) al terminar entrega su reporte (descargado, o enviado con Google cuando esté activo); 4) el profesor carga los reportes en `profesor.html`, corrige lo escrito (0 a 2 puntos) y obtiene la nota (escala 1 a 7, 60% de exigencia ajustable) y un CSV.

## Cursos y varios profesores
- En `profesor.html` > **Mis cursos**, cada profesor guarda su nombre y correo, crea un curso con su lista (una línea por alumno: nombre y correo) y obtiene un **enlace** (`?curso=…`) con el nombre del curso y su correo. Lo entrega a sus alumnos (Classroom, pizarra).
- El alumno abre el enlace, elige o pega el código al crear su perfil y queda en ese curso. Al enviar su reporte, este se comparte con el profesor de ese curso. Sin código puede escribir el curso a mano.
- El panel asigna cada reporte a su curso **por correo** (usando la lista) y avisa si alguien no está en la lista o aún no entregó. Hay filtro por curso y por profesor basta con usar su propio panel.
- Las listas de alumnos **no viajan en el enlace ni están en el repositorio**: viven en el navegador de cada profesor (con botón de respaldo).
- Sirve igual para 7°: la lógica de cursos está en `js/common.js` (`CURSOS`) y `js/profesor.js`.

## Qué guarda y dónde (privacidad)
- El código y el repositorio **no contienen nombres ni datos de alumnos**. Solo preguntas y lógica.
- El progreso se guarda en el navegador del computador (localStorage). Con Google, además en una carpeta oculta del propio Drive del alumno.
- El profesor recibe un archivo de reporte (nombre, curso, avance, talleres). Ese archivo **no debe subirse al repositorio**: `.gitignore` ya excluye `guerreros-reporte-*.json`.
- Nada se envía a internet salvo, cuando esté activo, Google Drive.

## Activar la cuenta Google del colegio (pendiente: necesita tu aprobación)
El código ya está en `js/google.js`, pero **no está probado en línea** y queda desactivado mientras `GOOGLE_CLIENT_ID` esté vacío. Para activarlo:
1. Publicar la carpeta (por ejemplo en GitHub Pages) y decidir si el repositorio puede ser público (no contiene datos de alumnos, pero sí las preguntas y los códigos de taller; conviene cambiar los códigos antes y no publicarlos hasta el día).
2. En Google Cloud (proyecto interno del colegio, como PlanifiK2): crear un cliente OAuth web, autorizar el origen de la página, habilitar Drive API y declarar los permisos `drive.appdata` y `drive.file` (alumnos) y `drive.readonly` (profesor).
3. Completar en `js/config.js` el ID de cliente (es público) y `CORREO_PROFESOR`.
4. Los alumnos usan cuentas de otros dominios (alumno.csb.cl, manquehue.org, colegiosananselmo.org): se necesita un cliente OAuth externo para ellos, ver ACTIVAR_GOOGLE.md.
Con eso: los alumnos entran con su cuenta del colegio, el progreso se guarda en su Drive, «Enviar a mi profesor» comparte su reporte solo contigo y el panel carga todos con «Cargar desde Google Drive».

## Qué revisar antes de usarlo con alumnos
- Contenido de U2 (irascible, inteligencia, voluntad, libertad, orden) y U3 (6 niveles): redactado desde las fichas de planificación y el texto «Mirada Aristotélica Tomista»; conviene que lo leas.
- El Taller 2 cubre solo lo visto hasta la clase 5 de U2 (cuerpo y alma, mapa, sentidos, concupiscible).
- `CONFIG.DESBLOQUEO` permite cerrar U2 o U3 mientras no se vean en clase.
