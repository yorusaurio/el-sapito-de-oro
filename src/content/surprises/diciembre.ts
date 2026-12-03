import type { Surprise } from "../types";
import { TITULOS_PRELIMINARES } from "./titulos";

/**
 * Sorpresas del 1 al 28 de diciembre (semilla).
 * En runtime la fuente de verdad es Supabase / el panel admin.
 * Conserva el `id` de cada día al editar el contenido.
 */
export const DECEMBER_SURPRISES: readonly Surprise[] = TITULOS_PRELIMINARES.filter(
  (entry) => entry.day <= 28,
).map((entry) => {
  if (entry.day === 1) return cartaUno(entry.letter, entry.title);
  if (entry.day === 2) return cartaDos(entry.letter, entry.title);
  if (entry.day === 3) return cartaTres(entry.letter, entry.title);
  return pendiente(entry.day, entry.letter, entry.title);
});

/** Día 1: carta de inauguración + cupón Starburst. */
function cartaUno(letter: string, title: string): Surprise {
  return {
    id: "dia-01",
    day: 1,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor.",
      paragraphs: [
        "Seguramente esto sea una sorpresa para ti, porque habíamos dicho que no íbamos a comprar un calendario de Adviento. Pero, amor, ¿cómo iba a permitir que no tuvieras tu primer calendario de Adviento junto a mí? Así que decidí hacerte uno, especialmente para ti, con todas esas cositas que tanto te gustan.",
        "Lo preparé con mucho cariño, llenándolo de sorpresas, misterios y pequeños detalles que espero que te hagan muy feliz. Y, cuando llegues al final, descubrirás un misterio que tengo muchas ganas de que resuelvas. ¡Oh, estás haciendo magia!",
        "¿Sabes qué es increíble? Que unos makis hayan terminado juntándonos de esta manera. Que todo haya comenzado en una banca de Pueblo Libre, o como yo le digo, Free Town. Tú sabes, pues, amor, full bilingüe.",
        "Ese día salí decidido a conquistar Las Américas, porque así se llama ese parque, ¿ya? Y terminé regresando con un valioso tesoro, un grandioso presente y, sin saberlo, con la persona que hoy representa uno de mis futuros más bonitos.",
        "Me parece increíble pensar en todo lo que ha pasado desde aquel día. Cómo algo tan sencillo terminó convirtiéndose en una historia tan especial para mí. Y qué bonito que la vida nos haya juntado, que nos haya permitido conocernos, amarnos y construir todo esto que tenemos.",
        "Quiero que estas cartas tengan ese tono tan nuestro, algo personal, algo íntimo, algo que nos haga sentir cerquita, incluso cuando no estemos juntos. Así como D'Onofrio: ¡CERCA DE TI!",
        "Ya, amor, esta carta tiene puros chistes así de chistosos. JAJAJA. No me juzgues, por favor. Estoy haciendo mi mejor esfuerzo para que este calendario tenga de todo un poquito, incluso mis chistes malos. Aunque, siendo honestos, creo que esos vienen incluidos de fábrica.",
        "Bueno, mi amor, inaugurando oficialmente los Juegos del Hambre de nuestro calendario de Adviento, aquí tienes tu primera sorpresa.",
        "Espero que disfrutes cada día, cada detalle y cada misterio que te espera. Quiero que este calendario te recuerde lo mucho que te amo y lo feliz que me hace compartir mi vida contigo.",
        "Gracias por llegar a mi vida y convertirte en uno de mis regalos más bonitos. Y gracias, sobre todo, a la vida por habernos juntado.",
      ],
      closing: "Con mucho amor y algunos chistes malos,",
      signature: "Tu fan, tu admirador, tu novio y tu chofer.",
    },
    extras: [
      {
        kind: "regalo",
        giftId: "gomitas-starburst",
        note: "Un dulce para empezar diciembre.",
      },
    ],
  };
}

