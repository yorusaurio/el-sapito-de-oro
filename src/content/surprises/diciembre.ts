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
  if (entry.day === 4) return cartaCuatro(entry.letter, entry.title);
  if (entry.day === 5) return cartaCinco(entry.letter, entry.title);
  if (entry.day === 6) return cartaSeis(entry.letter, entry.title);
  if (entry.day === 7) return cartaSiete(entry.letter, entry.title);
  if (entry.day === 8) return cartaOcho(entry.letter, entry.title);
  if (entry.day === 9) return cartaNueve(entry.letter, entry.title);
  if (entry.day === 10) return cartaDiez(entry.letter, entry.title);
  if (entry.day === 11) return cartaOnce(entry.letter, entry.title);
  if (entry.day === 12) return cartaDoce(entry.letter, entry.title);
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

/** Día 4: Cajamarca, lupetines, la foto del espejo y el collar de gatito. */
function cartaCuatro(letter: string, title: string): Surprise {
  return {
    id: "dia-04",
    day: 4,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "Ya te lo he dicho muchas veces: me encanta Cajamarca. Creo que he descubierto un lugar que jamás imaginé visitar y que, a día de hoy, si alguien me preguntara si volvería, mi respuesta sería un sí rotundo. Pero, después de pensarlo tantas veces, he llegado a comprender que no es necesariamente el lugar lo que me hace querer regresar, sino todos los momentos que tengo contigo allá. Porque Cajamarca terminó convirtiéndose en un pedacito de nuestra historia, en el escenario de recuerdos que guardo con muchísimo cariño y, sobre todo, en el lugar donde te dije por primera vez que te amaba.",
        "Solo necesito cerrar los ojos para regresar a aquel 01 de mayo. Puedo recordar perfectamente ese día en el que yo parecía no encontrar las palabras, pero mi corazón las tenía todas preparadas. Tú sospechabas algo por mi carita, por mi comportamiento y por esa manera tan particular que tenía de mirarte. Quizá no sabía cómo encontrar el momento perfecto para decírtelo, pero lo cierto es que me nacía hacerlo. Y qué bonito es pensar que un lugar puede guardar un recuerdo tan grande, uno al que volvería incontables veces con tal de revivirlo. Aquel día no solamente te dije que te amaba, también descubrí lo bonito que era compartir contigo algo que llevaba tiempo creciendo dentro de mí.",
        "He soñado incontables veces con nuestros recorridos por Cajamarca. A veces me descubro recordando sus calles, los lugares que visitamos y aquellas pequeñas aventuras que vivimos juntos. Me imagino nuevamente caminando a tu lado, con una sonrisa en el rostro y esa sensación tan bonita de saber que estoy exactamente donde quiero estar. Y es que, aunque parezca curioso, hay momentos en los que extraño muchísimo estar allá contigo. Me invade una nostalgia bonita, de esas que no entristecen, sino que te recuerdan lo afortunado que eres por haber vivido algo que quisieras repetir una y otra vez.",
        "Si algún día me pierdo, ten por seguro que podrás encontrarme en Cajamarca, esperándote y seguramente comiendo un lupetín. Porque hasta esos pequeños detalles terminan convirtiéndose en recuerdos inolvidables cuando los comparto contigo. Me encanta que podamos tener nuestras propias anécdotas, nuestras pequeñas costumbres y esas cosas que, para cualquier otra persona, quizá no significan demasiado, pero que para nosotros tienen una historia detrás.",
        "La última vez que fuimos también significó muchísimo para mí. Me encantó poder convivir unos días contigo, despertar sabiendo que estabas cerquita, compartir nuestras comidas, recorrer lugares y, sobre todo, experimentar tantas cosas por primera vez juntos. No sabes cuánto me ilusiona pensar en todas las experiencias que todavía nos esperan. Me impulsa y me motiva saber que tengo a alguien con quien quiero descubrir tantos lugares, vivir nuevas aventuras y construir recuerdos que algún día podamos mirar hacia atrás con una sonrisa. Porque me encanta tu compañía, me encanta tenerte cerca, me encanta compartir mis días contigo y me encanta poder decirle al mundo que estoy junto a ti.",
        "Sé que pronto volveremos. Y cuando lo hagamos, estoy seguro de que habrá muchas más historias que contar, muchas más fotografías que guardar y muchísimas sonrisas que compartir. Ya me imagino disfrutando nuevamente de unos ricos langostinos a la parrilla, de esos que solamente allá saben preparar, mientras seguimos creando recuerdos que algún día también extrañaremos.",
        "¿Sabes algo, amor? Creo que Cajamarca dejó una huella muy especial en mí porque, de alguna manera, cada rincón terminó recordándome a ti. Es curioso cómo un lugar puede cambiar tanto de significado cuando lo compartes con la persona que amas. Antes era simplemente un destino que nunca imaginé conocer; ahora es un lugar al que siempre voy a querer regresar, porque allí tengo recuerdos que no cambiaría por nada.",
        "Y si algún día alguien me pregunta qué es Cajamarca para mí, probablemente podría hablarle de sus paisajes, sus calles, su comida y de lo bonito que es conocerla. Pero la verdad es que ninguna de esas cosas sería suficiente para explicarlo. Porque Cajamarca también es aquel primer «te amo», son nuestras caminatas, nuestras risas, nuestros días juntos y todas esas pequeñas historias que construimos sin darnos cuenta.",
        "Cajamarca siempre serás tú, mi amor. Y es imposible que vuelva a ese lugar y no desee tenerte a mi lado. Porque, si algo tengo claro, es que todos los caminos que me lleven de regreso a Cajamarca serán mucho más bonitos si los recorro contigo.",
      ],
      closing: "Con todo mi amor, y con muchísimas ganas de volver a perdernos juntos por Cajamarca.",
      signature: "Tu Sebastián ❤️",
    },
    extras: [
      {
        kind: "fotos",
        caption: "En Cajamarca, contigo.",
        photos: [
          {
            path: "dia-04/dia-04-foto.jpg",
            alt: "Los dos en el reflejo de un espejo redondo con marco dorado.",
            width: 720,
            height: 1280,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "collar-aretes-gatito",
      },
    ],
  };
}

