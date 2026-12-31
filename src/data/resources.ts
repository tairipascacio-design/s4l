import type { ResourceItem, ResourceTag } from '../types';

export const RESOURCE_FILTERS: Array<'Todos' | ResourceTag> = [
  'Todos',
  'Fortaleza',
  'Paz Interior',
  'Amor Propio',
  'Duelo',
  'Ansiedad',
  'Gratitud',
  'Esperanza',
  'Fe',
];

export const RESOURCES: ResourceItem[] = [
  {
    id: 'fortaleza-adversidad',
    title: 'Encontrando Fortaleza en la Adversidad',
    tag: 'Fortaleza',
    format: 'lectura',
    duration: '4 min de lectura',
    summary: 'Claves serenas para atravesar momentos difíciles sin exigirte perfección ni perder tu centro.',
    paragraphs: [
      'Cuando llega una prueba inesperada, nuestro primer impulso suele ser resistirla o culparnos por no sentirnos fuertes de inmediato. Sin embargo, atravesar la adversidad no significa mantener una sonrisa artificial mientras por dentro todo pesa.',
      'La fortaleza genuina comienza cuando aceptas con honestidad lo que estás viviendo. Reconocer que hoy te sientes cansado o superado no es derrota: es el punto de partida más realista para cuidar tu energía.',
      'Divide tu carga en pasos pequeños. Pregúntate qué necesita tu corazón solo para las próximas horas: quizá tomar agua, conversar con alguien de confianza, salir a caminar diez minutos o simplemente descansar sin culpa.',
      'Recuerda que las tormentas no duran para siempre. Aunque hoy no veas todo el horizonte, estás desarrollando una firmeza silenciosa que ningún viento podrá arrebatarte.'
    ],
    versiculo: 'Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado, por lo que se gozó mi corazón, y con mi cántico le alabaré.',
    cita: 'Salmos 28:7'
  },
  {
    id: 'susurros-paz-interior',
    title: 'Susurros de Paz Interior',
    tag: 'Paz Interior',
    format: 'meditacion',
    duration: '5 min · Meditación guiada',
    summary: 'Pausa guiada de respiración consciente para aquietar la mente y descansar el corazón.',
    paragraphs: [
      'Busca un lugar cómodo donde puedas sentarte con la espalda relajada y los hombros sueltos. Si te sientes seguro, cierra suavemente los ojos o fija la mirada en un punto sereno frente a ti.',
      'Inhala lento por la nariz contando hasta cuatro… sostén el aire con suavidad durante dos segundos… y exhala despacio por la boca contando hasta seis, imaginando cómo se disuelve la tensión de tu pecho.',
      'Observa los pensamientos que llegan sin pelear con ellos. Déjalos pasar como nubes lentas por el cielo, regresando cada vez con amabilidad al ritmo tranquilo de tu respiración.',
      'Repite en tu interior: "En este instante estoy a salvo. Suelto lo que no puedo controlar y recibo serenidad para este día." Quédate unos segundos disfrutando de esa quietud.'
    ],
    versiculo: 'En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me haces vivir confiado.',
    cita: 'Salmos 4:8'
  },
  {
    id: 'cultivando-amor-propio',
    title: 'Cultivando el Amor Propio',
    tag: 'Amor Propio',
    format: 'lectura',
    duration: '4 min de lectura',
    summary: 'Cómo transformar la autocrítica severa en un trato compasivo, sano y respetuoso contigo.',
    paragraphs: [
      'A menudo confundimos el amor propio con egoísmo o arrogancia, cuando en realidad se trata de cuidar la vida que se nos ha confiado con respeto, límites sanos y ternura.',
      'Presta atención a tu diálogo interno esta semana. Cada vez que aparezca un reproche duro ("nunca haces nada bien", "deberías poder con todo"), detente y pregúntate qué le dirías a alguien a quien amas profundamente si estuviera en tu lugar.',
      'Amar quien eres también implica honrar tus tiempos de descanso, decir "no" cuando algo sobrepasa tus fuerzas y celebrar tus avances cotidianos sin compararte con la historia de nadie más.',
      'Eres valioso no solo por lo que logras, sino por quien eres. Cuida tu mente y tu corazón como un jardín preciado.'
    ],
    versiculo: 'Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.',
    cita: 'Salmos 139:14'
  },
  {
    id: 'luz-en-el-duelo',
    title: 'Luz en el Duelo',
    tag: 'Duelo',
    format: 'lectura',
    duration: '5 min de lectura',
    summary: 'Acompañamiento tierno para quienes atraviesan una pérdida, sin prisas ni exigencias.',
    paragraphs: [
      'El duelo no sigue un calendario ordenado ni responde a fórmulas rápidas. Hay días en los que parece que el dolor da un respiro, y otros en los que una canción o un recuerdo despiertan toda la nostalgia.',
      'No permitas que nadie apure tu proceso ni minimice lo que sientes. Llorar a quien amas o lo que perdiste es testimonio del vínculo verdadero que existió y sigue teniendo valor en tu historia.',
      'En los días más pesados, basta con sostener lo esencial: alimentarte, respirar aire fresco y permitir que una persona cercana te acompañe aunque no tenga palabras perfectas.',
      'Poco a poco, el amor que sembraste y recibiste encontrará una forma serena de seguir viviendo contigo, iluminando tus recuerdos sin destruir tu presente.'
    ],
    versiculo: 'Bienaventurados los que lloran, porque ellos recibirán consolación.',
    cita: 'Mateo 5:4'
  },
  {
    id: 'manejando-la-ansiedad',
    title: 'Manejando la Ansiedad',
    tag: 'Ansiedad',
    format: 'meditacion',
    duration: '6 min · Meditación guiada',
    summary: 'Ejercicio práctico de anclaje sensorial y respiración para calmar la mente acelerada.',
    paragraphs: [
      'Cuando la ansiedad sube, la mente intenta protegernos anticipando peligros futuros. Para regresar al presente, vamos a usar tus sentidos como un ancla suave.',
      'Mira a tu alrededor y nombra en silencio cinco cosas que puedas ver ahora mismo. Luego identifica cuatro texturas que puedas tocar, como la tela de tu ropa o la superficie de una mesa.',
      'Escucha tres sonidos suaves del entorno, percibe dos aromas sutiles y toma una inhalación profunda sintiendo el aire fresco entrar y salir con lentitud.',
      'Recuérdate con calma: "Mi mente puede estar inquieta, pero este momento es seguro. No necesito resolver el futuro hoy; solo dar un paso sereno ahora."'
    ],
    versiculo: 'Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.',
    cita: '1 Pedro 5:7'
  },
  {
    id: 'gratitud-diaria',
    title: 'Gratitud Diaria',
    tag: 'Gratitud',
    format: 'lectura',
    duration: '3 min de lectura',
    summary: 'Una práctica sencilla de tres minutos al día para entrenar la mirada hacia lo luminoso.',
    paragraphs: [
      'Nuestro cerebro tiende naturalmente a fijarse más en las amenazas y problemas que en las bendiciones cotidianas. Practicar gratitud es equilibrar deliberadamente la balanza.',
      'Antes de dormir, intenta escribir o recordar tres detalles concretos de tu día por los cuales dar gracias: una conversación honesta, un rayo de sol, una comida compartida o haber superado un momento difícil.',
      'La gratitud no borra las dificultades ni pretende fingir que todo es fácil; más bien nos recuerda que incluso en semanas complejas siguen existiendo motivos reales de consuelo y alegría.',
      'Con el tiempo, este pequeño hábito fortalece tu resiliencia emocional y llena tu hogar interior de calidez.'
    ],
    versiculo: 'Alabad a Jehová, porque él es bueno, porque para siempre es su misericordia.',
    cita: 'Salmos 136:1'
  },
  {
    id: 'semillas-de-esperanza',
    title: 'Semillas de Esperanza',
    tag: 'Esperanza',
    format: 'lectura',
    duration: '4 min de lectura',
    summary: 'Palabras para volver a creer en un mañana amable cuando el presente parece detenido.',
    paragraphs: [
      'Toda gran transformación empieza oculta bajo la tierra, igual que una semilla en invierno. Desde fuera parece que no sucede nada, pero en lo secreto la vida se prepara para brotar.',
      'Si sientes que tus esfuerzos no han dado el resultado esperado o que tus sueños quedaron en pausa, no deseches el valor de lo que estás sembrando hoy con paciencia y honestidad.',
      'Mantener la esperanza es un acto activo: consiste en seguir cuidando tu corazón, abrir espacio para nuevas posibilidades y rodearte de voces que te recuerden tu dignidad.',
      'Tu historia no terminó en el capítulo difícil que atravesaste. Aún quedan páginas luminosas por escribir.'
    ],
    versiculo: 'Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.',
    cita: 'Romanos 15:13'
  },
  {
    id: 'conexion-espiritual-silenciosa',
    title: 'Conexión Espiritual Silenciosa',
    tag: 'Fe',
    format: 'meditacion',
    duration: '5 min · Meditación guiada',
    summary: 'Un espacio íntimo de quietud, entrega y oración serena sin palabras complicadas.',
    paragraphs: [
      'A veces estamos tan cansados que ni siquiera sabemos qué pedir ni cómo ordenar nuestras palabras. La buena noticia es que la conexión espiritual más honda no exige discursos largos.',
      'Siéntate en silencio, coloca tus manos abiertas sobre tus piernas como símbolo de descanso y confianza, y respira profundamente tres veces.',
      'Entrega mentalmente aquello que te preocupa: el nombre de una persona, una decisión pendiente o un cansancio antiguo. No tienes que cargarlo todo sobre tus hombros.',
      'Permanece dos minutos en silencio agradecido, sabiendo que eres escuchado, acompañado y amado más allá de tus fuerzas.'
    ],
    versiculo: 'Jehová es mi pastor; nada me faltará. En lugares de delicados pastos me hará descansar; junto a aguas de reposo me pastoreará. Confortará mi alma.',
    cita: 'Salmos 23:1-3'
  }
];