/** Día 2: carta Portal 2 + video + cupón squishy piña. */
function cartaDos(letter: string, title: string): Surprise {
  return {
    id: "dia-02",
    day: 2,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Amor,",
      paragraphs: [
        "Si hay algo que nunca voy a olvidar de nuestras partidas de Portal 2, es ese bendito cubo que pasó y que, aunque nunca llegué a ver, nos sacó tantas risas. JAJAJA. Increíble cómo llegábamos a integrarnos en ese juego, haciendo tú unos niveles y yo otros, compartiendo cada pequeño logro y cada momento en el que no teníamos ni idea de qué hacer.",
        "Pero, ¿sabes qué es algo que siempre me ha asombrado de ti? Tu capacidad de adaptación. Amor, tú podías entrar a un nivel y, en cuestión de segundos, ya estabas entendiendo qué hacer, mientras yo necesitaba al menos cinco minutos para darme cuenta de dónde estaba parado. JAJAJA. Y eso es algo que siempre he admirado de ti, incluso desde que éramos amigos.",
        "Eres sumamente capaz para todo, amor. Eres recontra inteligente y tienes una capacidad de adaptación que me deja sin palabras. De verdad, me quito el sombrero ante ti. WOW. Y sí, esa es una de las tantas cosas que me enamoran de ti: verte desenvolverte con tanta facilidad, ser tan hábil y quedarme mirando, a veces, pensando en lo increíble que llegas a ser. Icónica, simplemente. JAJAJA.",
        "Y hablando de quedarme mirando… ¿qué bonita sonrisa tienes, amor? Sé que no tiene absolutamente nada que ver con lo que estaba diciendo, pero tenía que mencionarlo. JAJAJA. Esto es como esas veces en las que estoy hablando de algo y, de pronto, me distraigo con cualquier otra cosa. Y sí, amor, realmente me acaba de pasar.",
        "Pero es que tienes una sonrisa tan bonita, tan contagiosa, que es imposible no sonreír contigo. Y ni hablar de tus chistes, que son sumamente superiores a los míos. Aunque, debo admitirlo, me dio mucha risa que, después de pasar varios días conviviendo entre comillas, comenzaras a copiar mis chistes. JAJAJAJA. Fue por un breve momento, pero al fin y al cabo, ¡mis chistes! MUAJAJAJA.",
        "Me encanta que podamos compartir momentos así, que algo tan sencillo como jugar juntos termine convirtiéndose en un recuerdo que me haga sonreír cada vez que lo pienso. Y me encanta que, incluso en medio de una partida, pueda descubrir cosas de ti que me hagan admirarte todavía más.",
        "Cada una de estas cartas tiene algo que la distingue y la hace mágica. Y espero que esta te guste tanto como a mí me está gustando preparar cada detalle para ti. Me hace muy feliz pensar que, algún día, vas a leer todo esto y recordar conmigo cada uno de esos momentos.",
        "Ahora, yo sé que ahorita estás pensando: «¿Y ahora qué cupón tendré este día? ¿Algo que tenga que ver con el cubo?».",
        "Y SÍ, AMOR. JAJAJAJA.",
        "Sonido de tambores…",
        "Pero antes de revelar qué te espera hoy, tenemos algo especial.",
        "He preparado un videíto con muchísimo cariño para este momento, y espero que lo disfrutes tanto como yo disfruté preparándolo.",
        "Así que, mi amor, ponte cómoda, dale play y disfruta.",
        "¡Que comience el espectáculo!",
      ],
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-02/dia-02-video.mp4" },
        caption: "Un videíto con muchísimo cariño.",
      },
      {
        kind: "regalo",
        giftId: "squishy-pina",
        note: "Sí, amor: tiene que ver con el cubo… a su manera.",
      },
    ],
  };
}