/** Día 5: Parque de las Leyendas, el monito aliancista y los Cherry Drops. */
function cartaCinco(letter: string, title: string): Surprise {
  return {
    id: "dia-05",
    day: 5,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "Para mí, ir al zoológico siempre ha sido darle rienda suelta a mi imaginación y dejarme sorprender por la cantidad de animales que puedo encontrar. ¡Qué increíble fue aquel día en el zoológico! Hacía muchísimo tiempo que no visitaba el Parque de las Leyendas, pues la última vez había sido durante una salida de estudios de mi colegio. Habían pasado tantos años desde entonces que regresar me hacía bastante ilusión, pero esta vez había algo que lo hacía todavía más especial: no estaba regresando con mis compañeros de clase, sino contigo. Todavía recuerdo esa timidez que teníamos por estar pasando de ser amigos a salientes, esa sensación de estar descubriendo una nueva etapa entre nosotros, en la que cada salida significaba una oportunidad para conocernos un poquito más. Y, a pesar de esa timidez, fue un paseo encantador. Me hacía muchísima ilusión compartir contigo una experiencia así y descubrir juntos todo lo que nos esperaba en aquel lugar.",
        "Recorrimos múltiples regiones, pasamos por diferentes ambientes y conocimos muchísimos animales, pero creo que hay uno que se ganó un lugar especial en nuestra historia: nuestro monito aliancista. JAJAJAJA. Esa fotografía que le tomamos es uno de esos recuerdos que difícilmente podría olvidar. Agradezco muchísimo que hayas tenido tanta predisposición cuando te propuse el plan, porque ni siquiera pasaron dos semanas y ya estábamos en el Parque de las Leyendas, leyendeando juntos. ¡Qué bonito es encontrar a alguien que no solamente escucha tus ocurrencias, sino que también se anima a vivirlas contigo! Creo que desde entonces fui descubriendo lo afortunado que era al tener a alguien con quien podía compartir mis ideas, incluso aquellas que podían parecer un poquito inesperadas.",
        "A pesar de que el sol te quitó un tonito de piel, tú estabas feliz y emocionada viendo a los animales, tal como lo estaba yo. Y es que, si te soy sincero, durante aquella salida no estabas al lado de Sebastián, sino de Sebitas: ese niño tan dulce al que le encantaba observar los animales, descubrir sus diferentes orígenes y quedarse maravillado con cada uno de ellos. Me hacía muchísima ilusión llegar a la zona de los felinos porque, cuando era pequeño, tenía unas ocurrencias bastante particulares. Llegaba a pensar que mi gatito algún día podría crecer hasta convertirse en uno de esos enormes felinos o que, quizá, en alguno de mis cumpleaños, mi papá aparecería con un caballo de regalo. JAJAJA. Qué bonito es poder reencontrarme con ese niño que todavía llevo dentro y que, por un ratito, pudo disfrutar de todas esas maravillas acompañado de la persona que ama.",
        "Y creo que hay algo especialmente bonito en eso, amor. A medida que vamos creciendo, muchas veces dejamos de lado esas pequeñas ilusiones que teníamos cuando éramos niños. Nos acostumbramos a mirar las cosas de otra manera, a pensar en tantas responsabilidades y a dejar de sorprendernos con detalles que antes nos parecían extraordinarios. Pero contigo siento que puedo recuperar un poquito de esa emoción. Puedo emocionarme viendo animales, contarte mis ocurrencias, reírme de cualquier tontería y disfrutar sin preocuparme por parecer demasiado niño. Me gusta saber que puedo mostrarte esas partes de mí y que, en lugar de esconderlas, puedo compartirlas contigo. No sabes cuánto valoro tener a alguien con quien puedo ser Sebastián, pero también volver a ser Sebitas.",
        "Gracias por vivir estas aventuras conmigo, amor. Me sentí como pez en el agua, como león en su sabana o como pingüino en el Polo Norte. ¡Y hablando de pingüinos! No me puedo olvidar de nuestros causas, que estaban por ahí bien coquetos nadando y haciendo de las suyas. JAJAJAJA. Definitivamente, aquel día estuvo lleno de pequeños momentos que hicieron que el paseo fuera muchísimo más especial. Quizá no nos dimos cuenta en ese instante, pero estábamos construyendo una de esas memorias que, con el paso del tiempo, terminarían teniendo un valor enorme para nosotros.",
        "Nos tomamos muchísimas fotografías y me encanta saber que no solamente quedaron guardadas en la memoria de mi celular, sino también en esa memoria que llevo conmigo y a la que puedo regresar cada vez que quiero sonreír. A veces pienso en lo curioso que es tomar una fotografía: uno solamente busca conservar una imagen de determinado momento, pero termina guardando muchísimo más que eso. Guarda las emociones, las risas, las miradas, las conversaciones y hasta esas sensaciones que parecían tan pequeñas mientras sucedían. Cuando vuelvo a ver nuestras fotografías, no solamente veo a dos personas visitando un zoológico; me veo a tu lado, disfrutando de una etapa tan bonita de nuestra historia y sintiéndome cada vez más feliz de tenerte conmigo.",
        "Realmente me hace muy feliz estar a tu lado, compartir estas experiencias y sentir esa tranquilidad tan bonita de saber que tengo a una persona maravillosa acompañándome. Me encanta que podamos disfrutar de cosas tan sencillas, emocionarnos por los mismos detalles y convertir una salida cualquiera en un recuerdo que terminamos atesorando durante muchísimo tiempo. Gracias por hacerme feliz compartiendo conmigo cosas que son importantes para mí, como lo fue aquella visita al Parque de las Leyendas. Quizá para otras personas solamente haya sido una tarde recorriendo un zoológico, pero para mí significó muchísimo más. Fue una de esas oportunidades en las que pude compartir una parte de mí contigo, dejar salir a ese Sebitas que se emocionaba con los animales y sentir que podía disfrutar de esas pequeñas cosas de la infancia nuevamente, pero esta vez de tu mano.",
        "Y ¿sabes qué es lo que más me emociona? Que todavía nos quedan muchísimas aventuras por vivir. Me encantaría visitar muchos más parques contigo, conocer nuevos animales, descubrir lugares que nunca imaginamos y seguir llenando nuestras propias leyendas. Me ilusiona pensar que algún día podremos visitar zoológicos de otros países, tomarnos fotografías con animales que hoy solamente conocemos por internet y recordar con una sonrisa que todo comenzó con aquella visita al Parque de las Leyendas. Quiero seguir descubriendo el mundo contigo, tener nuevas anécdotas que contar y acumular tantas fotografías que algún día no sepamos por cuál empezar cuando queramos recordar todo lo que hemos vivido. Estoy convencido de que nos esperan experiencias maravillosas y me hace muy feliz imaginar que podremos vivirlas juntos.",
        "Porque, al final, creo que eso es lo que más me gusta de nosotros: que no necesitamos hacer algo extraordinario para ser felices. A veces basta con una salida al zoológico, una fotografía de un monito aliancista, unos pingüinos nadando o una ocurrencia de Sebitas para terminar con el corazón lleno de felicidad. Y espero que nunca perdamos esa capacidad de sorprendernos, de emocionarnos por las pequeñas cosas y de seguir encontrando motivos para disfrutar de nuestra compañía. Quiero que sigamos siendo esos dos enamorados que se animan a descubrir lugares, que se ríen de sus propias ocurrencias y que encuentran en cada experiencia una nueva razón para quererse.",
        "Sin más que agregar, mi amor, espero que hayas disfrutado tanto aquel día como yo. Y antes de terminar, quiero adelantarte algo sobre tu siguiente cupón: es algo que debes tener muchísimo cuidado al comer, ¿sí? JAJAJAJA.",
        "Te amo muchísimo, mi amor. Gracias por ser esa enamorada tan increíble, por acompañarme en mis ocurrencias y por hacer que hasta las aventuras más sencillas se conviertan en recuerdos inolvidables. Qué bonito es vivir todo esto contigo y qué ilusión me hace pensar en todas las leyendas que todavía nos quedan por escribir.",
      ],
      closing: "Con mucho amor,",
      signature: "Tu Sebastián ❤️",
    },
    extras: [
      {
        kind: "fotos",
        caption: "En el Parque de las Leyendas.",
        photos: [
          {
            path: "dia-05/dia-05-foto.jpg",
            alt: "Los dos juntos en el Parque de las Leyendas.",
            width: 960,
            height: 1280,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "cherry-drops",
      },
    ],
  };
}

