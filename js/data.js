/* Contenido de "8° Guerreros del Pensamiento".
   Solo preguntas y pautas: NO hay nombres ni datos de alumnos aquí.
   Tipos de ítem:
     opt  -> alternativas; ok = índice de la correcta; vale 1 punto
     open -> respuesta escrita; la corrige el profesor de 0 a 2 con los criterios */
window.NIVELES = [
{
  id: 'n1',
  titulo: 'Nivel 1 · Boecio y la persona',
  taller: 'Taller 1 · Unidad 1 · Clase 5',
  katas: [
    {
      id: 'boecio',
      titulo: 'Desafío 1 · La definición de Boecio',
      intro: '<p><strong>Persona es una sustancia individual de naturaleza racional</strong> (Boecio).</p><p>Léela despacio, palabra por palabra, y luego responde.</p>',
      items: [
        { t: 'opt', q: '«Sustancia» significa que la persona…',
          opts: ['existe en sí misma, no como una cualidad de otra cosa', 'es una cosa hecha solo de materia', 'es un papel que alguien representa en una obra', 'es una idea general'],
          ok: 0, pista: 'El color o el tamaño existen «en» otra cosa. ¿Y tú?',
          why: 'Sustancia es lo que existe por sí mismo. Un color no existe solo: siempre está en algo. Una persona sí existe en sí misma.' },
        { t: 'opt', q: '«Individual» significa que la persona es…',
          opts: ['este ser concreto, único e irrepetible', 'un ejemplar igual a todos los de su especie', 'una idea sobre los seres humanos', 'alguien que vive solo'],
          ok: 0, pista: 'No hablamos de «el ser humano» en general, sino de…',
          why: 'Individual quiere decir este ser concreto y único. Por eso la humanidad, como idea general, no es una persona.' },
        { t: 'opt', q: '«De naturaleza racional» significa que…',
          opts: ['es de un tipo de ser que tiene razón y libertad', 'solo es persona quien razona bien en este momento', 'es persona quien sabe leer', 'tiene un cerebro grande'],
          ok: 0, pista: 'Naturaleza es lo que uno ES, no lo que está haciendo ahora.',
          why: 'Naturaleza racional es lo que uno es, no lo que hace en este momento. Quien duerme o es bebé sigue siendo de naturaleza racional.' },
        { t: 'opt', q: '¿Cuál es la definición de persona de Boecio?',
          opts: ['Sustancia individual de naturaleza racional', 'Quien tiene derechos', 'Ser vivo que habla', 'Pienso, luego existo'],
          ok: 0, pista: 'Tiene tres ideas: sustancia, individual, racional.',
          why: 'Esa es la definición de Boecio. Las otras son otras ideas, no la suya.' },
        { t: 'open', q: 'Explica con tus palabras la definición de Boecio, como si se la contaras a un compañero de 7°.',
          criterios: ['Explica «sustancia» (existe en sí misma)', 'Explica «individual» (este ser concreto)', 'Explica «naturaleza racional» (tiene razón y libertad por lo que es)'] }
      ]
    },
    {
      id: 'casos',
      titulo: 'Desafío 2 · ¿Persona o no?',
      intro: '<p>Aplica la definición de Boecio a cada caso: <em>¿es una sustancia individual de naturaleza racional?</em></p>',
      items: [
        { t: 'opt', q: 'Una bebé recién nacida que todavía no habla.', opts: ['Es persona', 'No es persona'], ok: 0,
          pista: '¿Importa que aún no ejerza su razón, o que su naturaleza sea racional?',
          why: 'Es persona: su naturaleza es racional aunque todavía no ejerza la razón.' },
        { t: 'opt', q: 'Un chimpancé muy inteligente que usa herramientas.', opts: ['Es persona', 'No es persona'], ok: 1,
          pista: 'Es individual, pero ¿cuál es su naturaleza?',
          why: 'No es persona: es una sustancia individual, pero su naturaleza no es racional (no conoce el fin que busca ni puede elegirlo).' },
        { t: 'opt', q: 'Una persona que está dormida o en coma.', opts: ['Es persona', 'No es persona'], ok: 0,
          pista: 'La naturaleza, ¿se pierde cuando uno duerme?',
          why: 'Es persona: la naturaleza racional permanece aunque la facultad no esté en acto, igual que sigues teniendo ojos cuando los cierras.' },
        { t: 'opt', q: 'Un robot con IA que conversa muy bien.', opts: ['Es persona', 'No es persona'], ok: 1,
          pista: '¿Es un ser que existe por sí mismo o algo fabricado?',
          why: 'Según la definición no lo es: es un objeto fabricado que imita resultados de la razón, no un ser con naturaleza racional propia. Es un buen tema de discusión.' },
        { t: 'opt', q: '«La humanidad», todos los seres humanos juntos.', opts: ['Es persona', 'No es persona'], ok: 1,
          pista: 'Mira la palabra «individual».',
          why: 'No es persona: no es un individuo concreto sino una idea o conjunto. Cada ser humano sí es persona.' },
        { t: 'opt', q: 'Un anciano con demencia avanzada que ya no reconoce a nadie.', opts: ['Es persona', 'No es persona'], ok: 0,
          pista: 'Recuerda: la naturaleza es lo que uno es, no lo que logra hacer.',
          why: 'Es persona: aunque su razón esté dañada, sigue siendo un individuo de naturaleza racional.' },
        { t: 'opt', q: 'Una empresa («persona jurídica»).', opts: ['Es persona', 'No es persona'], ok: 1,
          pista: '¿Es una sustancia individual o un grupo organizado?',
          why: 'No es persona en el sentido de Boecio: es un grupo organizado. El derecho la llama «persona» por analogía.' },
        { t: 'open', q: 'Elige UNO de estos casos: la bebé, la persona en coma o el robot con IA. Explica si es persona usando las tres partes de la definición (sustancia, individual, naturaleza racional).',
          criterios: ['Toma una postura clara (es o no es persona)', 'Usa al menos dos partes de la definición', 'Su razón es coherente con la postura'] }
      ]
    },
    {
      id: 'grados',
      titulo: 'Desafío 3 · Los grados de vida',
      intro: '<p><strong>Existir</strong> no es lo mismo que <strong>vivir</strong>: vive lo que se mueve a sí mismo.</p><ul><li><strong>Vegetal:</strong> crecer, nutrirse, reproducirse.</li><li><strong>Animal:</strong> lo anterior, más sentir y moverse.</li><li><strong>Persona:</strong> todo lo anterior, más entender, conocer el fin y elegir.</li></ul><p>Cada grado incluye al anterior. Elige <em>el grado más alto</em> que necesita la acción.</p>',
      items: [
        { t: 'opt', q: 'Un árbol que crece hacia la luz.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 0, pista: '¿Siente o decide?', why: 'Crecer y nutrirse es vida vegetal.' },
        { t: 'opt', q: 'Un perro que huye de un ruido fuerte.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 1, pista: 'Siente, pero no se pregunta nada.', why: 'Sentir y moverse es vida animal (sensitiva).' },
        { t: 'opt', q: 'Una niña que se pregunta para qué vive.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 2, pista: 'Preguntarse por el fin…', why: 'Preguntarse por el sentido de la propia vida es propio de la vida intelectiva.' },
        { t: 'opt', q: 'Un león que caza siguiendo su instinto.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 1, pista: 'Obra según su especie.', why: 'Obra según su especie y su instinto: vida animal.' },
        { t: 'opt', q: 'Alguien que decide ayunar aunque tenga hambre, por un bien mayor.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 2, pista: '¿Qué hace el animal con su hambre?', why: 'Conoce un fin y elige dirigirse a él: es propio de la persona.' },
        { t: 'opt', q: 'Un loro que repite palabras sin entenderlas.', opts: ['Vegetal', 'Animal', 'Persona'], ok: 1, pista: '¿Entiende lo que dice?', why: 'Imita sonidos con sus sentidos, pero no entiende: vida animal.' },
        { t: 'opt', q: 'Alguien que contempla un atardecer y dice «qué belleza».', opts: ['Vegetal', 'Animal', 'Persona'], ok: 2, pista: 'Solo un ser racional contempla.', why: 'Contemplar la belleza es propio del ser racional.' },
        { t: 'opt', q: 'Una piedra existe, pero no vive porque…',
          opts: ['no se mueve a sí misma', 'es muy dura', 'es pequeña', 'no tiene nombre'], ok: 0, pista: 'Vivir es moverse a sí mismo.', why: 'Los seres vivos se llevan a sí mismos de la potencia al acto; la piedra no.' },
        { t: 'opt', q: 'El fin (el «para qué») de una semilla de manzano es…',
          opts: ['llegar a ser un manzano maduro y dar frutos', 'ser regada', 'ser comida', 'no tiene fin'], ok: 0, pista: 'Fin = hacia dónde tiende por su naturaleza.', why: 'El fin de un ser vivo es el desarrollo pleno de su naturaleza.' }
      ]
    },
    {
      id: 'preguntas',
      titulo: 'Desafío 4 · El arte de preguntar',
      intro: '<ul><li><strong>Superficial:</strong> se responde con un dato.</li><li><strong>Semiprofunda:</strong> se responde explicando o comparando.</li><li><strong>Profunda:</strong> abre un problema; hay varias respuestas razonables y obliga a pensar de nuevo.</li></ul>',
      items: [
        { t: 'opt', q: '«¿Cuántos huesos tiene el cuerpo humano?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 0, pista: '¿Basta un dato?', why: 'Se responde con un número: superficial.' },
        { t: 'opt', q: '«¿De qué color es el pelo de un gorila?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 0, pista: '¿Basta un dato?', why: 'Se responde con un dato: superficial.' },
        { t: 'opt', q: '«¿En qué se parecen y en qué se diferencian un chimpancé y un ser humano?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 1, pista: 'Hay que comparar y explicar.', why: 'Pide comparar y explicar, pero tiene respuesta: semiprofunda.' },
        { t: 'opt', q: '«¿Para qué existe el ser humano?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 2, pista: '¿Tiene una única respuesta?', why: 'Abre un problema sin respuesta única: profunda.' },
        { t: 'opt', q: '«¿Sigue siendo la misma persona alguien que olvidó toda su vida?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 2, pista: 'Te hace dudar de lo que creías.', why: 'Obliga a pensar qué es ser persona: profunda.' },
        { t: 'opt', q: '«¿Cómo reacciona un animal frente al peligro?»', opts: ['Superficial', 'Semiprofunda', 'Profunda'], ok: 1, pista: 'Hay que describir y explicar.', why: 'Pide explicar una conducta, no abre un gran problema: semiprofunda.' },
        { t: 'open', q: 'Esta pregunta es superficial: «¿Cuántos años vive un ser humano?». Reescríbela como una pregunta PROFUNDA sobre el ser humano y explica por qué ahora es profunda.',
          criterios: ['La pregunta nueva ya no se responde con un dato', 'Trata del ser, la vida o el fin del ser humano', 'Explica por qué abre un problema (varias respuestas posibles)'] }
      ]
    }
  ]
},
{
  id: 'n2',
  titulo: 'Nivel 2 · El mapa del ser humano',
  taller: 'Taller 2 · Unidad 2 · Clase 5',
  katas: [
    {
      id: 'cuerpoalma',
      titulo: 'Desafío 1 · Cuerpo y alma',
      intro: '<p>Para Aristóteles todo ser material tiene <strong>materia</strong> (de qué está hecho) y <strong>forma</strong> (lo que lo hace ser lo que es). En los seres vivos, el <strong>alma</strong> es la forma del cuerpo: el principio de vida.</p>',
      items: [
        { t: 'opt', q: 'En una estatua de bronce, el bronce es…', opts: ['la materia', 'la forma'], ok: 0, pista: '¿De qué está hecha?', why: 'El bronce es de qué está hecha: la materia.' },
        { t: 'opt', q: 'En esa misma estatua, la figura que tiene (un caballo, por ejemplo) es…', opts: ['la materia', 'la forma'], ok: 1, pista: 'Lo que la hace ser un caballo y no un bloque.', why: 'La figura es lo que la hace ser lo que es: la forma.' },
        { t: 'opt', q: 'En el ser humano, el alma es…',
          opts: ['la forma del cuerpo: lo que hace que este cuerpo esté vivo y sea humano', 'un fantasma que vive dentro del cuerpo', 'el cerebro', 'algo que aparece solo después de morir'],
          ok: 0, pista: 'Alma = principio de vida.', why: 'Para Aristóteles el alma es la forma del cuerpo viviente (De anima II, 1).' },
        { t: 'opt', q: 'Un cadáver ya no es un ser humano vivo porque…',
          opts: ['perdió el principio de vida que lo hacía vivo', 'le falta ropa', 'ya no pesa lo mismo', 'no ocurrió nada importante'],
          ok: 0, pista: '¿Qué le «falta» a la materia?', why: 'La materia sigue ahí, pero ya no tiene la forma que la hacía vivir: el alma.' },
        { t: 'opt', q: 'Antes de una prueba te duele el estómago por los nervios. Esto muestra que…',
          opts: ['cuerpo y alma forman una unidad: lo que pasa en uno afecta al otro', 'el alma y el cuerpo son enemigos', 'el dolor es imaginario', 'el estómago piensa'],
          ok: 0, pista: 'Una emoción (sensitiva) cambia tu cuerpo.', why: 'Es la unidad sustancial: no somos dos cosas pegadas, sino un solo viviente.' },
        { t: 'opt', q: '«¿Soy mi cuerpo o tengo un cuerpo?» Según Aristóteles…',
          opts: ['soy un solo ser: cuerpo y alma unidos', 'soy solo alma; el cuerpo es una cárcel', 'soy solo materia', 'el cuerpo es un disfraz'],
          ok: 0, pista: 'Piensa en materia + forma.', why: 'Somos un solo viviente. No «tenemos» un cuerpo como quien tiene un abrigo.' },
        { t: 'open', q: '«¿Soy mi cuerpo o tengo un cuerpo?» Responde con una idea de Aristóteles (materia, forma o alma) y un ejemplo de tu propia vida.',
          criterios: ['Usa bien una idea (materia, forma, alma, unidad)', 'Su ejemplo muestra cuerpo y alma actuando juntos', 'Responde la pregunta con una postura clara'] }
      ]
    },
    {
      id: 'mapa',
      titulo: 'Desafío 2 · El mapa de las 3 facultades',
      intro: '<p>Una <strong>facultad</strong> es el poder de realizar una acción. El mapa tiene tres:</p><ul><li><strong>Vegetativa:</strong> nutrirse, crecer, reproducirse.</li><li><strong>Sensitiva:</strong> sentidos externos e internos, afectos (apetitos) y movimiento.</li><li><strong>Intelectiva:</strong> inteligencia (conocer lo universal) y voluntad.</li></ul>',
      items: [
        { t: 'opt', q: 'Que tu corazón lata y que digieras el almuerzo.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 0, pista: 'Funciones básicas de la vida.', why: 'Son funciones básicas del cuerpo vivo: vegetativas.' },
        { t: 'opt', q: 'Crecer y que cambie tu estatura.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 0, pista: 'También lo hace una planta.', why: 'Crecer es vegetativo.' },
        { t: 'opt', q: 'Ver el color rojo de un semáforo.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 1, pista: 'Es un sentido externo.', why: 'La vista es un sentido externo: sensitiva.' },
        { t: 'opt', q: 'Imaginar un dragón que nunca has visto.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 1, pista: 'Trabaja con imágenes.', why: 'La imaginación es un sentido interno: sensitiva.' },
        { t: 'opt', q: 'Sentir miedo ante un perro grande.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 1, pista: 'Un afecto, con reacción del cuerpo.', why: 'Los afectos son apetitos sensibles: sensitiva.' },
        { t: 'opt', q: 'Recordar la imagen de tu último cumpleaños.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 1, pista: 'Es memoria de lo sensible.', why: 'La memoria es un sentido interno: sensitiva.' },
        { t: 'opt', q: 'Entender qué es la justicia.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 2, pista: 'No se puede ver ni tocar.', why: 'Captar lo universal e inmaterial es propio de la inteligencia.' },
        { t: 'opt', q: 'Definir con palabras qué es «perro», sin pensar en un perro en particular.', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 2, pista: 'La imagen de un perro sirve solo para uno.', why: 'El concepto universal lo forma la inteligencia; la imagen es siempre particular.' },
        { t: 'opt', q: '¿Qué facultad tienes tú pero no tiene un león?', opts: ['Vegetativa', 'Sensitiva', 'Intelectiva'], ok: 2, pista: 'Lo que tienes de más.', why: 'El león tiene vegetativa y sensitiva; la intelectiva es propia de la persona.' }
      ]
    },
    {
      id: 'sentidos',
      titulo: 'Desafío 3 · Sentidos externos e internos',
      intro: '<p><strong>Externos (5):</strong> vista, oído, olfato, gusto, tacto.<br><strong>Internos (4):</strong> <em>sensorio común</em> (unifica las sensaciones), <em>imaginación</em> (conserva y crea imágenes), <em>cogitativa</em> (capta lo útil o dañino sin pensarlo) y <em>memoria</em> (lo pasado).</p>',
      items: [
        { t: 'opt', q: 'Sientes el calor de una taza en las manos.', opts: ['Vista', 'Oído', 'Gusto', 'Tacto'], ok: 3, pista: 'El más básico y fundamental.', why: 'El calor lo capta el tacto.' },
        { t: 'opt', q: 'Notas en la sala el olor a pan tostado.', opts: ['Vista', 'Olfato', 'Gusto', 'Tacto'], ok: 1, pista: 'Capta a distancia, por el aire.', why: 'Es el olfato.' },
        { t: 'opt', q: 'Ves, hueles y escuchas una fogata, pero la percibes como una sola experiencia.', opts: ['Sensorio común', 'Imaginación', 'Memoria', 'Cogitativa'], ok: 0, pista: 'Reúne lo que cada sentido capta por separado.', why: 'El sensorio común unifica las sensaciones externas en una sola percepción.' },
        { t: 'opt', q: 'Piensas en una playa que nunca has visitado y la «ves» en tu mente.', opts: ['Sensorio común', 'Imaginación', 'Memoria', 'Cogitativa'], ok: 1, pista: 'Crea imágenes, aunque no esté el objeto.', why: 'La imaginación conserva y también crea imágenes.' },
        { t: 'opt', q: 'Recuerdas lo que almorzaste ayer.', opts: ['Sensorio común', 'Imaginación', 'Memoria', 'Cogitativa'], ok: 2, pista: 'Lo sensible, como pasado.', why: 'La memoria conserva y evoca lo pasado.' },
        { t: 'opt', q: 'Sin pensarlo, juzgas que el perro que se acerca gruñendo es peligroso.', opts: ['Sensorio común', 'Imaginación', 'Memoria', 'Cogitativa'], ok: 3, pista: 'Ningún sentido externo «ve» el peligro.', why: 'La cogitativa capta lo útil o dañino (como la estimativa en el animal), pero en el humano es como una razón particular.' },
        { t: 'opt', q: 'Clive Wearing no retenía lo ocurrido hacía segundos, aunque seguía viendo y oyendo bien. ¿Qué sentido interno le fallaba?', opts: ['Sensorio común', 'Imaginación', 'Memoria', 'Cogitativa'], ok: 2, pista: 'Veía y oía: fallaba «lo pasado».', why: 'Sus sentidos externos funcionaban; lo que fallaba era la memoria.' },
        { t: 'opt', q: '¿Cuántos sentidos externos e internos distingue esta tradición?', opts: ['5 externos y 4 internos', '4 externos y 5 internos', '3 externos y 3 internos', '7 externos y 2 internos'], ok: 0, pista: 'Cuenta los del recuadro.', why: 'Cinco externos y cuatro internos.' }
      ]
    },
    {
      id: 'concupiscible',
      titulo: 'Desafío 4 · El apetito concupiscible',
      intro: '<p>El apetito <strong>concupiscible</strong> inclina hacia lo que conviene y agrada, y hace huir de lo dañino. Sus emociones van en tres pares: <strong>amor–odio</strong>, <strong>deseo–aversión</strong> y <strong>alegría–tristeza</strong>.</p>',
      items: [
        { t: 'opt', q: 'Pasas frente a una panadería y quieres comprar pan.', opts: ['Amor', 'Deseo', 'Aversión', 'Alegría', 'Tristeza'], ok: 1, pista: 'Tendencia hacia un bien que aún no tienes.', why: 'El deseo inclina a conseguir el bien que se ama y aún no se posee.' },
        { t: 'opt', q: 'Ves comida echada a perder y quieres alejarte.', opts: ['Amor', 'Deseo', 'Aversión', 'Alegría', 'Tristeza'], ok: 2, pista: 'Rechazo ante algo dañino.', why: 'La aversión (rechazo) hace huir de lo nocivo.' },
        { t: 'opt', q: 'Estás con tu familia en un cumpleaños y sientes que todo está bien.', opts: ['Amor', 'Deseo', 'Aversión', 'Alegría', 'Tristeza'], ok: 3, pista: 'Posees un bien y descansas en él.', why: 'La alegría es el gozo de poseer un bien.' },
        { t: 'opt', q: 'Tu mascota se enferma y te duele verla así.', opts: ['Amor', 'Deseo', 'Aversión', 'Alegría', 'Tristeza'], ok: 4, pista: 'Presencia de un mal.', why: 'La tristeza es la emoción ante un mal presente.' },
        { t: 'opt', q: 'Te complace estar con tu mejor amigo; te agrada su compañía.', opts: ['Amor', 'Deseo', 'Aversión', 'Alegría', 'Tristeza'], ok: 0, pista: 'Complacencia en el bien conocido.', why: 'El amor es la complacencia en un bien.' },
        { t: 'opt', q: 'El apetito concupiscible se inclina hacia…',
          opts: ['lo que conviene y agrada, y huye de lo dañino', 'solo lo que decide la razón', 'lo que no existe', 'nada: es una función del estómago'], ok: 0, pista: 'Piensa en deseo y aversión.', why: 'Su objeto es el bien deleitable; huye de lo nocivo.' },
        { t: 'opt', q: '¿Puede gustarte algo que te hace mal?',
          opts: ['Sí: el apetito siente lo que agrada aunque no convenga', 'No: nunca', 'Solo a los animales', 'Solo si estás enfermo'], ok: 0, pista: 'Sentir algo, ¿garantiza que sea bueno?', why: 'Los afectos se inclinan a lo que agrada. Por eso la razón debe orientarlos.' },
        { t: 'open', q: 'Explica con el mapa: ¿por qué decimos que sentir deseo o aversión pertenece a la facultad sensitiva y no a la intelectiva? Da un ejemplo de tu día.',
          criterios: ['Ubica el deseo/aversión en la facultad sensitiva (apetito concupiscible)', 'Da una razón (depende del conocimiento sensible, tiene reacción del cuerpo, lo comparten los animales)', 'Su ejemplo es claro'] }
      ]
    }
  ]
}
];