/** Día 3: nueve meses + cupón del polo. El diseño del polo no se revela aquí. */
function cartaTres(letter: string, title: string): Surprise {
  return {
    id: "dia-03",
    day: 3,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Amor,",
      paragraphs: [
        "Hoy es un 3 y me hace inmensamente feliz. Porque es uno de esos días en los que no solo celebramos un mes más juntos, sino que también podemos hacer una pequeña referencia a los cumpleaños, esos días que tanto nos gusta celebrar.",
        "Me encanta vivir esta magia de preparar, mes a mes, un día 3 que sea distinto, especial y nuestro. Y quiero que sepas algo: cuando alguna vez te diga que no te daré nada un 3, no me creas demasiado. Porque, aunque intente hacerme el desentendido, de lo más profundo de mi corazón siempre van a nacer unas ganas inmensas de hacerte o regalarte alguito. Así sean esos caramelos de cereza que venden en Metro y que, por mi culpa, casi te mandan al otro plano. JAJAJA.",
        "Quiero darte las gracias por lo grandiosa que eres como compañera, enamorada y amiga. He tenido la fortuna de conocer y disfrutar esas tres facetas de ti, y no sabes lo agradecido que estoy por ello. No puedo sentirme más afortunado de tener a mi lado a una mujer tan increíble como tú. Desde aquel primer día en el que me diste la oportunidad de conquistarte, no he querido dejar de enamorarte. Y es que despiertas en mí unas ganas tan bonitas de hacerte feliz que, sinceramente, uno de los premios más grandes que puedo recibir es verte sonreír, saber que estás bien y tener la oportunidad de llenarte de besos. Me encanta sentir que puedo compartir mi vida contigo, que puedo ser esa persona a la que le cuentes tus alegrías, tus preocupaciones, tus ocurrencias y hasta esas pequeñas cosas que quizás para el resto del mundo no significan mucho, pero que para mí se vuelven importantes simplemente porque vienen de ti.",
        "Gracias por tenerme paciencia, especialmente en esos momentos en los que las cosas no son tan sencillas. Sé que no siempre todo es perfecto, que hay días en los que podemos tener diferencias, en los que cuesta un poquito más entendernos o en los que nuestras emociones nos juegan una mala pasada. Pero ¿sabes qué? Lejos de hacerme dudar de lo que siento por ti, esos momentos me han permitido comprender todavía más lo valioso que es tenerte a mi lado. Porque amar también es aprender, escuchar, reconocer cuando nos equivocamos y tener la voluntad de mejorar para cuidar a la persona que tenemos enfrente. Y yo quiero seguir aprendiendo contigo, quiero que podamos equivocarnos y encontrar la manera de solucionarlo juntos, que nunca nos falten las ganas de entendernos y que siempre encontremos motivos para volver a abrazarnos.",
        "Hoy me doy cuenta de que nos hemos vuelto más fuertes, de que, conforme nuestra relación avanza, también lo hace la seguridad con la que elegimos estar juntos. Y me gusta muchísimo eso. Me gusta saber que ya no somos solamente dos personas que se quieren muchísimo, sino dos personas que están aprendiendo a construir, a comprometerse y a cuidar algo que consideran importante. Me hace feliz ver cómo vamos creciendo, cómo poco a poco encontramos nuestra manera de llevar esta relación y cómo, a pesar de todo lo que pueda presentarse, seguimos teniendo esa disposición de caminar de la mano. No espero que todos nuestros días sean perfectos, pero sí deseo que nunca perdamos esas ganas de hacer que lo nuestro siga siendo un lugar bonito al que ambos queramos volver.",
        "Gracias por ese compromiso que nace de ti, por demostrarme con tus acciones que también quieres cuidar lo nuestro y por darle importancia a esas pequeñas cosas que sabes que significan mucho para mí. Quizás no siempre encuentre las palabras exactas para explicarte cuánto valoro eso, pero créeme que lo veo, lo siento y lo agradezco. Me hace sentir querido saber que no soy el único que tiene ganas de construir algo bonito, que tengo a una compañera que también pone de su parte y que, a su manera, me demuestra que quiere seguir aquí. Y espero que tú también puedas sentir eso de mí, porque quiero que tengas la tranquilidad de saber que tienes a alguien que te elige, que te valora y que tiene muchísimas ganas de seguir haciendo las cosas bien contigo.",
        "Mi amor, no he dejado de pensar en ti desde aquel 3 de enero. ¡Qué barbaridad! A veces me pongo a pensar en todo lo que ha pasado desde entonces y me parece increíble que una decisión que tomé con tantas ganas me haya regalado tantos recuerdos, tantas risas y tantas emociones bonitas. Eres, sin duda, una de las casualidades más increíbles, grandiosas y preciosas que me han sucedido en la vida. Y me alegra muchísimo haberme atrevido a preguntarte si querías estar a mi lado, porque de no haberlo hecho, me habría perdido de tantas cosas bonitas que hoy tengo la dicha de vivir contigo.",
        "Si algo tengo claro después de estos nueve meses es que me sigue encantando elegirte, descubrirte y encontrar nuevas razones para enamorarme de ti. Me sigue emocionando pensar en todas las cosas que todavía nos faltan por vivir, en los lugares que conoceremos, las anécdotas que acumularemos y las tonterías que seguramente terminaremos recordando entre carcajadas. No sé exactamente qué nos tiene preparado la vida, pero sí sé que me hace muchísima ilusión seguir descubriéndolo contigo. Quiero seguir siendo parte de tus días, acompañarte en tus sueños, celebrar tus logros, abrazarte cuando las cosas no salgan como esperabas y recordarte, todas las veces que haga falta, lo maravillosa que eres.",
        "Ojalá nos queden muchísimos días 3 por celebrar, muchísimos cumpleaños que convertir en pequeñas aventuras y muchísimas razones para seguir sintiéndonos afortunados de habernos encontrado.",
        "Te amo, mi amor. Gracias por estos nueve meses tan nuestros y por hacer que aquel 3 de enero siga siendo una de las fechas más bonitas de mi vida.",
      ],
      closing: "Con todo mi amor,",
      signature: "Sebastián ❤️",
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-03/dia-03-video.mp4" },
        caption: "Un videíto para estos nueve meses.",
      },
      {
        kind: "regalo",
        giftId: "polo-nueve-meses",
        note: "Lo he hecho con mucho cariño. El diseño es un secreto: lo vas a ver en persona. Muajaja.",
      },
    ],
  };
}

/** Sorpresa provisional: título del acróstico listo; el cuerpo se escribe después. */
function pendiente(day: number, letter: string, title: string): Surprise {
  return {
    id: `dia-${String(day).padStart(2, "0")}`,
    day,
    type: "carta",
    title,
    hint: letter,
    subtitle: "Contenido provisional",
    placeholder: true,
    content: {
      paragraphs: [
        "Este sobre todavía está en preparación.",
        "Sebastián reemplazará este texto provisional con la sorpresa de este día.",
      ],
    },
  };
}