/** Día 6: los karts, la foto con cascos y la sesión de masajes. */
function cartaSeis(letter: string, title: string): Surprise {
  return {
    id: "dia-06",
    day: 6,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "Cuando te pienso y te miro, no solamente veo lo bonita que es la vida contigo, sino también lo hermosos que son tus ojos y esa sonrisa que tanto me encanta. A veces me gustaría que pudieras verte a través de mis ojos, aunque fuera por un ratito, para que entiendas lo linda que eres y todo lo bonito que encuentro en ti. Quizá así podrías comprender un poquito mejor por qué me gusta tanto mirarte y por qué, cada vez que te tengo cerca, me siento tan afortunado de tenerte en mi vida.",
        "Creo que una de las principales razones por las que estaba tan seguro de lo que sentía por ti fue que me cautivaste desde el principio. Me encantaba tu sonrisa, tan natural, y tus ojos, que siempre me han parecido dos luceros. Desde entonces supe que quería vivir muchísimas cosas contigo. Y qué curioso es pensar en todas las pequeñas decisiones que fui tomando por ti, desde aquella vez que cambié mi contraseña para poner tu nombre, hasta cuando compré mis pasajes a Cajamarca sin pensarlo demasiado. Son cosas que quizá parecen sencillas, pero que para mí significan mucho, porque demuestran las ganas que siempre he tenido de compartir experiencias contigo. Lo nuestro es único, mágico y también bastante chistoso, JAJAJA. Y creo que justamente eso me encanta tanto de nuestra relación.",
        "Me gusta muchísimo cómo nos reímos juntos y cómo podemos pasar tanto tiempo conversando sin darnos cuenta de lo rápido que pasan las horas. Cuando estoy contigo, los problemas parecen hacer menos ruido y mi atención termina estando en lo bonito que es compartir ese momento a tu lado. Me encanta escucharte, mirarte, conversar contigo y hasta quedarme hablando de cualquier tontería. Nunca me cansaré de decirte que te amo ni de demostrarte lo importante que es nuestra relación para mí. Quiero seguir cuidando lo que tenemos, escucharte cuando necesites hablar, acompañarte cuando las cosas no salgan como esperamos y seguir encontrando motivos para estar juntos.",
        "Estaría toda la tarde hablando de tu belleza, pero esa no es la única cosa que me enamoró de ti. También me encanta la persona que eres y todas las capacidades que tienes. Eres una chica inteligente, hábil y capaz de conseguir muchísimas cosas. Me gusta que seas tan directa y precisa cuando expresas lo que piensas, que analices las situaciones y que tengas una opinión propia sobre las cosas. A veces eres bastante calculadora, JAJAJA, pero también admiro que defiendas tus ideas y que no te dejes llevar fácilmente por lo que dicen los demás. Tienes tu propia manera de pensar, cuestionas las cosas y sacas tus propias conclusiones. Me gusta escucharte cuando defiendes tu postura y ver esa seguridad que tienes en lo que piensas. Son detalles que quizás no te digo todos los días, pero que admiro muchísimo de ti y que también forman parte de todo lo que me enamora.",
        "Me gustaría caminar de tu mano por todas las calles que se nos crucen en el camino. Quiero conocer muchísimos lugares contigo, compartir nuevas experiencias y también aprender a resolver todos los problemas que puedan aparecer. Sé que no todo será siempre bonito ni que todos los días serán perfectos, pero me gusta saber que tengo a alguien como tú a mi lado. Tengo una buena compañera, una buena amiga y una enamorada maravillosa. Alguien con quien puedo conversar de cualquier cosa, compartir mis ocurrencias y sentirme tranquilo. Me hace mucha ilusión pensar en todo lo que todavía nos falta vivir y saber que quiero seguir haciéndolo contigo.",
        "Quise hacer esta carta un poquito más chistosa, pero terminé recordando que los chistes más graciosos son los tuyos. JAJAJAJA. Está claro que no soy el más chistoso de los dos, aunque sí puedo decir que soy quien más te hace enojar. Y no voy a negar que me encanta verte hacer tus berrinches, aunque después me den unas ganas enormes de hacer que se te pase el enojo. Me gusta molestarte, verte renegar y luego querer consentirte para que vuelvas a sonreír. Si pudiera, te bajaría el cielo y las estrellas con tal de verte feliz. Aunque también debo admitir que a veces soy yo quien provoca esos enojitos. JAJAJA.",
        "También me encanta que seas tan especial con las comidas. Me gusta conocer tus gustos, saber qué cosas te gustan y cuáles son esas comidas que siempre disfrutas. Porque justamente son esas las que me encantaría invitarte y compartir contigo. Quiero seguir descubriendo tus antojitos y tener muchas más salidas en las que podamos disfrutar de algo rico juntos. De la misma manera, me gusta que seas tan cuidadosa con tus cosas y con todo lo que consideras importante. Y quiero que sepas que yo también seré muy cuidadoso contigo, con tus sentimientos y con todas esas pequeñas cosas que forman parte de ti. Me importa verte feliz y quiero que siempre puedas sentirte querida y acompañada a mi lado.",
        "Y ahora quiero contarte algo que seguramente te sacará una sonrisa: me encanta verte dar esos saltitos cada vez que me abres la puerta de tu casita. No sé si te das cuenta de lo mucho que me gusta ese momento, pero siempre me hace muy feliz verte tan emocionada cuando llego. Es uno de esos detalles que quizás parecen pequeñitos, pero que se me quedan grabados. A veces basta con recordar tu carita y esos saltitos para que yo también termine sonriendo. Me encanta saber que alguien se alegra tanto de verme y, sobre todo, me encanta ser yo quien provoca esa emoción en ti.",
        "Y es que, amor, hay tantas cosas tuyas que me hacen feliz que podría pasarme muchísimo tiempo escribiendo sobre ellas. Me gusta tu sonrisa, tu manera de pensar, tus ocurrencias, tus berrinches, tus gustos tan particulares y hasta esas pequeñas costumbres que ya conozco tan bien. Me gusta descubrir nuevas cosas de ti y sentir que, aunque llevemos tiempo juntos, todavía tenemos muchísimo por compartir. No quiero dejar de conocerte, de sorprenderte ni de encontrar nuevas razones para enamorarme de ti.",
        "Espero que sigamos teniendo muchas más aventuras, que podamos visitar nuevos lugares, probar comidas diferentes, reírnos de nuestras ocurrencias y guardar fotografías de cada experiencia. Y aunque esta vez nos haya tocado subirnos a unos karts y compartir la emoción de ir a toda velocidad, quiero que sepas que lo que más disfruto no es la velocidad ni la carrera, sino tenerte conmigo para vivirlo. Porque cualquier actividad se vuelve mucho más bonita cuando puedo compartirla contigo.",
        "Te amo muchísimo, mi amor. Gracias por ser esa chica tan maravillosa, por acompañarme en mis ocurrencias y por hacerme tan feliz con esos pequeños detalles que quizás ni siquiera imaginas cuánto significan para mí. Quiero seguir recorriendo muchísimos caminos contigo, siempre de tu mano y con las mismas ganas de seguir viviendo nuevas aventuras.",
      ],
      closing: "Con todo mi amor,",
      signature: "Tu Sebastián ❤️",
    },
    extras: [
      {
        kind: "fotos",
        caption: "A toda velocidad, contigo.",
        photos: [
          {
            path: "dia-06/dia-06-foto.jpg",
            alt: "Los dos con cascos rojos y negros, listos para los karts.",
            width: 2316,
            height: 3088,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "sesion-masajes",
      },
    ],
  };
}

