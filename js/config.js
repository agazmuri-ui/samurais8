/* Configuración del dojo. Aquí NO van nombres ni datos de alumnos.
   - GOOGLE_CLIENT_ID: ID de cliente OAuth de los alumnos (público, no es un secreto). Vacío = entrar con Google queda desactivado
     y el dojo funciona solo en este computador. GOOGLE_CLIENT_ID_PROFESOR: cliente interno del colegio, solo para el panel del profesor. Ver LEEME.md, sección "Activar la cuenta Google del colegio".
   - CORREO_PROFESOR: correo con el que cada alumno comparte su reporte (lo completa el profesor al activar Google).
   - CODIGOS_TALLER: clave que el profesor dicta en clase para abrir cada taller con nota. Cámbialas cuando quieras. */
window.CONFIG = {
  GOOGLE_CLIENT_ID: '1074903520718-hmub1010oi1fm7mu4p1p3jngulonkjql.apps.googleusercontent.com',
  GOOGLE_CLIENT_ID_PROFESOR: '579425298539-ual69ibljkvschamrqspd4o5gevsdh1e.apps.googleusercontent.com',
  DOMINIOS_ALUMNOS: ['alumno.csb.cl', 'manquehue.org', 'colegiosananselmo.org'],
  DOMINIO_PROFESOR: 'colegiosanbenito.org',
  CORREO_PROFESOR: 'agazmuri@colegiosanbenito.org',
  CODIGOS_TALLER: { n1: 'BOECIO27', n2: 'MAPA27' },
  /* El profesor puede cerrar unidades que aún no se ven en clase (false = bloqueada). */
  DESBLOQUEO: { u1: true, u2: true, u3: true },
  EXIGENCIA: 60
};
