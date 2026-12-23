/* Desafíos nuevos para el Juego (U1 ser, U2 avanzada, U3) y mapa de unidades.
   Reutiliza los katas de los talleres definidos en data.js. Sin datos de alumnos. */
(function () {
  function O(q, opts, ok, pista, why) { return { t: 'opt', q: q, opts: opts, ok: ok, pista: pista, why: why }; }
  var VF = ['Verdadero', 'Falso'];
  var K = {};
  NIVELES.forEach(function (n) { n.katas.forEach(function (k) { K[k.id] = k; }); });

  function add(id, titulo, intro, items) { K[id] = { id: id, titulo: titulo, intro: intro, items: items }; }

  /* ---------------- U1 ---------------- */
  add('ser', 'Existir, vivir, naturaleza y fin',
    '<p><strong>Existir</strong> es ser algo real. <strong>Vivir</strong> es moverse a sí mismo. La <strong>naturaleza</strong> es lo que algo es y le da su modo de obrar. El <strong>fin</strong> es hacia dónde tiende por naturaleza (Aristóteles).</p>',
    [
      O('Un martillo existe pero no vive. ¿Por qué?', ['No se mueve a sí mismo', 'Es de metal', 'No tiene dueño', 'Es muy pequeño'], 0, 'Vivir es moverse a sí mismo.', 'Los seres vivos se mueven a sí mismos; el martillo solo se mueve si alguien lo mueve.'),
      O('¿Cuál es la naturaleza de un perro?', ['Lo que es: un animal, con su modo propio de obrar', 'El nombre que le puso su dueño', 'Su collar', 'Su color'], 0, 'Naturaleza = lo que algo es.', 'La naturaleza es lo que algo es y que explica cómo obra.'),
      O('El fin de un ojo sano es…', ['Ver', 'Ser bonito', 'Llorar', 'No tiene fin'], 0, 'Para qué sirve por naturaleza.', 'El fin es aquello a lo que tiende por su naturaleza: ver.'),
      O('Decir que todo ser vivo está orientado a un fin significa que…', ['tiende por naturaleza a su pleno desarrollo', 'siempre logra lo que quiere', 'elige su destino al azar', 'solo los humanos tienen fin'], 0, 'Piensa en la semilla y el manzano.', 'Cada ser vivo tiende a desarrollar plenamente lo que es.'),
      O('«Existir» y «vivir» son lo mismo.', VF, 1, 'Una piedra, ¿vive?', 'Falso: la piedra existe pero no vive.')
    ]);

  /* ---------------- U2 (avanzado) ---------------- */
  add('irascible', 'El apetito irascible',
    '<p>El apetito <strong>irascible</strong> reacciona ante el <strong>bien arduo</strong> (difícil de conseguir) y el mal difícil de evitar. Sus emociones: <strong>esperanza–desesperanza</strong>, <strong>audacia–temor</strong> e <strong>ira</strong>.</p>',
    [
      O('Ante un examen difícil piensas: «si estudio, puedo lograrlo».', ['Esperanza', 'Desesperanza', 'Audacia', 'Ira'], 0, 'Bien difícil pero posible.', 'La esperanza mira un bien difícil y alcanzable.'),
      O('Crees que lograr algo es imposible y te rindes.', ['Esperanza', 'Desesperanza', 'Temor', 'Ira'], 1, 'Bien difícil e inalcanzable.', 'La desesperanza juzga el bien como imposible.'),
      O('Ves un peligro que juzgas vencible y te lanzas a enfrentarlo.', ['Audacia', 'Temor', 'Desesperanza', 'Alegría'], 0, 'Mal futuro que se puede vencer.', 'La audacia ataca el mal que se juzga vencible.'),
      O('Ves un peligro que juzgas insuperable y quieres huir.', ['Audacia', 'Temor', 'Esperanza', 'Amor'], 1, 'Mal futuro que no se puede vencer.', 'El temor aparece ante un mal que parece insuperable.'),
      O('Alguien te quita algo tuyo y quieres remover ese mal o vengarte.', ['Ira', 'Temor', 'Esperanza', 'Tristeza'], 0, 'Mal presente que se quiere remover.', 'La ira reacciona ante un mal presente y busca removerlo.'),
      O('El objeto propio del irascible es…', ['el bien difícil de conseguir (bien arduo)', 'el bien placentero y fácil', 'lo universal', 'lo pasado'], 0, 'Se llama «arduo».', 'El irascible mira lo difícil: el bien arduo y el mal difícil de evitar.'),
      O('¿Se puede tener miedo y ser valiente al mismo tiempo?', ['Sí: el miedo es un afecto; la valentía es ordenarlo bien y actuar', 'No: el valiente no siente nada', 'Solo si no hay peligro', 'El miedo es un vicio'], 0, 'Afecto ≠ virtud.', 'El miedo es una emoción; la valentía es la virtud de obrar bien a pesar de él.')
    ]);

  add('inteligencia', 'La inteligencia y la verdad',
    '<p>La <strong>inteligencia</strong> capta lo universal, el ser y la esencia de las cosas. Tiene dos operaciones: <strong>aprehensión</strong> (capta un concepto) y <strong>juicio</strong> (afirma o niega). Un juicio es <strong>verdadero</strong> cuando coincide con la realidad.</p>',
    [
      O('Formarte la idea de «justicia», sin afirmar nada todavía.', ['Aprehensión', 'Juicio', 'Sensación'], 0, 'Solo captar el concepto.', 'Captar un concepto es aprehensión.'),
      O('Afirmar: «El agua hierve a 100 grados».', ['Aprehensión', 'Juicio', 'Sensación'], 1, 'Se afirma algo de algo.', 'Afirmar o negar es juzgar.'),
      O('Un juicio es verdadero cuando…', ['lo que decimos coincide con lo que es', 'mucha gente lo cree', 'lo creo con muchas ganas', 'me conviene'], 0, 'Verdad = coincidir con la realidad.', 'La verdad es la adecuación entre lo que se dice y lo que es.'),
      O('En la escena del agua, Helen Keller entiende que…', ['las cosas tienen nombre: las palabras significan cosas', 'el agua está fría', 'tiene sed', 'las manos sirven para tocar'], 0, 'Pasa de signos sueltos a significados.', 'Descubre que el signo remite a la cosa: ahí nace el concepto.'),
      O('Ver que está lloviendo.', ['Sentir', 'Opinar', 'Saber'], 0, 'Lo capta un sentido externo.', 'Es una sensación (sentir).'),
      O('Pensar que «quizá mañana llueva».', ['Sentir', 'Opinar', 'Saber'], 1, 'Sin certeza.', 'Es una opinión: probable pero no segura.'),
      O('Comprender que los ángulos de un triángulo suman 180°.', ['Sentir', 'Opinar', 'Saber'], 2, 'Se sabe por razones necesarias.', 'Es saber: la inteligencia capta algo necesario.'),
      O('Creer algo con muchas ganas lo hace verdadero.', VF, 1, 'La verdad no depende de mis ganas.', 'Falso: la verdad depende de lo que las cosas son.')
    ]);

  add('voluntad', 'La voluntad: el bien, los fines y los medios',
    '<p>La <strong>voluntad</strong> es el apetito espiritual: se inclina al bien que la inteligencia presenta. Quiere necesariamente la <strong>felicidad</strong> (fin último). Respecto del fin: <em>amor, intención y gozo</em>. Respecto de los medios: <em>elección, consentimiento y uso</em>.</p>',
    [
      O('La voluntad es…', ['la inclinación al bien que la inteligencia conoce', 'una fuerza ciega', 'lo mismo que una emoción', 'la capacidad de ver'], 0, 'Es un apetito.', 'La voluntad es el apetito del bien conocido por la inteligencia.'),
      O('Quieres ser médico. Estudiar biología es un…', ['medio', 'fin último', 'capricho', 'gozo'], 0, 'Sirve para llegar a otra cosa.', 'Es un medio hacia el fin de ser médico.'),
      O('Querer ser feliz es…', ['el fin último que todos quieren', 'un medio', 'un capricho', 'un hábito malo'], 0, 'Todos lo quieren.', 'La voluntad se dirige necesariamente a la felicidad.'),
      O('Decides estudiar hoy en vez de salir.', ['Amor del fin', 'Elección de medios', 'Gozo'], 1, 'Se escoge un camino.', 'Elegir entre medios es elección.'),
      O('Descansas con alegría al lograr el bien que amabas.', ['Amor del fin', 'Elección de medios', 'Gozo'], 2, 'Posees el bien.', 'Descansar en el bien logrado es gozo.'),
      O('Ayudar a un amigo solo porque es bueno hacerlo es un bien…', ['honesto', 'útil', 'deleitable', 'aparente'], 0, 'Bueno por sí mismo.', 'Los bienes honestos son buenos por sí mismos y causan el mayor gozo espiritual.'),
      O('La voluntad es fría y obedece sin amar.', VF, 1, 'Es un apetito: ama.', 'Falso: la voluntad es apetito; ama el bien y goza en él.')
    ]);

  add('libertad', 'La libertad: clásica y moderna',
    '<p>El <strong>libre albedrío</strong> es el poder de elegir entre medios. La libertad <strong>clásica</strong> es obrar bien, y crece con la virtud. La libertad <strong>moderna</strong> es autonomía: decidir uno mismo, sin trabas. Los actos que nos ocurren (crecer, tener hambre) son <em>actos del hombre</em>; los que elegimos son <em>actos humanos</em>.</p>',
    [
      O('Libre albedrío es…', ['el poder de elegir entre varios medios', 'hacer lo que sea', 'no tener normas', 'tener dinero'], 0, 'Elegir entre medios.', 'Es la capacidad de elegir.'),
      O('«Soy más libre cuando domino mis impulsos y hago el bien con facilidad».', ['Libertad clásica', 'Libertad moderna'], 0, 'Libertad = perfección.', 'La concepción clásica une libertad y virtud.'),
      O('«Soy libre cuando nadie me impide hacer lo que quiero».', ['Libertad clásica', 'Libertad moderna'], 1, 'Libertad = ausencia de trabas.', 'La concepción moderna ve la libertad como autonomía.'),
      O('«Lo que importa es que yo decida, sea lo que sea».', ['Libertad clásica', 'Libertad moderna'], 1, 'Importa la decisión, no el bien.', 'Es la libertad como autonomía.'),
      O('Un pianista que practicó años puede tocar lo que quiera. ¿Qué muestra?', ['que el hábito bueno aumenta la libertad', 'que la libertad es no practicar', 'que el talento basta', 'que ser libre es ser vago'], 0, 'Practicar lo hizo capaz.', 'La virtud (hábito bueno) nos hace más libres: «es propio del hábito ser utilizado cuando se quiere».'),
      O('Que te crezca el pelo es un…', ['acto del hombre', 'acto humano'], 0, 'Te ocurre, no lo eliges.', 'Es acto del hombre: sucede sin elección.'),
      O('Decidir decir la verdad aunque cueste es un…', ['acto del hombre', 'acto humano'], 1, 'Se elige con conocimiento.', 'Es acto humano: nace de la inteligencia y la voluntad.')
    ]);

  add('orden', 'Orden y jerarquía de las facultades',
    '<p>Por naturaleza, las facultades superiores <strong>rigen</strong> a las inferiores: la razón dirige los afectos. La <strong>madurez</strong> es el desarrollo armónico y jerarquizado de las facultades. En el tiempo, primero se desarrollan las inferiores.</p>',
    [
      O('Según el orden de la naturaleza, las facultades más perfectas…', ['rigen y dirigen a las inferiores', 'obedecen a las inferiores', 'no se relacionan', 'sobran'], 0, 'La razón guía a los afectos.', 'Las superiores rigen a las inferiores; es propio del desarrollo sano.'),
      O('La madurez humana consiste en…', ['un desarrollo armónico y jerarquizado de las facultades', 'no sentir emociones', 'tener muchos años', 'obedecer siempre'], 0, 'Armonía, no ausencia.', 'La persona madura tiene sus facultades bien ordenadas.'),
      O('Sebastián, enojado, rompe el celular de un compañero sin pensar. ¿Qué pasó?', ['El afecto dominó a la razón', 'La razón dirigió el afecto', 'No hubo ninguna facultad', 'Fue un acto vegetativo'], 0, 'Quién mandó, ¿la razón o la ira?', 'El afecto (ira) se impuso sobre la inteligencia y la voluntad.'),
      O('Alguien siente miedo, pero decide hablar en público igual. Esto muestra…', ['razón y voluntad rigiendo al afecto', 'que no sintió miedo', 'un afecto desordenado', 'poca madurez'], 0, 'Siente, pero decide.', 'Muestra el orden: el afecto está, pero lo rige la razón.'),
      O('Según el orden del tiempo, primero se desarrollan las facultades…', ['inferiores, y luego las superiores', 'superiores, y luego las inferiores', 'todas a la vez', 'ninguna'], 0, 'Piensa en Piaget y en un bebé.', 'Se pasa de lo imperfecto a lo perfecto.'),
      O('Dormir mal afecta tu capacidad de estudiar. Esto muestra…', ['la unidad cuerpo-alma: lo corporal afecta lo intelectual', 'que el alma no existe', 'que estudiar es vegetativo', 'que el sueño es voluntario'], 0, 'Todo está en unidad.', 'Cuerpo y alma forman una unidad sustancial.'),
      O('Mariana siente rabia, respira, entiende que no vale la pena y decide no responder.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 0, 'La razón rige.', 'Siente el afecto, pero la razón y la voluntad lo ordenan: verde.'),
      O('Tomás sabe que no debe, pero no puede dejar de mirar el celular toda la noche.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 1, 'Sabe, pero le cuesta.', 'Su razón conoce el bien, pero el apetito lo arrastra: amarillo.'),
      O('Diego miente y engaña a diario «porque todos lo hacen» y ya no lo ve mal.', ['Verde (ordenada)', 'Amarillo (en riesgo)', 'Rojo (desordenada)'], 2, 'Ya perdió el criterio.', 'El vicio desordenó incluso su juicio: rojo.')
    ]);

  /* ---------------- U3 ---------------- */
  add('felicidad', 'Felicidad y vida buena',
    '<p>Sentirse feliz no es lo mismo que <strong>vivir bien</strong>. La vida buena es la que desarrolla la naturaleza humana. En <em>The Truman Show</em>, Truman vive cómodo y engañado, y aun así su inteligencia lo hace buscar la verdad.</p>',
    [
      O('«Si alguien dice que es feliz, entonces es feliz.»', VF, 1, 'Piensa en Truman.', 'Falso: puede sentirse feliz y vivir engañado; no basta declararlo.'),
      O('Truman tiene casa, trabajo y amigos, pero todo es un montaje. ¿Qué le falta?', ['verdad y libertad para elegir su vida', 'más dinero', 'más televisión', 'un trabajo mejor'], 0, 'Lo que su naturaleza busca.', 'Le falta lo que su naturaleza exige: conocer la verdad y elegir.'),
      O('¿Qué facultad lo lleva a salir al final?', ['La inteligencia y la voluntad', 'Solo el miedo', 'La vegetativa', 'La suerte'], 0, 'Duda, busca y decide.', 'La inteligencia sospecha y la voluntad elige salir.'),
      O('Una vida buena es la que…', ['permite desarrollar plenamente nuestra naturaleza', 'siempre es cómoda', 'evita todo sufrimiento', 'tiene más placeres'], 0, 'Naturaleza y fin.', 'Es la vida que lleva a la persona a su plenitud.'),
      O('Sentirse bien y vivir bien son…', ['cosas distintas', 'siempre lo mismo', 'imposibles', 'iguales para todos'], 0, 'Un sentimiento no prueba nada.', 'Se puede sentir bienestar y vivir mal, o sufrir y vivir bien.'),
      O('Truman se queda en su mundo perfecto para siempre. ¿Qué habría perdido?', ['su libertad y la verdad sobre sí mismo', 'su casa', 'su trabajo', 'su vecindario'], 0, 'Lo que lo hace humano.', 'Habría renunciado a lo propio de su naturaleza.')
    ]);

  add('virtud', 'Virtud y vicio',
    '<p>La <strong>virtud</strong> es un hábito operativo bueno; el <strong>vicio</strong>, un hábito malo. Los hábitos se forman repitiendo actos (Aristóteles, Ética II, 1). Cadena de Edmundo: <em>deseo → acto → hábito → vicio</em>.</p>',
    [
      O('La virtud es…', ['un hábito operativo bueno', 'un don que se tiene o no', 'un sentimiento agradable', 'una obligación'], 0, 'Hábito + bueno.', 'Es un hábito que perfecciona la facultad para obrar bien.'),
      O('Según Aristóteles nos hacemos justos…', ['practicando actos justos', 'leyendo sobre justicia', 'naciendo así', 'por suerte'], 0, 'Se aprende haciendo.', 'Los hábitos se adquieren repitiendo actos.'),
      O('Edmundo come dulces de la Bruja Blanca y su deseo crece. ¿Qué facultad se desordenó primero?', ['El apetito (el deseo)', 'La vegetativa', 'El oído', 'La voluntad ya era virtuosa'], 0, 'Empieza por lo que quiere.', 'El deseo sensible se impuso a la razón.'),
      O('Ordena la cadena: ¿qué viene después del acto repetido?', ['El hábito', 'El deseo', 'El fin', 'La virtud siempre'], 0, 'Repetir forma…', 'Acto repetido → hábito → (vicio si es malo).'),
      O('Un vicio empieza cuando…', ['repetimos actos malos hasta que se vuelven hábito', 'sentimos un deseo', 'nos equivocamos una vez', 'nacemos'], 0, 'Una vez no es hábito.', 'El vicio es un hábito malo por repetición.'),
      O('Sentir un deseo malo una vez, ¿es ya un vicio?', ['No: el vicio es un hábito, no un deseo aislado', 'Sí, siempre', 'Solo si es fuerte', 'Solo de noche'], 0, 'Hábito = repetición.', 'El vicio exige hábito; un deseo aislado no lo es.'),
      O('¿Qué hace la virtud con nuestros afectos?', ['los ordena para que obedezcan a la razón', 'los elimina', 'los multiplica', 'los esconde'], 0, 'No los borra.', 'Los ordena; no suprime las emociones.')
    ]);

  add('responsabilidad', 'Responsabilidad y elección',
    '<p><strong>Explicar</strong> un acto (por qué ocurrió) no es lo mismo que <strong>justificarlo</strong> (decir que estuvo bien). Aunque una historia dura influya, la persona sigue siendo responsable en lo que elige.</p>',
    [
      O('Explicar un acto malo es lo mismo que justificarlo.', VF, 1, 'Explicar ≠ justificar.', 'Falso: explicar es entender las causas; justificar es decir que estuvo bien.'),
      O('Un joven con una infancia durísima comete un delito. ¿Qué es lo más justo decir?', ['Su historia ayuda a explicarlo, pero no lo hace bueno ni lo exime del todo', 'Que no es responsable de nada', 'Que su historia no importa', 'Que todos son iguales'], 0, 'Dos cosas a la vez.', 'La historia influye y puede atenuar, pero sigue habiendo elección.'),
      O('Responsabilidad es…', ['hacerse cargo de los actos que uno elige', 'que otros respondan por mí', 'castigar siempre', 'no equivocarse'], 0, 'Responder por lo elegido.', 'Es responder por los actos humanos libres.'),
      O('¿Qué actos son más responsabilidad nuestra?', ['Los actos humanos: conocidos y elegidos', 'Los que nos ocurren', 'Los reflejos', 'Ninguno'], 0, 'Conocimiento y elección.', 'Los actos humanos nacen de la inteligencia y la voluntad.'),
      O('«Un acto es moralmente malo cuando…»', ['no corresponde a lo que el ser humano es y está llamado a ser', 'a alguien le molesta', 'es ilegal siempre', 'no me conviene'], 0, 'Naturaleza y fin.', 'El bien o mal moral se mide con la naturaleza humana y su fin.'),
      O('Para actuar según nuestra naturaleza, ante un caso difícil conviene preguntarse…', ['¿qué podría haber hecho distinto y por qué eso sería mejor?', '¿quién tiene la culpa?', '¿qué dirán los demás?', '¿me va a pasar algo?'], 0, 'Es la pregunta de la ficha de casos.', 'Pensar alternativas es parte del juicio moral.')
    ]);

  add('espejismos', 'Espejismos de felicidad',
    '<p>San Agustín robó peras sin necesitarlas. Se elige el mal bajo la apariencia de un <strong>bien aparente</strong>. Los espejismos clásicos de felicidad: <strong>riqueza, placer, honor, fama y poder</strong>.</p>',
    [
      O('Un bien aparente es…', ['algo que parece bueno pero no perfecciona a la persona', 'un bien pequeño', 'un bien de verdad', 'un mal evidente'], 0, 'Parece, pero no es.', 'Se desea porque parece bueno, aunque en realidad no lo sea.'),
      O('¿Cuál NO está entre los espejismos clásicos de felicidad?', ['La amistad verdadera', 'La riqueza', 'La fama', 'El poder'], 0, 'Busca el bien real.', 'La amistad verdadera es un bien real.'),
      O('Agustín roba peras sin necesidad. ¿Qué le atraía?', ['hacer algo prohibido y sentirse parte de un grupo (un bien aparente)', 'que tenía hambre', 'el sabor', 'ninguna razón'], 0, 'No era hambre.', 'Buscaba algo aparente, no un bien verdadero.'),
      O('«Cada uno sabe qué es bueno para sí, así que nadie se equivoca.»', VF, 1, 'Los espejismos engañan.', 'Falso: podemos confundir un bien aparente con uno verdadero.'),
      O('Se elige el mal…', ['bajo la apariencia de algún bien', 'porque se quiere el mal en sí', 'sin pensar nada', 'solo por ignorancia total'], 0, 'La voluntad quiere el bien.', 'Nadie elige el mal como mal: lo elige bajo apariencia de bien.'),
      O('Alguien persigue fama a cualquier precio y se siente vacío. Esto muestra…', ['que la fama era un espejismo de felicidad', 'que la fama es la felicidad', 'que le faltó más fama', 'que no hay felicidad'], 0, 'Lo consiguió y no basta.', 'El espejismo promete felicidad y no la da.')
    ]);

  add('justicia', 'Justicia y misericordia',
    '<p>Jean Valjean cambia tras el gesto del obispo. La <strong>justicia</strong> da a cada uno lo que le corresponde; la <strong>misericordia</strong> se compadece y perdona más allá de lo debido. Nadie queda definido por sus peores actos.</p>',
    [
      O('La justicia es…', ['dar a cada uno lo que le corresponde', 'perdonar siempre', 'castigar duro', 'hacer lo que uno quiere'], 0, 'Lo debido.', 'Es la virtud de dar a cada uno lo suyo.'),
      O('La misericordia es…', ['compadecerse y perdonar más allá de lo debido', 'ser blando con todos', 'olvidar el daño', 'castigar menos'], 0, 'Va más allá.', 'Es un amor que se compadece y da más de lo debido.'),
      O('El obispo no denuncia a Valjean y le regala los candelabros. Esto es…', ['misericordia', 'justicia estricta', 'debilidad', 'ignorancia'], 0, 'Da más de lo que correspondía.', 'Es un acto de misericordia que lo transforma.'),
      O('¿Qué cambió primero en Valjean?', ['su mirada sobre sí mismo (inteligencia y afecto)', 'su estatura', 'su nombre solo', 'nada'], 0, 'Empezó por dentro.', 'Se sintió amado y comenzó a verse distinto.'),
      O('Valjean antes del obispo y después: ¿qué muestra?', ['que una persona puede cambiar y formar virtudes', 'que nadie cambia', 'que la suerte decide', 'que el castigo basta'], 0, 'Hábitos nuevos.', 'Con actos nuevos se forman hábitos nuevos.'),
      O('«Quien hizo algo malo queda definido para siempre por eso.»', VF, 1, 'Pensemos en Valjean.', 'Falso: la persona puede cambiar.')
    ]);

  add('amistad', 'Amistad y amor ordenado',
    '<p>Para Aristóteles hay tres amistades: por <strong>utilidad</strong>, por <strong>placer</strong> y por <strong>virtud</strong> (querer el bien del otro por sí mismo). El <strong>amor ordenado</strong> quiere al otro por sí, no como medio. Ejemplo: Frodo y Sam.</p>',
    [
      O('Querer al otro por lo que me sirve es una amistad…', ['de utilidad', 'de placer', 'de virtud', 'imposible'], 0, 'Lo usa como medio.', 'Es la amistad por utilidad.'),
      O('Juntarse solo porque lo pasan bien es una amistad…', ['de placer', 'de utilidad', 'de virtud', 'falsa por completo'], 0, 'Se basa en lo agradable.', 'Es la amistad por placer.'),
      O('La amistad más perfecta es la…', ['de virtud: se quiere el bien del otro por sí mismo', 'de utilidad', 'de placer', 'de internet'], 0, 'Desinteresada.', 'Quiere el bien del otro por el otro.'),
      O('Sam carga a Frodo en la subida. Esto muestra…', ['amor ordenado: busca el bien del otro, aun a costa de sí', 'un negocio', 'obediencia ciega', 'un capricho'], 0, 'Se da por el otro.', 'Quiere el bien del otro por sí mismo.'),
      O('Un amor ordenado quiere al otro…', ['como un fin, no como un medio', 'como un medio', 'solo si me corresponde', 'para tenerlo'], 0, 'Fin vs medio.', 'Se ama a la persona por lo que es.'),
      O('¿Pueden ser amigos de verdad dos personas viciosas?', ['Difícilmente: sin virtud, buscan lo útil o lo placentero', 'Sí, siempre', 'Solo si son iguales', 'Solo en la escuela'], 0, 'Falta el bien del otro.', 'Sin virtud, la amistad se reduce a utilidad o placer.')
    ]);

  window.KATAS = K;
  window.UNIDADES = [
    { id: 'u1', titulo: 'Unidad 1 · Camino de la pregunta', corto: 'U1', color: '#d9a400',
      lema: 'Aprende a preguntar y a distinguir los grados de vida.',
      katas: ['preguntas', 'ser', 'grados', 'boecio', 'casos'] },
    { id: 'u2', titulo: 'Unidad 2 · El mapa del ser humano', corto: 'U2', color: '#2e9e5b',
      lema: 'Recorre las facultades del ser humano.',
      katas: ['cuerpoalma', 'mapa', 'sentidos', 'concupiscible', 'irascible', 'inteligencia', 'voluntad', 'libertad', 'orden'] },
    { id: 'u3', titulo: 'Unidad 3 · ¿Cómo debiera vivir el ser humano?', corto: 'U3', color: '#c43b3b',
      lema: 'Casos, virtud y vida buena.',
      katas: ['felicidad', 'virtud', 'responsabilidad', 'espejismos', 'justicia', 'amistad'] }
  ];
  /* Talleres con nota (usan los katas de data.js) */
  window.TALLERES = {
    n1: { id: 'n1', titulo: 'Taller 1 · Boecio y la persona', unidad: 'u1', katas: ['boecio', 'casos', 'grados', 'preguntas'] },
    n2: { id: 'n2', titulo: 'Taller 2 · Cuerpo, mapa, sentidos y afectos', unidad: 'u2', katas: ['cuerpoalma', 'mapa', 'sentidos', 'concupiscible'] }
  };
  /* Escudos por niveles superados (el negro exige la prueba final del maestro). */
  window.RANGOS = [
    { n: 0,  nombre: 'Aprendiz',          cinta: 'Blanco',   color: '#f2f2f2' },
    { n: 5,  nombre: 'Buscador',          cinta: 'Amarillo', color: '#f5c518' },
    { n: 10, nombre: 'Explorador',        cinta: 'Naranja',  color: '#f08a24' },
    { n: 14, nombre: 'Cartógrafo',        cinta: 'Verde',    color: '#2e9e5b' },
    { n: 17, nombre: 'Pensador',          cinta: 'Azul',     color: '#2f6fd0' },
    { n: 20, nombre: 'Discípulo del Maestro', cinta: 'Marrón', color: '#7a4a21' }
  ];
  window.RANGO_FINAL = { nombre: 'Guerrero del Pensamiento', cinta: 'Negro', color: '#111111' };
})();