/** Día 7: el maki destruido, la foto de Festín y el combo con Inca Kola Zero. */
function cartaSiete(letter: string, title: string): Surprise {
  return {
    id: "dia-07",
    day: 7,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "Sin ninguna duda, esta carta tenía que estar aquí. Y es que aquel día desbloqueé una nueva inseguridad: agarrar los makis con los palitos mientras tú me estabas mirando. JAJAJAJA. Lo curioso es que no era falta de habilidad, sino puro nerviosismo. Me ponía nervioso que el maki se desarmara, que no pudiera agarrarlo bien y, sobre todo, que tú estuvieras viendo cada uno de mis intentos. Creo que era una sensación bastante parecida a la que tenía cuando recién empezaba a dirigirte la palabra o cuando todavía me costaba un poquito mirarte directamente a los ojos. Y mira cómo son las cosas, amor, porque a día de hoy todavía consigues ponerme nervioso con esa mirada tan bonita que tienes.",
        "Sin darnos cuenta, creo que ya estamos sosteniendo parte de la economía de Iro Sushi, Festín y hasta de las gomitas Starburst. JAJAJA. Definitivamente, se han convertido en algunos de nuestros favoritos de este año y todavía tenemos muchísimas experiencias que relacionar con ellos. Me encanta que tengamos esos lugares y antojitos que, con solo mencionarlos, nos hagan recordar alguna salida, una conversación o algún momento que vivimos juntos. Son esas pequeñas cosas que terminan convirtiéndose en parte de nuestra historia y que seguramente seguiremos disfrutando durante muchísimo tiempo.",
        "Y hablando de comidas, hay algo que todavía me sorprende: ¡ahora me encantan las hamburguesas! No te voy a mentir, las primeras veces que comía una tenía que acostumbrarme a su sabor y a sus texturas. JAJAJA. No me gustaba el queso, tampoco era fan de las hamburguesas y mucho menos me llamaba la atención el sabor del pan. Pero poco a poco, al compartirlas contigo y ver cuánto te gustaban, fui descubriendo un gusto que jamás imaginé tener. Me empezó a gustar tanto que llegó un momento en el que prefería una hamburguesa antes que un chifa. ¡Y eso que antes habría elegido el chifa sin pensarlo dos veces!",
        "Me acuerdo perfectamente de haberte dicho que, en nuestra boda, Festín estaría repartiendo hamburguesas. JAJAJAJA. Imagínate qué ocurrencias las mías. Aunque, pensándolo mejor, ¿por qué tendríamos que elegir solamente uno? Podemos tomar un poquito de cada mundo y tener tanto chifa como hamburguesas. Lo importante es que no falte aquello que nos gusta y, por supuesto, que podamos disfrutarlo juntos. Me emociona pensar en esas pequeñas conversaciones que empiezan hablando de comida y terminan imaginando cosas que algún día nos gustaría vivir.",
        "Y pensar que todo esto tuvo como protagonista inicial a un maki destruido. JAJAJAJA. ¡Qué vergüenza! En aquel momento quería hacer un hueco en la tierra y pedirle que me tragara. No sabía si seguir intentando agarrarlo, hacer como si nada hubiera pasado o simplemente aceptar mi derrota frente a los palitos. Poco a poco he ido mejorando y, por suerte, ya no suelen ocurrir esos eventos desafortunados. Aunque, si vuelve a pasar, claramente la culpa será de la composición del maki y no de mi destreza. Hay que saber defender el honor de uno, amor. JAJAJA.",
        "Pero ¿sabes qué? Iro Sushi terminó convirtiéndose en mucho más que un restaurante de makis para nosotros. Es uno de esos lugares que siempre me llevan de regreso a nuestra primera cita, a ese momento en el que todavía estábamos descubriendo cómo era compartir tiempo juntos y en el que cada pequeño detalle tenía algo especial. Volvería mil y una veces a aquel día, incluso sabiendo que terminaría destruyendo mi maki frente a ti. Porque ahora sé todo lo que vino después, todas las experiencias que hemos compartido y lo bonito que ha sido seguir construyendo nuestra historia. Si tuviera que repetir aquel momento para volver a vivir todo lo que tenemos hoy, lo haría sin pensarlo.",
        "Y si hablamos de descubrimientos culinarios, tampoco podemos dejar de lado nuestra investigación sobre las hamburguesas. JAJAJAJA. Creo que fuimos tan críticos con ellas que terminamos destronando por completo a Big Boy con su gran competidor: Festín. Y es que, amor, hay un abismo de diferencia entre una hamburguesa y otra. Sus papas, su carne, su queso... ¡Increíble que a estas alturas de mi vida esté hablando con tanta seriedad sobre las características de una hamburguesa! JAJAJA. A veces me siento como Remy, la ratita de Ratatouille, cuando combinó el queso con la fresa y descubrió un mundo completamente nuevo de sabores. Y es que algo parecido me ha pasado contigo: he comenzado a disfrutar de cosas que antes ni siquiera me habría animado a probar.",
        "Me encanta que podamos compartir esos gustos, descubrir nuevos lugares y hasta debatir sobre cuál hamburguesa es mejor. Me gusta que tengamos nuestros favoritos, que podamos volver una y otra vez a los mismos restaurantes y que, incluso cuando probamos algo nuevo, tengamos esa emoción de descubrir juntos si nos gustará o no. Son experiencias sencillas, pero para mí tienen muchísimo valor porque las estoy viviendo contigo.",
        "Y creo que eso es algo que quiero agradecerte, amor. Desde que llegaste a mi vida, he descubierto muchísimas cosas nuevas, no solamente de comida, sino también de mí mismo. Me has animado a probar, conocer y disfrutar experiencias que probablemente nunca habría buscado por mi cuenta. Me encanta que podamos compartir nuestros gustos, que tú me enseñes los tuyos y que yo también pueda llevarte a descubrir los míos. Al final, no se trata solamente de aprender a comer hamburguesas o encontrar nuestro restaurante favorito, sino de tener a alguien con quien disfrutar todas esas pequeñas cosas.",
        "Así que, si algún día volvemos a Iro Sushi y se me destruye otro maki, ya sabes que probablemente me pondré nervioso otra vez. Y si terminamos en Festín, seguramente volveré a hablarte de lo buenas que son sus hamburguesas. Porque quiero seguir teniendo esas conversaciones contigo, seguir descubriendo nuevos antojitos y encontrar muchísimos más lugares que podamos hacer nuestros.",
        "Te amo muchísimo, mi amor. Y gracias por enseñarme que hay muchísimos buenos gustos en la vida que todavía me faltaba descubrir. Aunque, entre nosotros, creo que mi mejor descubrimiento has sido tú.",
      ],
      closing: "Con todo mi amor,",
      signature: "Tu Sebastián ❤️",
    },
    extras: [
      {
        kind: "fotos",
        caption: "Esta foto solo era para nosotros porque sabía que iba a terminar acá.",
        photos: [
          {
            path: "dia-07/dia-07-foto.jpg",
            alt: "Hamburguesas y papas de Festín sobre la cama, junto a la caja negra.",
            width: 960,
            height: 1280,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "combo-festin",
      },
    ],
  };
}

/** Día 8: el cine, la foto en la butaca y la entrada Prime con Combo Black. */
function cartaOcho(letter: string, title: string): Surprise {
  return {
    id: "dia-08",
    day: 8,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, amorcito:",
      paragraphs: [
        "Aún recuerdo las primeras veces que íbamos al cine. Para mí nunca había sido un buen plan, porque no puedo permanecer tanto tiempo quieto y, llegado cierto punto, dejaba de disfrutar las películas porque no conseguía engancharme con ellas. Pero cuando comenzamos a ver películas juntos y empezaste a taparme la boca durante varias de ellas, poco a poco fui agarrándole el gusto. JAJAJA. Aprendí a disfrutarlas contigo porque sé cuánto te encanta ir al cine.",
        "Gracias a ti estoy actualizado con la cartelera y ya no hay película que se nos escape. Si tenemos un tiempito libre, nos damos un saltito y aprovechamos para ver alguna. Me encanta cuando hacemos nuestras críticas constructivas después de cada película, caminando por toda la 2 de Mayo, mientras cada uno explica lo bueno y lo malo de lo que acabamos de ver. De verdad, no cambiaría esos momentos por nada del mundo.",
        "Así como sucede con Iro Sushi, creo que también estamos moviendo la economía de Cinemark y Cineplanet. JAJAJA. Y no solamente en Lima, sino también en Cajamarca, donde tuvimos la oportunidad de ir a ver la película de Michael Jackson. Me encanta saber que, sin importar dónde estemos, siempre podemos encontrar un buen plan si se trata de ir al cine contigo. Gracias por convertirte en mi compañera cinéfila y por ayudarme a descubrir este mundo tan extenso de películas.",
        "Como olvidar cuando entrábamos a las salas de Cinemark con nuestra cancha de Cineplanet y tú te morías de pena. JAJAJAJA. Siempre he sido una persona sin vergüenza, pero no te voy a mentir, hasta a mí me daba un poquito de pena hacer esa jugada. Aunque, con el pasar del tiempo, ya no tuve tantos conflictos para hacerlo porque nos dimos cuenta de que no éramos los únicos. Poco a poco hemos ido descubriendo nuestros propios life hacks para disfrutar mejor nuestras visitas a los diferentes cines y, de paso, ahorrarnos un par de soles en el camino. JAJAJA. Quién diría que terminaríamos convirtiéndonos en expertos en aprovechar nuestras salidas al cine.",
        "También quiero pedirte que tengas un poquito de paciencia conmigo cuando me hablas de diferentes sagas o películas que te encantan. Y es que, amorcito, durante mi infancia no vi tantas películas como quizá tú. Yo estaba más ocupado jugando con mis carritos e inventándome mil historias con ellos. JAJAJA. Pero me encantaría que me pongas al día, que veamos todas esas sagas que tanto te gustan y que compartamos las series que tienes pendientes. Quiero entender cada referencia de tus chistes, reconocer los personajes de los que me hablas y no quedarme ajeno a tus carcajadas cuando recuerdas alguna escena. Me hace ilusión conocer también esa parte de ti y descubrir todas esas historias que tanto disfrutas.",
        "Aún recuerdo aquella vez que fuimos a ver películas con tu familia y me comentaste que a tu mamá no le gustaba que hablaran durante la función. ¡Fue el momento en el que más calladito he estado en todo el cine! JAJAJAJA. Increíble.",
        "También me acuerdo del miedo que tenía al principio de ver películas con tu familia. Todos reuniditos, compartiendo una salida familiar. ¡Qué lindo! JAJAJA. Me encanta poder compartir esos momentos con ustedes. Llegó un punto en el que terminamos un poquito sobreestimulados de tantas salidas, pero fue muy bonito mientras duró. Jejeje.",
        "Y ahora no solamente disfrutamos de nuestra clásica cancha, sino que también hemos alcanzado la gloria con el Combo Yo (Black), sus nachos y, más recientemente, su choripán. ¡Quién diría que terminaríamos teniendo tantos favoritos para nuestras visitas al cine!",
        "Te amo muchísimo, mi amor. Quiero llenarme de sabiduría cinematográfica contigo, aprenderme todas esas referencias y descubrir muchísimas historias a tu lado. Pero no tenemos que apresurarnos, porque sé que tenemos una vida muy larga por delante para ver todas las películas y series que se nos antojen. ❤️",
      ],
    },
    extras: [
      {
        kind: "fotos",
        caption: "¡Y es que no podía faltar algo que te encanta demasiado en el mes de tu cumpleaños!",
        photos: [
          {
            path: "dia-08/dia-08-foto.jpg",
            alt: "En la butaca del cine, con lentes y polera blanca.",
            width: 3120,
            height: 4160,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "entrada-plus-ultra",
      },
    ],
  };
}

/** Día 9: la Inca Kola Zero, la foto con la Barbie y el cupón de la colección. */
function cartaNueve(letter: string, title: string): Surprise {
  return {
    id: "dia-09",
    day: 9,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amorcito:",
      paragraphs: [
        "Cuando veo una Inca Kola Zero por algún lugar, inevitablemente me acuerdo de ti. Y es que resulta bastante curioso pensar que, antes de conocerte, prácticamente no sabía de su existencia. Si alguna vez llegué a tomarla, seguramente fue porque se habían confundido con mi pedido y me habían enviado la versión Zero por error. JAJAJA. Pero mira cómo cambian las cosas, porque ahora la prefiero incluso antes que la normal. Tiene menos azúcar, aporta menos calorías y, además, se ha convertido en una de esas pequeñas cosas que siempre terminan acompañándonos.",
        "Me gusta mucho darme cuenta de cómo mi vida ha ido cambiando para bien desde que estamos juntos. Antes no prestaba demasiada atención a las calorías que consumía y tampoco tenía mucho cuidado con el equilibrio de mis comidas. Sin embargo, contigo he ido aprendiendo a prestar más atención a esos detalles y me gusta muchísimo la manera en la que nos comunicamos para organizar nuestras comidas, elegir qué vamos a pedir y encontrar opciones que disfrutemos juntos. Me encanta que podamos compartir también esta parte de nuestra vida y que, sin darnos cuenta, vayamos adoptando pequeñas costumbres que terminan siendo nuestras.",
        "Si te das cuenta, nuestra Inca Kola Zero ha estado presente en diferentes etapas y momentos de nuestra relación. Es curioso cómo algo tan sencillo puede terminar acompañándonos en tantas ocasiones. Aunque debo admitir que a veces me olvido de servirte y terminas haciéndolo tú misma. JAJAJA. Pero eso no significa que haya perdido mis ganas de atenderte y tener esos pequeños detalles contigo. Todavía conservo ese caballerismo y esas ganas de consentirte, aunque a veces necesite que me recuerdes algunas cositas.",
        "Y hablando de detalles, hay algo que quiero decirte. Me encanta escucharte y conocer todo aquello que tienes para contarme. Sé que hemos tenido días complicados en los que no te has sentido escuchada como merecías, y es algo que realmente quiero mejorar. Me gustaría que cada cosa que quieras contarme tenga un espacio en mi mente, que recuerde tus historias, tus gustos, tus ocurrencias y hasta esos pequeños comentarios que haces sin imaginar que para mí pueden ser importantes. Quiero que sientas que puedes contarme cualquier cosa y que siempre voy a tener interés en escucharte.",
        "De hecho, una de las razones por las que comencé a escribir fue precisamente esa: quería encontrar una manera de recordar cada detalle que me ibas contando. ¿Te acuerdas de aquella primera salida en la que iba en el taxi apuntando cosas en mis notas? JAJAJA. Me parece increíble recordarlo porque estaba anotando absolutamente todo lo que podía descubrir de ti. Tenía muchísimas ganas de conocerte más allá de lo que ya éramos como amigos. Quería saber qué te gustaba, qué cosas te hacían feliz, cuáles eran tus preferencias y todos esos pequeños detalles que me permitieran conocerte cada vez mejor.",
        "Y aunque a veces mi memoria siga jugándome malas pasadas, todavía regreso a esos apuntes para refrescar algunos detalles sobre ti. Me gusta volver a leerlos, encontrar cosas que me habías contado y recordar por qué en su momento me parecieron tan importantes como para anotarlas. Quizá no siempre consiga recordarlo todo, pero quiero seguir haciendo ese esfuerzo porque me importa muchísimo conocerte y hacerte feliz. No quiero que tengas que contarme las mismas cosas una y otra vez para sentir que te presto atención. Quiero seguir aprendiendo de ti, incluso de aquellas pequeñas cosas que quizás ni tú consideras importantes.",
        "Al final, amorcito, creo que nuestra Inca Kola Zero representa un poquito todo eso. Una costumbre que adopté contigo, un gusto que descubrí a tu lado y un pequeño recordatorio de todas esas cosas que hemos ido compartiendo. Me encanta que existan detalles tan sencillos que puedan transportarme directamente a ti y que, sin necesidad de hacer algo extraordinario, consigan sacarme una sonrisa.",
        "Te amo muchísimo, mi amor. Quiero seguir conociéndote, escuchándote y aprendiendo de todas esas pequeñas cosas que te hacen ser tú. Y espero que, cada vez que veas una Inca Kola Zero, también te acuerdes de tu amorcito. ❤️",
      ],
      closing: "Con todo mi cariño,",
      signature: "Tu Sebastián ❤️",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-09/dia-09-foto.jpg",
            alt: "Con la Barbie rubia y su maletín rosa, junto a la casita de mascotas.",
            width: 3120,
            height: 4160,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "barbie-poder-estilo",
      },
    ],
  };
}

/** Día 10: los parques, la foto con las rosas y el cuadro de cuando eran pequeños. */
function cartaDiez(letter: string, title: string): Surprise {
  return {
    id: "dia-10",
    day: 10,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      paragraphs: [
        "Existe una pregunta que, a mi parecer, debería hacerse toda persona antes de decidir compartir su vida con alguien: ¿serías capaz de conversar con esta persona hasta el último de tus días? No me refiero a tener siempre algo interesante que contar, ni a encontrar palabras extraordinarias para llenar los silencios. Me refiero a esa capacidad tan peculiar de encontrar refugio en una conversación, de querer escuchar incluso aquello que ya has escuchado mil veces y de descubrir, en la voz de alguien, un lugar al que siempre deseas regresar.",
        "Nietzsche, con aquella lucidez que a veces parece adelantarse a los sentimientos de quienes lo leen, escribió: «Al entrar en el matrimonio hay que hacerse esta pregunta: ¿crees que podrás conversar con gusto con esta mujer hasta la vejez? Todo lo demás en el matrimonio es transitorio, pero la mayor parte del tiempo de la convivencia pertenece a la conversación».",
        "Y qué razón tenía.",
        "El matrimonio todavía pertenece a ese capítulo de nuestras vidas que aguardamos con cierta distancia, uno de esos futuros que contemplamos sin apresurarnos a alcanzar. Sin embargo, hay preguntas que no necesitan esperar tantos años para encontrar respuesta. Si me preguntaran hoy con quién quisiera conversar cuando el tiempo haya comenzado a dibujar sus primeras arrugas sobre nuestros rostros, respondería tu nombre sin necesidad de pensarlo. Porque eres tú, amor mío, con quien quisiera agotar las horas, compartir mis pensamientos más insignificantes y discutir sobre aquellas cosas que probablemente no tengan importancia para nadie más. Eres tú con quien quisiera descubrir qué nos depara la vida y a quien quisiera contarle, una y otra vez, cómo nos fue durante el día.",
        "Desde aquel tres de marzo de dos mil dieciocho, mis pensamientos comenzaron a imaginar futuros en los que estabas presente. He descubierto que hay sueños que no necesitan de grandes escenarios para volverse extraordinarios. A veces, basta con imaginar dos personas sentadas en una banca, compartiendo una tarde cualquiera, mientras el mundo continúa su marcha indiferente a la pequeña felicidad que ocurre entre ellas.",
        "Y pienso en nuestros parques.",
        "El Parque de las Américas, el Parque Mariscal Ramón Castilla, el Parque El Olivar... Son lugares que quizás para muchas personas no tengan nada de especial, pero que para nosotros guardan recuerdos que difícilmente podrían repetirse de la misma manera en otro sitio. Cada uno representa una etapa, una conversación o alguna de esas pequeñas decisiones que, sin saberlo, terminarían marcando nuestra historia.",
        "Recuerdo particularmente aquella vez en la que te propuse que nos conociéramos más en el Parque de las Américas. No recibí precisamente las respuestas que esperaba escuchar, pues venías de afrontar tu tesis y querías dedicarle todo tu potencial, entregar lo mejor de ti y cumplir con aquella responsabilidad que tanto significaba para ti. Y lo comprendí. Decidí tener paciencia, respetar tus tiempos y aprovechar las pocas oportunidades que teníamos para encontrarnos. A veces, nuestras visitas eran tan breves que apenas alcanzábamos a compartir cinco minutos, pero ¿sabes algo? Para mí eran suficientes. Me bastaba con poder contemplar lo hermosa que era tu sonrisa, perderme un instante en tus ojos o simplemente escucharte hablar. Tu voz, por cierto, siempre ha sido un plus que podría escuchar desde que despierto hasta que me voy a dormir. Quizás para ti fueran encuentros demasiado cortos, pero yo regresaba de ellos con la felicidad de haberte visto, y eso tenía un valor enorme para mí.",
        "Recuerdo también aquellas conversaciones en las que nos entreteníamos descubriendo la compatibilidad de nuestros signos del zodiaco. Y quizás los astros también intentaban darnos algunas señas de lo que nos esperaba. Entre una característica y otra, aparecía la posibilidad de que fuéramos dos personas propensas a tener discusiones bastante densas, aunque también se nos hablaba de cómo la comunicación podía ayudarnos a superar nuestras diferencias. No sé cuánto crédito debamos darle a los astros, pero resulta curioso pensar en cuánto de aquello terminaría formando parte de nuestra historia.",
        "También recuerdo aquella vez en la que te pedí que fueras mi enamorada. ¡Qué misterioso andaba yo por aquellos días! Había organizado cada detalle con la ilusión de hacer de aquella ocasión algo mágico: las rosas, la vestimenta, la dedicatoria y hasta esos pequeños preparativos que guardaba en secreto. Y, sin embargo, detrás de tanta planificación, había una incertidumbre enorme: todo aquello podía terminar con un sí o con un no. Pero había algo que tenía muy claro: no iba a permitir que mis miedos ni mi vergüenza hablaran más fuerte que mi corazón. Si quería ser feliz contigo, quería tener el valor de demostrarlo, de gritarlo a los cuatro vientos y de que el mundo entero supiera cuánto deseaba estar a tu lado.",
        "Lo curioso es que, desde que comenzó aquel día, sentía que algo dentro de mí me decía que tenía que ser ese momento. Que aquel tres de marzo debía atreverme a dar el paso. Las voces de mi cabeza, la manera en que parecían alinearse las circunstancias y cada pequeño acontecimiento de aquella jornada me hacían sentir que todos los caminos conducían a ese parque. Mientras tanto, mi imaginación no dejaba de fabricar escenarios: algunos terminaban maravillosamente bien y otros me recordaban todo lo que podía salir mal. Llegué nervioso, con el corazón acelerado y una mezcla de tensión e ilusión que difícilmente podría describirte. Pero, por encima de cualquier temor, llevaba conmigo la esperanza de escuchar un sí.",
        "Y sí, amor mío, fue un sí.",
        "No sé si alguna vez llegarás a comprender lo inmensamente feliz que me hiciste en aquel instante. Después de tantos preparativos, tantas vueltas en mi cabeza y tantas posibilidades imaginadas, terminé frente a la mujer que había elegido para compartir mis días, escuchando la respuesta que tanto había deseado. Me convertiste, en aquel preciso momento, en el hombre más afortunado del mundo. Y hoy, cuando regreso a ese recuerdo, no solamente sonrío por haber recibido aquel sí; también agradezco haber tenido el valor de preguntártelo. Porque, de haber permitido que mis miedos me detuvieran, quizás me habría perdido de una de las historias más bonitas que la vida me ha permitido vivir.",
        "Y, por supuesto, cómo olvidar aquella ocasión en la que, después de haber ingerido happy brownies, terminamos sentados en una banca, simplemente disfrutando de estar juntos. ¡Qué bonito es recordar que también hemos encontrado la felicidad en momentos tan particulares! A veces, los recuerdos más entrañables no necesitan de grandes acontecimientos; basta con haberlos vivido con la persona indicada.",
        "Pero hay algo más que he aprendido en todas esas conversaciones y que valoro muchísimo de nosotros: nuestra disposición para hablar incluso cuando las cosas no están bien. Me encanta que podamos abordar aquello que nos incomoda, expresar lo que nos duele y poner sobre la mesa incluso las cosas que quizá nos cueste decir. No porque siempre tengamos las respuestas, sino porque hemos aprendido que escucharnos también es una manera de querernos.",
        "Me gusta saber que puedo contarte lo que me pasa, pero también quiero que siempre encuentres en mí esa misma disposición. Quiero escuchar tus inquietudes, comprender aquello que te preocupa y darle la importancia que merecen tus palabras, incluso cuando no pensemos de la misma manera. No quiero que nuestras conversaciones sean únicamente un espacio para expresar lo que sentimos, sino también para aprender a comprendernos. Es como si tomáramos todo aquello que nos molesta, lo pusiéramos en un horno y dejáramos que ardiera hasta consumirlo, hasta sentirnos libres de aquello que antes nos pesaba. Y qué bonita sensación es terminar una conversación difícil descubriendo que, lejos de habernos distanciado, hemos conseguido encontrarnos un poquito más.",
        "Por eso te agradezco, amor mío. Por ser esa persona con quien quiero conversar cuando tenga la cabeza llena de preocupaciones, cuando esté contra el reloj y sienta que la vida comienza a reclamarme respuestas que todavía no tengo. Pero también quiero ser esa persona para ti. Quiero que podamos acompañarnos en nuestras incertidumbres, compartir nuestras cargas y encontrar juntos nuevas maneras de afrontar aquello que se nos presente. No espero que siempre sepamos qué hacer; me basta con saber que tendremos la disposición de escucharnos y buscarlo juntos.",
        "Realmente, cada parque tiene ese sello de ser nuestro lugar, y me gusta muchísimo que sea así. Me gusta saber que existen espacios en esta ciudad que, con solo volver a visitarlos, pueden devolverme a alguno de nuestros recuerdos. Que una banca cualquiera pueda recordarme una conversación contigo, que un sendero me haga pensar en alguna de nuestras tardes o que simplemente pasar cerca de alguno de ellos me haga sonreír al recordar que allí estuvimos juntos.",
        "Y espero que todavía nos queden muchísimos por conocer. Que podamos seguir descubriendo lugares, acumulando anécdotas y encontrando nuevas razones para volver a sentarnos juntos. Incluso me gusta imaginar que, cuando seamos mayores, podremos regresar a alguno de ellos y recordar todas estas pequeñas aventuras, quizás riéndonos de lo mucho que hemos cambiado y de todo lo que habremos aprendido durante el camino.",
        "Porque, al final, no necesito que cada salida sea extraordinaria. Me basta con saber que estoy compartiendo mi tiempo con la persona con quien quiero compartir mi vida. Y si algo deseo es que nunca perdamos esas ganas de conversar, de escucharnos, de resolver nuestras diferencias y de encontrar felicidad en las cosas más sencillas.",
        "Te amo, mi amor. Ahora y siempre.",
      ],
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-10/dia-10-foto.jpg",
            alt: "En el parque de noche, con un ramo de rosas rojas.",
            width: 960,
            height: 1280,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "cuadro-pequenos",
      },
    ],
  };
}

/** Día 11: los jueguitos de Happy Land y el sánguche de La Lucha. */
function cartaOnce(letter: string, title: string): Surprise {
  return {
    id: "dia-11",
    day: 11,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      paragraphs: [
        "Qué competitiva te vuelves cuando de desafíos se trata. Es increíble cómo quieres ganarlo todo, mi amor. Y es algo que debo confesar: al inicio de nuestra relación me daba un poquito de cólera, porque en todos los juegos querías arrasar, mientras que yo simplemente buscaba desconectar mi mente y pasar un buen rato.",
        "Sin embargo, hay un juego en el que nunca quise perder y en el que incluso podía darme el lujo de dejarte marcar algunos puntos, porque sabía que tenía el control suficiente para remontar y, como mínimo, conseguir un empate: el hockey de aire. En todos los demás podías sacarme ventaja por habilidad, destreza, práctica o cualquier otra cosa, pero en ese no podía dejarme aplastar. Ahí se jugaban mi honor, mi dignidad y mis derechos. JAJAJAJA.",
        "Y es que jugar con una persona tan competitiva como tú termina siendo muy motivador. Cada ronda que terminábamos era digna de escribir una hoja entera y considerar alguno de esos enfrentamientos como uno de los momentos más tensos de nuestra relación. Verdaderamente parecía que queríamos destruirnos. Por mi propio bien, decidimos dejar de jugar hockey de aire, porque cualquier día me iba a caer un ladrillazo. 🗣️",
        "Los otros juegos de disparos también se han convertido en todo un clásico. Me encanta cómo siempre encontramos alguna manera de divertirnos, ya sea después de haber llegado al jockey o simplemente por subir hasta el último nivel del Real Plaza Salaverry. ¡Qué picona que eres! Me dan ganas de llenarte de besos cada vez que te pones así, porque te conviertes en tú contra el mundo y parece que la única verdad válida es la tuya. Me encanta hacerte molestar y, sobre todo, me encanta ganarte. JAJAJAJA. Aunque debo admitir que no siempre me llevo la victoria, esas pocas veces en las que consigo hacerlo las disfruto muchísimo.",
        "Te amo mucho, mi amor. Eres esa persona con la que elegiría jugar todos los fines de semana de mi vida, sin pensar ni por un segundo que es una ridiculez pasar tanto tiempo acumulando puntos para conseguir un Goku con tinte rosado. Y quién sabe, algún día acumularé tantos puntos que podré comprarte ese carrito que tanto deseas.",
        "Creo que en una relación también debe existir esa picardía: esas ganas de superar al otro, de hacerle cachita y de celebrar una victoria por más insignificante que parezca. Me encanta cuando te pones competitiva, cuando por un momento te olvidas por completo de que soy tu enamorado y nos convertimos en dos rivales que solamente quieren ganar.",
        "Pero, sin duda alguna, es un deleite tenerte a mi lado y disfrutar de tu compañía en cada uno de estos juegos. A veces me haces pensar en esa compañera que nunca tuve cuando era niño, esa persona a la que tanto anhelaba tener cerca para que me siguiera la corriente y compartiera conmigo las ganas de jugar. Me encanta que despiertes en mí ese entusiasmo por entrar a cualquier jueguito que encontremos en nuestro camino, incluso cuando inicialmente no tenía pensado jugar. Muchísimas gracias por ser mi compañera en momentos como estos, por hacerme sentir tan cómodo y tan libre de disfrutar de estas pequeñas cosas. A veces me pregunto dónde estuviste todo este tiempo y por qué demoraste tanto en llegar para acompañarme en mis jueguitos.",
        "Y si algo tengo claro es que eres una digna rival, pero, por encima de todo, eres la compañera con la que quiero seguir compartiendo estos momentos. Porque, pensándolo bien, no podría esperar menos de ti, porque eres tú.",
        "Sin más que decir, mi amor, te amo muchísimo. Te mando un beso enorme y espero que te guste el cupón de este día. ❤️",
      ],
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-11/dia-11-foto.jpg",
            alt: "Estaba escogiendo la foto para subir esta carta, por eso te mandé varios mensajes en WhatsApp diciéndote lo bella, preciosa, hermosa, que me pareces. ❤️",
            caption:
              "Estaba escogiendo la foto para subir esta carta, por eso te mandé varios mensajes en WhatsApp diciéndote lo bella, preciosa, hermosa, que me pareces. ❤️",
            width: 3024,
            height: 4032,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "sanguche-pollo-deluxe",
      },
    ],
  };
}

/** Día 12: el juego de terror, las fotos de Halloween y la tacita navideña. */
function cartaDoce(letter: string, title: string): Surprise {
  return {
    id: "dia-12",
    day: 12,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "¡Qué espectacular fue jugar contigo un jueguito de terror! Te juro que nunca me habría imaginado estar los dos juntos, compartiendo una partida de este tipo de juegos. Tú sabes que no soy mucho de esos títulos, pero la ocasión lo ameritaba. Había preparado todo mi cuarto con una decoración bastante terrorífica para ese día y, por supuesto, no podían faltar un par de buenos sustos. JAJAJAJA.",
        "Y a pesar de que aquel día de Halloween, en el que decoré todo el cuartito, terminé vomitando como tres veces, sí logré disfrutar muchísimo del jueguito. Amor, te juro que ese día veía cómo el juego me daba vueltas en la cabeza y, por más que quería aguantar, asu, amor, ¡qué bárbara aquella situación! JAJAJAJA. Increíble lo que llegué a pasar por jugar contigo. Que se repita.",
        "Lo bonito es que, en nuestra siguiente ocasión, conseguimos avanzar mucho más en el nivel y llegamos a una parte en la que teníamos que escondernos debajo de una cama porque, de lo contrario, uno de los malos vendría a ajusticiarnos. JAJAJAJA. Y, como era de esperarse, ocurrió justamente lo que más temíamos: apareció el patita ese y nos hizo papilla. JAJAJAJA.",
        "Tú saltaste hasta el techo y yo intentaba sujetarte para que no salieras volando, mi amor. JAJAJAJA. ¡Qué manera de asustarnos! Pero son precisamente ese tipo de anécdotas las que hacen que nuestra relación sea cada vez más divertida y memorable.",
        "Y repasando un poquito aquel día de la decoración, recuerdo que había preparado una pequeña lista de las cosas que quería que realizáramos juntos. Por ejemplo, lo del arco y la flecha tenía una pequeña referencia a la Odisea. Quería que hiciéramos una especie de desafío en el que quien consiguiera más puntos con el arco y la flecha se llevara algo superwow. Lamentablemente, por falta de tiempo no llegué a preparar esa actividad, así que queda pendiente para una próxima oportunidad, esta vez con un poquito más de tiempo. JAJAJAJA.",
        "Las tacitas de calavera también fueron un plus, porque sé cuánto te encantan las tazas y me hace mucha ilusión que, en cada festividad o evento que compartamos, podamos tener algunas orientadas a esa temática. Me gustaría que poco a poco vayamos formando nuestra pequeña colección de tazas para cada ocasión especial.",
        "Y ni qué decir de toda la decoración. Estuve saltando de un lado a otro para pegar cada cosita, se me acabó la cinta adhesiva y tuve que salir a comprar más. Lo de la ventana fue todo un desafío porque no encontraba la manera de pegar correctamente los adornos. Al final, se me ocurrió dejarlos pegados en su propio plástico durante toda la tarde y, cuando fui a retirarlo, ¡todo había quedado perfectamente adherido! JAJAJAJA. En ese momento me sentía el mismísimo máster en decoración de interiores.",
        "Y es que, amor, quería cuidar cada detalle para que tuviéramos un ambiente bonito y pudiéramos disfrutar de nuestro primer Halloween juntos. Me hacía mucha ilusión preparar todo aquello y tener una experiencia tan bonita a tu lado. Gracias por acompañarme y por permitirme vivir tantas primeras veces contigo. No sabes lo especial que es para mí poder compartir estas pequeñas locuras y convertirlas en recuerdos que algún día volveremos a contar entre risas.",
        "Lo más bonito es saber que seguramente esta no será la última vez que te asustes con uno de estos jueguitos y termines corriendo a tu cuartito por miedo a la oscuridad. JAJAJAJA. No sabes cuánto te amo, mi amor, y cuánto me gusta que podamos compartir hasta estos momentos de terror, miedo y Ozuna.",
        "También me gustaría que apartemos otra fecha para nuestros jueguitos de terror y volvamos a pasarla bien, asustándonos juntos. Incluso me encantaría que reservemos un día de nuestro calendario exclusivamente para nuestros días de juegos. Podemos quedarnos en mi casa jugando en la PC o salir a disfrutar de esos jueguitos mecánicos que tanto nos divierten.",
        "Creo que son pequeños espacios que nos permiten desconectarnos de todo, liberar el estrés y despejar la mente, pero, sobre todo, seguir construyendo recuerdos juntos. Porque al final, mi amor, no importa tanto qué juguemos, sino tenerte al otro lado de la pantalla o a mi ladito, compartiendo conmigo esas pequeñas aventuras.",
      ],
      closing: "Con mucho cariño,",
      signature: "Sebastián",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-12/dia-12-foto.jpg",
            alt: "Con el gorro de fiesta, en el cuarto iluminado de rojo.",
            width: 955,
            height: 1273,
          },
          {
            path: "dia-12/dia-12-foto_2.jpg",
            alt: "La mesa de la ventana, con las bebidas, los dulces y la ciudad de noche.",
            width: 955,
            height: 1273,
          },
          {
            path: "dia-12/dia-12-foto_3.jpg",
            alt: "Con la máscara de Batman, entre la decoración del cuarto.",
            width: 955,
            height: 1273,
          },
          {
            path: "dia-12/dia-12-foto_4.jpg",
            alt: "Las cartas del juego sobre la cama, junto a la diadema y la tacita.",
            width: 955,
            height: 1273,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "tacita-navidena",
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
