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
  if (entry.day === 13) return cartaTrece(entry.letter, entry.title);
  if (entry.day === 14) return cartaCatorce(entry.letter, entry.title);
  if (entry.day === 15) return cartaQuince(entry.letter, entry.title);
  if (entry.day === 16) return cartaDieciseis(entry.letter, entry.title);
  if (entry.day === 17) return cartaDiecisiete(entry.letter, entry.title);
  if (entry.day === 18) return cartaDieciocho(entry.letter, entry.title);
  if (entry.day === 19) return cartaDiecinueve(entry.letter, entry.title);
  if (entry.day === 20) return cartaVeinte(entry.letter, entry.title);
  if (entry.day === 21) return cartaVeintiuno(entry.letter, entry.title);
  if (entry.day === 22) return cartaVeintidos(entry.letter, entry.title);
  if (entry.day === 23) return cartaVeintitres(entry.letter, entry.title);
  if (entry.day === 24) return cartaVeinticuatro(entry.letter, entry.title);
  if (entry.day === 25) return cartaVeinticinco(entry.letter, entry.title);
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

/** Día 13: el vocabulario de los dos y el set de Cinnamon Roll. */
function cartaTrece(letter: string, title: string): Surprise {
  return {
    id: "dia-13",
    day: 13,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi corazón",
      paragraphs: [
        "Un día comenzamos a darle significado a las cosas con nuestras propias palabras y fue así como, poco a poco, fuimos creando nuestro propio vocabulario. Por ejemplo, los famosos «besos de parque» y los besos que no son de parque JAJAJAJA. Aquellos que, según nuestras propias reglas, unos son permitidos por la sociedad y otros definitivamente no tanto.",
        "También está uno muy popular que comenzaste a decir tú: «Peluchería» JAJAJAJAJA. Me hace demasiada gracia porque, ¿acaso no es así como se llama la tienda donde venden peluches? También tenemos «pegriloso», esa peculiar manera de decir «peligroso» que ya se volvió parte de nuestro repertorio.",
        "Y ni qué decir de algo mucho más íntimo y especial: el «amorcito». ¡Qué manera tan linda de llamarlo! JAJAJAJA.",
        "Pero creo que esa es precisamente la esencia de lo nuestro: encontrarle un significado especial hasta a las cosas más simples, inventar palabras, crear bromas y construir pequeños códigos que probablemente nadie más entendería.",
        "Nadie más entendería lo increíble que es llevar canchita de Cineplanet a Cinemark JAJAJAJA, ni tampoco lo bonito que puede ser quedarnos en casa, echaditos viendo una película, sin hacer absolutamente nada, simplemente juntando nuestros corazones y sintiendo cuánto nos amamos.",
        "Nadie entendería nuestros días de hamburguesa y nuestros días de Chifa. Aunque, si dependiera de mí, intercambiaría todos mis días de Chifa por los de hamburguesa solo por ti JAJAJAJA. Tampoco entenderían nuestra costumbre de pedir una Inca Kola para cada uno e ir sirviéndonos de nuestras propias botellitas.",
        "Y qué decir de nuestros makis: pedir 2 furais, 2 cubas y 1 parrillero, acompañaditos de su respectiva salsa de soya. ¡Qué mágico puede ser algo tan sencillo cuando lo compartimos juntos!",
        "Tampoco entenderían tu afición por Harry Styles ni la mía por Duki JAJAJAJA. Son esas pequeñas cosas, gustos, costumbres y ocurrencias las que poco a poco se han convertido en parte de nuestra historia.",
        "¿Y sabes qué es lo más bonito de todo? Que no necesitamos que nadie más lo entienda. Son nuestras cosas, nuestros momentos y nuestras pequeñas tradiciones. Aunque para los demás puedan parecer simples tonterías, para mí tienen un valor inmenso porque las comparto contigo.",
        "Me encanta pensar que estamos construyendo un mundo pequeñito dentro de este mundo enorme, uno en el que tenemos nuestras propias palabras, nuestros propios chistes, nuestras costumbres y maneras de demostrar amor. Un mundo al que siempre quiero volver porque es el que comparto contigo.",
        "Y si hay algo que probablemente nadie más llegará a comprender del todo, es lo inmenso que es el amor que siento por ti.",
        "Te amo muchísimo, mi amor. Y espero que nunca dejemos de coleccionar estas ñoñerías, de inventar nuevas palabras, de reírnos por cualquier tontería y de seguir construyendo recuerdos que, aunque parezcan pequeñitos, significan muchísimo para nosotros.",
        "Te amo, mi amorcito. Y qué bonito es tener un mundo que solo tú y yo sabemos entender. ❤️",
      ],
      closing: "Con todo el amor del mundo,",
      signature: "Tu negrito de ojos claros.",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-13/dia-13-foto.jpg",
            alt: "Aquí, una foto donde ambos estamos del mismo color",
            caption: "Aquí, una foto donde ambos estamos del mismo color",
            width: 4032,
            height: 3024,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "cinnamon-roll-slime-mart",
      },
    ],
  };
}

/** Día 14: las aventuras improvisadas y la cena de MU Mua. */
function cartaCatorce(letter: string, title: string): Surprise {
  return {
    id: "dia-14",
    day: 14,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi amor:",
      paragraphs: [
        "Cuando pienso en nuestras aventuras, inevitablemente recuerdo todas esas veces en las que terminábamos organizando nuestros planes sobre la marcha. A veces todo comenzaba con un antojo, otras con las ganas de conocer algún lugar nuevo y, sin darnos cuenta, terminábamos teniendo un día entero de recuerdos para guardar.",
        "¿Te acuerdas de aquella vez que fuimos al Cherry Blossom? ¿Creo que así se llamaba? JAJAJA. Fue precioso recorrer aquel lugar, tomarnos fotitos por el camino y detenernos en cada rinconcito que nos llamaba la atención. Aunque, pensándolo bien, ese mismo camino que al principio parecía tan mágico terminó convirtiéndose en una pequeña película de terror... ¡DEL TERROR DE QUE NOS ROBARAN! JAJAJA. Pero, fuera de bromas, recuerdo lo bonito que fue compartir aquella tarde contigo. Y como no podía faltar en nuestros planes, terminamos cerrando el día con una buena comelona y unos riquísimos wraps de Naed. Que, dicho sea de paso, ¿CUÁNDO REGRESAMOS, MI AMOR?????",
        "Y hablando de esos planes que nacen de repente, ¿cómo olvidar aquel domingo en el que te convertiste en toda una chica de bicicleta? Tan tierna que te veías con tu bicicletita, mi amor. Nos fuimos hasta el malecón para disfrutar un ratito del aire y sentirnos cerquita del mar. Quizá para alguien más haya sido simplemente una salida en bicicleta, pero para mí tuvo algo muy especial: compartir contigo una actividad que disfruto muchísimo y descubrir lo bonito que es tener a mi lado a alguien con quien puedo disfrutar de esas pequeñas cosas. No sabes lo feliz que me hace poder incluirte en esos momentos que forman parte de mí y, al mismo tiempo, descubrir contigo nuevas maneras de pasarla bien.",
        "¡Y WASH! Como si no hubiéramos tenido suficiente, ese mismo miércoles ya estábamos en el Museo Larco. JAJAJA. Recuerdo que estaba nerviosísimo con un montón de cosas en la cabeza: que no se nos pasara el tiempo de la reserva, que las flores que había elegido fueran preciosas para ti, qué terminaría poniéndome y hasta qué íbamos a comer. Tenía tantas ganas de que todo saliera bonito que probablemente me preocupé por cada pequeño detalle. Pero bastó con llegar, verte preciosa como siempre y tenerte frente a mí para darme cuenta de que, independientemente de cómo saliera todo, ya tenía lo más importante para disfrutar aquella cita: tu compañía. Fue una experiencia preciosa y me encantaría que el próximo año podamos repetir algo así, con una cita completamente romántica organizada por MU Mua. ¡Tenemos que hacerlo realidad!",
        "Y, por cierto, si algún día necesitamos distraer al enemigo, ya tenemos nuestra foto de FELIZ ANIVERSARIO. JAJAJA. Porque nosotros, desde el tercer mes, ya andábamos celebrando el año. Y es que, de alguna manera, siempre encontramos motivos para celebrar lo nuestro. Para nosotros, los tres meses siempre fueron importantes, y creo que eso dice mucho de cómo hemos vivido nuestra relación: disfrutando cada etapa, dándole valor a cada fecha y encontrando cualquier excusa para hacer de un día común algo especial.",
        "Pero ¿sabes qué es lo que más me gusta de recordar todas estas cosas? Que, detrás de cada fotografía, cada salida y cada plan improvisado, estamos nosotros. Dos jóvenes que simplemente querían disfrutar de sus días, conocer lugares, probar cosas ricas, hacer alguna que otra locura y, sobre todo, compartir la vida. Y qué bonito es darme cuenta de que, aunque esos días ya pasaron, la felicidad que sentí en ellos sigue acompañándome hasta hoy.",
        "Sigo siendo feliz contigo, sigo sintiéndome amado y sigo teniendo muchísimas ganas de vivir nuevas experiencias a tu lado. Porque no se trata únicamente de los lugares que visitamos o de las cosas que hacemos, sino de tenerte conmigo mientras descubrimos el mundo a nuestra manera. Me encanta que seas parte de mis aventuras y que, poco a poco, hayamos construido una historia llena de recuerdos que probablemente seguiremos contando entre risas dentro de muchos años.",
        "Y es que, amor, revivió el romanticismo. JAJAJA. Eres de lo mejor que me ha pasado en la vida y alguien a quien quiero cuidar muchísimo. Gracias por darme tantos motivos para estar alegre, por acompañarme en mis ocurrencias, por hacerme sentir tan querido y por inspirarme a ser alguien mejor cada día. Eres mi MOTOR Y MOTIVO, y quiero seguir demostrándote con acciones lo importante que eres para mí.",
        "Ojalá nunca nos falten los planes improvisados, los antojos repentinos, las bicicleteadas, las fotitos, las comelonas y esas ganas de salir a descubrir algún lugar nuevo. Ojalá sigamos encontrando motivos para escaparnos un ratito de la rutina y crear recuerdos que algún día volveremos a leer con una sonrisa. Porque, si algo tengo claro, es que todavía nos quedan muchísimas aventuras por vivir y no se me ocurre alguien con quien quisiera compartirlas más que contigo.",
        "Te amo hasta el infinito y más allá.",
      ],
      closing: "Con mucho cariño,",
      signature: "Upese ❤️",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-14/dia-14-foto_1.jpeg",
            alt: "Los dos bajo las luces, contra una tela rosa.",
            width: 720,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_2.jpeg",
            alt: "Frente a los arcos de flores iluminados.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_3.jpeg",
            alt: "Un beso en la mejilla, entre las luces del jardín.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_4.jpeg",
            alt: "Con el casco de bicicleta y la botella de agua.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_5.jpeg",
            alt: "Con el casco, junto a la bicicleta blanca.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_6.jpeg",
            alt: "La tarjetita de feliz aniversario en la mesa del Museo Larco.",
            width: 720,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_7.jpeg",
            alt: "Sentada a la mesa, con la chaqueta marrón.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_8.jpeg",
            alt: "Con el ramo de rosas, entre las buganvillas.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-14/dia-14-foto_9.jpeg",
            alt: "Los dos junto al muro de flores rojas, con el ramo.",
            width: 960,
            height: 1280,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "cena-romantica",
      },
    ],
  };
}

/** Día 15: la media rota y el cine en casa. */
function cartaQuince(letter: string, title: string): Surprise {
  return {
    id: "dia-15",
    day: 15,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi corazón:",
      paragraphs: [
        "Con esta, ya serían 15 cartas en las que hemos ido recordando distintos pasajes de nuestra historia; pequeños momentos que nos han permitido integrarnos, comprendernos y compartir esta corta, pero tan bonita vida que estamos construyendo juntos.",
        "Estoy seguro de que deben estar gustándote los cupones, porque cada uno representa una pequeña muestra del amor, cariño y respeto que te tengo. Todos están pensados a tu medida y, sobre todo, para que puedas disfrutarlos enteramente. Al igual que los sobres, cada carta intenta seguir una temática, un pequeño guion o una forma particular de comunicarte lo que pasa por mi cabeza y por mi corazón. Y créeme que detrás de cada escrito hay mucho de mí. Algunas veces los he escrito sonriendo, recordando lo felices que hemos sido; otras, con lágrimas en los ojos, entre la alegría y la nostalgia de volver a vivir mentalmente ciertos momentos.",
        "Porque, así como aquella media rota nos permite recordar una anécdota tan particular, existen muchísimos otros símbolos, objetos, lugares y situaciones que, de una u otra manera, nos transportan a momentos de nuestra historia. Me encanta pensar que hemos conseguido darle un significado especial a cosas que, para cualquier otra persona, podrían pasar completamente desapercibidas. Y creo que eso también es parte de lo bonito de lo nuestro: haber convertido pequeños detalles en recuerdos que siempre tendrán un lugar especial en nosotros.",
        "Yo, fiel a mis dramas, fiel a cumplir cualquiera de tus caprichos y, sobre todo, fiel a querer estar siempre a tu lado. Y es que encontrar a una compañera como tú en este mundo es como encontrar un oasis en medio del desierto; más complicado todavía, como encontrar una aguja en un pajar o, qué sé yo, encontrar un blanco en Chincha. Podría seguir con mis analogías, pero creo que ya entiendes a dónde quiero llegar. Encontrar a alguien con quien puedas compartir tu vida, sentirte cómodo, ser tú mismo y proyectar tantos sueños no es algo que suceda todos los días. Yo, por mi parte, siento que me gané la lotería al haber coincidido contigo.",
        "Estoy seguro de que ni tú ni yo habríamos imaginado todo lo que llegaríamos a construir juntos. Quizá nunca estuvo en nuestros planes, quizá simplemente coincidimos en el momento menos esperado, pero qué bonito es pensar que, entre tantas personas y tantos caminos posibles, terminamos encontrándonos. Y si algo tengo claro, es que no cambiaría esa casualidad por nada.",
        "Te amo muchísimo, mi amor, y estoy completamente convencido de que nos irá muy bien. Que seremos exitosos, que conseguiremos todo aquello que nos propongamos y que tendremos una vida muy bonita juntos. Lo digo con tanta seguridad porque he visto de lo que somos capaces cuando nos proponemos algo, porque confío en ti, en mí y en todo lo que podemos conseguir como equipo.",
        "Agradezco al universo, a los astros y a todas esas casualidades que tuvieron que ocurrir para cruzarme con una chica tan linda, preciosa, guapa, bella, inteligente y, sobre todo, tan humana. Me encanta descubrir esa parte de ti en las pequeñas cosas, especialmente cuando me cuentas cuánto amas a Misky y a Samy, tus hijos gatunos, y cómo serías capaz de hacer cualquier cosa por ellos. Cuando te escucho hablar de esa manera, puedo sentir cuánto amor tienes para dar. Y me gusta mucho saber que esa misma sensibilidad, esa capacidad de querer y cuidar tan profundamente, también forma parte de la persona de la que me enamoré.",
        "Ojalá nunca perdamos esa capacidad de encontrar algo especial en las cosas más pequeñas. Que sigamos acumulando anécdotas, objetos, fotografías y hasta medias rotas que algún día nos hagan sonreír al recordar todo lo que hemos vivido.",
        "Porque, al final, no quiero acordarme solamente de los grandes acontecimientos de nuestra historia. Quiero acordarme también de todas esas pequeñas tonterías que, sin darnos cuenta, terminaron convirtiéndose en parte de nuestra vida.",
        "Te amo muchísimo, mi corazón. Y qué suerte la mía de poder seguir escribiendo nuestra historia contigo.",
      ],
      closing: "Con mucho cariño,",
      signature: "Tu chofer.",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-15/dia-15-foto_1.jpg",
            alt: "Junto a la ventana, con la ciudad de noche.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-15/dia-15-foto_2.jpg",
            alt: "Con la bandeja del cine, canchita y dos vasos.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-15/dia-15-foto_3.jpg",
            alt: "Con la bandeja del cine, frente al afiche.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-15/dia-15-foto_4.jpg",
            alt: "La media blanca rota en la rodilla.",
            width: 3024,
            height: 4032,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "par-de-medias-navidad",
      },
    ],
  };
}

/** Día 16: horóscopos, el primer beso y el video. */
function cartaDieciseis(letter: string, title: string): Surprise {
  return {
    id: "dia-16",
    day: 16,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi vida.",
      paragraphs: [
        "Nunca me olvidaré de aquel día en el que buscaba hasta en los horóscopos alguna señal de compatibilidad entre nosotros, por más mínima que fuera. Y lo primero que me salió fue que nuestras peleas iban a ser titánicas JAJAJAJA. Me sorprendió bastante, pero creo que no llegaría a entenderlo del todo hasta el día de hoy.",
        "Leía mi parte y era prácticamente un calco de lo que soy. Decía que Leo era demasiado demostrativo, que me gustaba ser firme con mis emociones, que necesitaba sentir amor y que valoraba mucho la reciprocidad. Y, amor, JAJAJA, ¡era una descripción mía en toda regla! Luego leía la tuya y también te describía a la perfección. Hablaba de tu independencia, de esa forma tan tuya de pensar las cosas antes de demostrar lo que sientes, de lo reservada que puedes ser y de cómo tu manera de amar es dedicar tiempo de calidad a las personas que realmente quieres. Desde entonces me gustaba pensar que lo nuestro estaba escrito en alguna parte y que, tarde o temprano, íbamos a terminar juntos. Tú, tan con tus cosas y acostumbrada a hacerlas por tu cuenta, y yo, tan empeñado en querer ayudarte en todo.",
        "Y es que, amor, tú me gustabas desde mucho antes de nuestro primer beso del 03 de enero. Solo que nunca había tenido el atrevimiento de decírtelo. Recuerdo que, antes de darte ese beso, en mi cabeza solo había un pensamiento: «Bésala, es lo que tanto quieres y ya estás acá para hacerlo». Nunca había estado tan decidido a hacer algo ni había tenido tantas ganas de atreverme a vivir todo lo que quería. Y creo que ese atrevimiento terminó acompañándome durante toda nuestra relación, porque desde entonces no he dejado de querer vivir contigo todo tipo de aventuras, experiencias y momentos que nos permitan seguir construyendo nuestra historia.",
        "Al principio estabas acostumbrada a no depender de nadie, algo que siempre he admirado de ti, pero también quería demostrarte que no tenías por qué hacerlo todo sola. Recuerdo que, cuando me ofrecí a ayudarte por primera vez, sentiste algo diferente, como si no estuvieras acostumbrada a que alguien se entregara tanto por ti. Y es que, amor, ¿cómo no voy a darlo todo por ti si tú me entregaste tu corazoncito, tu tiempo y todas tus ganas de amarme?",
        "Eso sí, también recuerdo clarito cuando Capricornio decía que eras reservada con tus emociones, que te gustaba ir lento y poner tus filtros antes de dejar entrar a alguien. Y, amor, yo tuve que bajar de tercera a primera en mi caja de cambios, porque ir demasiado rápido te daba los mismos mareos que cuando vamos en taxi JAJAJAJA. Mil perdones por eso, mi amor. Poco a poco fui aprendiendo a bajar las revoluciones y a no sobreestimularte con tantas cosas a la vez. Había reglas como no hacer dos cosas en un mismo día porque ibas a explotar JAJAJA, y yo, firme con todas ellas, aprendiendo a disfrutar de cada pequeño pasito que dábamos.",
        "También recuerdo que, cuando todavía éramos salientes, yo ya quería hacer tres cosas en un mismo día, regalarte mil cositas y llenarte de detalles, mientras tú te morías de pena cada vez que te daba algo JAJAJA. Pero poco a poco fuimos encontrando nuestro ritmo y aprendiendo a disfrutar de esas muestras de cariño de una manera que nos hiciera sentir cómodos a los dos. Uno de esos momentos que nunca olvidaré fue cuando me permitiste invitarte el 14 de febrero. Yo estaba muriéndome de miedo, amor, pensando si alguien ya te habría invitado antes que yo y si llegaría tarde a mi oportunidad JAJAJA. Cuando finalmente pude hacerlo, te juro que regresé feliz a mi casa. Y unos días antes de San Valentín te dije que formalmente te iba a llegar un pedido, aunque en realidad te había dicho que iba a mandarte un cuarto de pollo a la brasa, cuando lo que realmente estaba preparando eran unas rosas para que fueras mi San Valentín JAJAJAJA. Qué nervios tenía, amor, y qué bonito recuerdo guardo de todo eso.",
        "Pero creo que uno de los momentos que más marcaron nuestra historia fue aquel 15 de febrero, cuando decidimos que queríamos seguir apostando por nosotros. Amor, desde ese día algo cambió en mí, como si finalmente tuviera la certeza de que quería vivir todo contigo. Mis ganas de conquistarte se hicieron aún más grandes, mi ilusión por cada pequeño momento aumentó y comencé a imaginar todo lo bonito que podríamos llegar a construir juntos. Ya no era solo aquel chico que llevaba tiempo queriendo besarte, sino alguien que quería ganarse tu corazón por completo y demostrarte día a día cuánto quería estar a tu lado. Y así llegamos al 3 de marzo, cuando finalmente me atreví a pedirte que fueras mi enamorada. Qué bonito es recordar que todo comenzó con esas ganas de intentarlo y terminó convirtiéndose en una de las cosas más lindas de mi vida: tenerte conmigo.",
        "Y vaya que tuvimos nuestras aventuras durante esa etapa. Recuerdo todas esas ocasiones en las que tenía que esperarte en la esquinita porque no querías que tus papás vieran quién te recogía, o aquella vez en que tu hermano salió a buscar el carro que venía por ti JAJAJAJA. Qué de cosas hemos pasado, amor, y qué bonito es mirar atrás y darnos cuenta de cómo fuimos superando cada una de esas etapas hasta terminar compartiendo una tardecita de almuerzo con toda tu familia. Agradezco muchísimo la confianza que me has dado, el espacio que me has permitido ocupar en tu vida y todas las cosas tan lindas que hemos vivido juntos.",
        "Y es que, desde el primer día, me sentí tan cómodo entre tus brazos, tan cautivado por lo ricos que son tus labios y por esa sensación tan bonita de tenerte cerquita. Muchas veces sueño con aquel 3, cuando éramos solo nosotros dos, besándonos en una esquina como si no existiera un mañana. Me encantaría volver un día a ese lugar y revivir nuestro primer beso, recordar cómo empezó todo y sentir nuevamente esas cosquillitas que me hacías sentir. Aunque estoy seguro de que, si volviera a pasar, terminaría enamorándome de ti exactamente de la misma manera.",
      ],
      closing: "Con todo el inmenso amor del mundo,",
      signature: "Tu amor amor amor.",
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-16/dia-16-video.mp4", aspectRatio: 9 / 16 },
      },
      {
        kind: "regalo",
        giftId: "lego-wall-e-y-eve",
      },
    ],
  };
}

/** Día 17: las cartas de tarot y el picnic al atardecer. */
function cartaDiecisiete(letter: string, title: string): Surprise {
  return {
    id: "dia-17",
    day: 17,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi Vivi.",
      paragraphs: [
        "Cuando me comentaste que este mundo siempre te había gustado, en mi mente solo estaba la forma en la que podía ir poco a poco acercándome a él para compartirlo contigo. Era algo completamente desconocido para mí y, hasta cierto punto, me daba un poquito de miedo, porque siempre lo había relacionado con las magias oscuras y todo aquello que no terminaba de comprender.",
        "Por eso comencé a averiguar cuáles serían las cartas indicadas para principiantes. Sin embargo, todas las que encontraba eran muy distintas a las que habíamos visto aquel día en Crisol, y eso me llenaba de dudas sobre si realmente sería buena idea regalártelas. Así que decidí ir hasta el centro de Lima para buscar un poquito más de información y, felizmente, encontré a una persona que sabía bastante del tema. Me recomendó unas cartas ideales para comenzar, junto con su manual, y en ese momento sentí que había encontrado el regalo perfecto para ti.",
        "Lo curioso es que, cuando te las regalé, jamás imaginé que terminaríamos adentrándonos juntos en un mundo tan interesante. Poco a poco fuimos descubriendo que cada carta tenía su propio significado y que, de alguna manera, parecía conectarse con muchas de las cosas que estábamos viviendo. Me resulta increíble que algo que al principio era completamente desconocido para mí terminara despertando tanta curiosidad, y que incluso algunas de sus interpretaciones parecieran describir tan bien nuestro presente.",
        "Quizá lo más bonito de todo esto sea que, entre cartas, interpretaciones y un poquito de azar, terminamos encontrando nuevas formas de conversar sobre nosotros, sobre lo que vivimos y hasta sobre aquello que imaginamos para nuestro futuro. Me encanta haber podido descubrir este mundo de tu mano y que algo que tanto te gustaba se haya convertido también en una experiencia que podemos compartir.",
        "Y así fue como, poquito a poquito, te convertiste en una brujita todavía más interesante, capaz de leer las cartas y sorprenderme con todo lo que tienen por contar. ¡Felicitaciones, mi amor! Espero que sigamos descubriendo juntos muchísimas cosas más, incluso aquellas que todavía no sabemos que nos esperan.",
      ],
      closing: "Con mucho cariño,",
      signature: "Tu amorcito.",
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-17/dia-17-video.mp4", aspectRatio: 9 / 16 },
      },
      {
        kind: "regalo",
        giftId: "picnic-al-atardecer",
      },
    ],
  };
}

/** Día 18: los recuerdos y la blusa. */
function cartaDieciocho(letter: string, title: string): Surprise {
  return {
    id: "dia-18",
    day: 18,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi bebé.",
      paragraphs: [
        "Cuando comencé a escribir estas cartas, nunca imaginé lo fantástico que sería volver a recorrer nuestra historia, ni lo mágico que resultaría enredarme en cada recuerdo, abrazarlo como si hubiera sucedido ayer y volver a sentir todo aquello que vivimos. Es increíble ver cómo, de mes en mes, fuimos cambiando, afianzándonos y aprendiendo a comprendernos cada vez mejor. Ver nuestros videos, recordar cada momento y descubrir cuánto hemos crecido juntos me hace sentir que estamos construyendo algo realmente bonito.",
        "Si alguna vez alguien me preguntara si volvería a vivir todo lo que hemos pasado a tu lado, mi respuesta sería que sí, mil y una veces, y todas las que fueran necesarias. Porque sé que, después de cada aventura, cada aprendizaje y cada pequeño momento que nos ha traído hasta aquí, seguiremos estando nosotros dos, juntos, felices, abrazados y besándonos en cualquier parte del mundo. Y creo que esa es una de las cosas más bonitas de nuestra historia: saber que, sin importar todo lo que tengamos que recorrer, siempre quiero que seas tú quien esté a mi lado.",
        "Agradezco muchísimo la manera en que te has abierto conmigo. Al principio, eras una persona bastante reservada con sus sentimientos, alguien que poco a poco me iba dejando conocer cada parte de sí misma. Desde el comienzo, yo quería conocerte por completo, descubrir cada detalle de ti, entender tu forma de sentir y todo aquello que te hace ser quien eres. Pero también aprendí que el amor no consiste en apresurar las cosas, sino en saber dar espacio, tener paciencia y permitir que ambos caminemos de la mano, descubriéndonos a nuestro propio ritmo.",
        "Y hoy, mirando todo lo que hemos construido, me siento tan feliz de estar a tu lado. Porque cuando pienso en mis planes, en las cosas que quiero conseguir y en la vida que me gustaría construir, inevitablemente estás tú. Quiero crecer contigo, construir contigo, salir adelante contigo y celebrar cada pequeño y gran logro que nos espere. No quiero que nuestra historia se quede solamente en estos recuerdos tan bonitos que hoy puedo escribirte, sino que sigamos creando muchísimos más, de esos que algún día volveremos a abrazar como si hubieran sucedido ayer.",
        "Gracias por confiar en mí, por permitirme conocerte cada vez más y por hacerme parte de tu vida. Gracias por cada momento que hemos convertido en un recuerdo y por todos los que todavía nos esperan.",
        "Te amo muchísimo, mi bebé, de aquí hasta la luna, ida y vuelta cien veces. Y si alguna vez tenemos que volver a empezar nuestra historia, elegiría vivirla contigo una y otra vez.",
      ],
      closing: "Con todo mi cariño y amor",
      signature: "S.A.R.M",
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-18/dia-18-video.mp4", aspectRatio: 9 / 16 },
      },
      {
        kind: "regalo",
        giftId: "blusa-de-hym",
      },
    ],
  };
}

/** Día 19: el cartel de jale y empuje, y Portal 1. */
function cartaDiecinueve(letter: string, title: string): Surprise {
  return {
    id: "dia-19",
    day: 19,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi persona favorita.",
      paragraphs: [
        "Llegamos a esta carta, la del jale y empuje. Muy chistosita, mi amor. JAJAJAJA. Demasiado chistoso aquel momento en el que me dijiste: «Creo que deberían haber los carteles más grandes». JAJAJAJA, te odio.",
        "Pero, gracias a eso, ahora cada vez que veo un cartel de empuje, jale, pull o push, en un Tambo, establecimiento o cualquier otro lugar, me recuerdo exactamente de aquel momento. Y es que, desde entonces, yo, picón como siempre, nunca más dejé de leer los carteles de las puertas para abrírtelas, ni tampoco dejé de intentar ser lo caballeroso de siempre.",
        "Me encanta abrirte las puertas y darte siempre la prioridad, aunque a veces no me ponga exactamente en medio de todo como debería. JAJAJAJA. Pero bueno, al menos lo intento, mi amor. Y es que quiero cuidarte hasta en esas pequeñas cosas, como cuando te pongo del lado contrario de la pista por si pasa algo y tener la oportunidad de tirarme a salvar tu vida de un veneco. JAJAJAJA.",
        "También me acuerdo de aquella anécdota que me contaste, cuando tu mamá te dijo que no estabas conmigo porque sí tenía que abrirte las puertas y hacer todas esas cositas. JAJAJAJA. Me hizo muchísima gracia, mi amor, porque creo que es justamente algo que me nace hacer contigo. Me pongo bien atento con todo, y aunque a veces me gane la emoción o no me dé cuenta de alguna cosita, siempre intento estar pendiente de ti y de cómo puedo hacerte sentir más querida.",
        "Y es que también son cositas como darme cuenta y servirte tu gaseosita, aunque hay veces en las que te me adelantas y la abres tú, pero yo, muy cortésmente, te robo tu gaseosa y te sirvo. JAJAJAJA. Pero bueno, son cositas, mi amor, y siento que voy mejorando cada vez. Ahora sí me fijo cuando el nivel de tu gaseosa va bajando y me adelanto a servirte para que siempre tengas agüita.",
        "Me gusta estar atento a si tienes ganas de tomar agüita, de comer alguito o simplemente de algún antojito. Sé perfectamente que te gustan tus gomitas, que tienes debilidad por los brownies y los blondies, aunque entre esos dos hay uno que definitivamente se lleva tu corazón. JAJAJA. Y me encanta ir aprendiendo esas pequeñas cosas de ti, conocer tus gustos, tus antojos y todas esas cositas que te hacen ser mi Vivi.",
        "Al final, me parece increíble cómo una tontería tan pequeña puede convertirse en un recuerdo que nos acompaña a todas partes. Ahora, cada cartel de jale y empuje me recuerda a ti, a nuestras bromas y a esas pequeñas costumbres que van naciendo sin darnos cuenta. Y, aunque seguramente tú solo querías que los carteles fueran más grandes, terminaste consiguiendo que yo nunca más dejara de fijarme en ellos.",
        "Porque cuidarte también es eso, mi amor, estar atento a esos pequeños detalles que quizás parecen insignificantes, pero que para mí son otra manera de demostrarte cuánto te amo. Quiero seguir aprendiendo a cuidarte, a conocerte y a hacer que cada día te sientas más querida. Y aunque todavía tenga muchas cositas por mejorar, quiero que sepas que me encanta intentarlo contigo.",
        "Te amo mucho, mi amor.",
      ],
      closing: "Con mucho amor y picardia,",
      signature: "El que no sabe leer \"jale y empuje\".",
    },
    extras: [
      {
        kind: "video",
        video: { path: "dia-19/dia-19-video.mp4", aspectRatio: 9 / 16 },
      },
      {
        kind: "regalo",
        giftId: "portal-1",
      },
    ],
  };
}

/** Día 20: los carritos de Hot Wheels y la noche de cine. */
function cartaVeinte(letter: string, title: string): Surprise {
  return {
    id: "dia-20",
    day: 20,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, amor de mi vida:",
      paragraphs: [
        "Desde tu llegada han pasado cosas muy asombrosas en mi vida. Has conseguido que muchas cosas que antes parecían simples o cotidianas adquieran un significado especial, desde ciertos días del calendario hasta las pequeñas actividades que compartimos en nuestro día a día. Hoy, por ejemplo, es importantísimo el día de las hamburguesas, porque tenemos la bonita costumbre de celebrarlo comiéndonos unas, así como también todas esas fechas que poco a poco se han convertido en parte de nuestra historia.",
        "Me encanta que podamos celebrar estas pequeñas cosas, que les demos importancia y que te animes junto a mí a ser detallista con cada una de ellas. Creo que eso es algo muy bonito de nosotros, porque no necesitamos grandes ocasiones para encontrar motivos para disfrutar juntos. Aprecio muchísimo todo lo que haces por mí, la ilusión con la que compartes mis ocurrencias y la manera en la que también consigues que las tuyas se conviertan en algo especial para mí. Te amo mucho, mi amor, y me gustaría darte un pedacito de mi corazón para que puedas llevarme contigo a todos lados.",
        "Y es que, cuando estoy en algún lugar y no te encuentro a mi ladito, mi mente inevitablemente te imagina acompañándome. Pienso en cómo sería disfrutar contigo de ese instante, compartir alguna ocurrencia o simplemente tenerte cerca mientras hacemos cualquier cosa. Me hace mucha ilusión darme cuenta de que, incluso cuando no estamos juntos, encuentro pequeñas maneras de sentirte presente. Es como si una parte de ti siempre me acompañara y otra de mí estuviera esperando el momento de volver a encontrarte.",
        "Así como los carritos de Hot Wheels tomaron relevancia en nuestras vidas, también lo hicieron las Barbies y las muñecas de Monster High. Y te prometo, mi amor, que el año entrante te compraré una de ellas. De eso no tengas ninguna duda, porque realmente me emociona muchísimo la idea de regalártelas y darte la oportunidad de reencontrarte con esa Vivi chiquita que todavía llevas dentro. Me encanta pensar que podemos compartir nuestros gustos de la infancia, descubrir esas pequeñas ilusiones que nos acompañaron mientras crecíamos y darnos el permiso de volver a disfrutar de ellas sin importar cuántos años hayan pasado.",
        "Porque para mí no son tonterías, ni mucho menos cosas sin importancia. Son pequeños detalles que nos permiten traer un poquito de nostalgia al presente, recordar aquello que alguna vez nos hizo felices y volver a experimentar esa emoción tan bonita de recibir algo que deseábamos mucho. Me parece precioso que podamos compartir estas cosas y que, en medio de nuestras vidas de adultos, también encontremos un espacio para jugar, emocionarnos y disfrutar como esos niños que alguna vez fuimos.",
        "Por esas y muchas cosas más, me gustaría conocerte por completo, descubrir cada uno de tus gustos, tus pequeñas ilusiones y todas esas cosas que te hacen feliz, incluso aquellas que quizá no siempre te animas a contarme. Quiero tener la oportunidad de engreírte, sorprenderte y acompañarte en cada una de esas pequeñas cosas que hacen que tus ojitos brillen de emoción. Porque conocerte también significa aprender a querer cada una de tus versiones, a la Vivi de hoy, a la que fuiste de pequeña y a todas las que todavía están por venir.",
        "Por hoy y siempre, quiero tratarte como la reina que eres y que mereces ser, recordarte que tus gustos y tus ilusiones tienen un lugar muy especial en mi corazón y que nunca tendrás que dejar de emocionarte por las pequeñas cosas. Me hace feliz poder compartir esta vida contigo y descubrir que, a tu lado, hasta los detalles más sencillos pueden convertirse en recuerdos preciosos.",
      ],
      closing: "Con todo el esmero del mundo",
      signature: "Tu chiquito.",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-20/dia-20.jpg",
            alt: "Sentada en la cama, con la casaca roja y el control.",
            width: 955,
            height: 1273,
          },
        ],
      },
      {
        kind: "regalo",
        giftId: "noche-de-cine-en-casa",
      },
    ],
  };
}

/** Día 21: las Barbies. El último video es el que no había mostrado. */
function cartaVeintiuno(letter: string, title: string): Surprise {
  return {
    id: "dia-21",
    day: 21,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi chinita.",
      paragraphs: [
        "Sé que así te llama tu familia, pero a mí me hacía mucha ilusión decírtelo alguna vez, y qué mejor que hacerlo en una carta. Este escrito tendrá un tono un poquito más sensible, porque quiero volver a recordar aquel día en el que me contaste sobre la colección de Barbies que tenías cuando eras niña y cómo, con el tiempo, aquellas muñequitas fueron desapareciendo de tu alcance.",
        "Me acuerdo de la emoción con la que me contabas aquella historia. Bastó escucharte para que naciera en mí la ilusión de ir al mall y comprarte unas cuantas. Recuerdo que, hasta ese momento, a ti todavía te daba muchísima pena recibir regalos de mi parte, así que tenía que ingeniármelas de mil maneras para convencerte de que los aceptaras. Increíbles fueron mis tácticas de convencimiento que, al pasar de las horas, nosotros ya nos encontrábamos en el Real Plaza de Salaverry, recorriendo diferentes tiendas en busca de las Barbies ideales para ti, mi corazón.",
        "Buscamos de todo, desde las Bratz hasta un juego completo para armar tu pulsera. Y, siendo completamente sincero, yo nunca había buscado una Barbie en mi vida. Tampoco había tenido la oportunidad de adentrarme en ese mundo, porque realmente nunca había tenido un motivo para hacerlo. Pero esta vez era diferente. No había regalado algo así anteriormente y me hacía muchísima ilusión poder darte una pequeña felicidad, de esas que se quedan guardadas en el corazón.",
        "Recuerdo que teníamos nuestra propia lista de Barbies que nos convenía comprar y, entre ellas, también encontramos una edición especial de RBD que te encantó muchísimo. Aquel día me hizo darme cuenta de varias cosas. La primera, que no somos tan diferentes cuando se trata de encontrar en las cosas materiales una manera de reencontrarnos con nuestro niño interior. La segunda, que genuinamente me nacía regalarte cada Barbie, cada transformación y cada versión diferente que encontráramos en las estanterías. Si hubiera sido posible, te habría comprado todas, porque me hacía feliz verte ilusionada con cada una. Y la tercera, que no importa el regalo, el objeto o cuánto esfuerzo haya detrás, tú siempre encuentras una manera de agradecerlo y valorar el cariño con el que te lo doy.",
        "Y si me agarras sensible, Vivi, mi amor, yo trabajaría para regalarte una Barbie cada mes hasta que consigamos igualar aquella colección que tuviste cuando eras niña. No sabes cuánto me gustaría poder devolverte, poquito a poquito, todas esas pequeñas alegrías que alguna vez tuviste y que, por alguna razón, ya no están contigo.",
        "Definitivamente, es increíble conocer en la intimidad aquellas cosas que nos hacen sentir pequeños, que nos devuelven a nuestra infancia y que nos hacen felices sin tener miedo de ser juzgados. Poder compartirlas contigo es algo que valoro muchísimo, porque significa que podemos ser auténticamente nosotros, sin tener que esconder aquellas partes de nuestra historia que nos hacen sentir vulnerables.",
        "Y eso es algo muy importante en nuestra relación. Para mí, nunca dejarás de ser mi niña, aquella a la que quiero consentir siempre que pueda, a la que quiero cuidar y a la que deseo ver feliz. No porque crea que no puedes con las cosas por tu cuenta, sino porque me nace acompañarte, hacerte sentir querida y recordarte que no tienes que cargar con todo tú sola.",
        "Sé que en la vida habrá días buenos y también días malos, momentos en los que todo nos salga bien y otros en los que tengamos que sentarnos a resolver las cosas con paciencia. Pero algo que me encanta de ti es que, cuando se trata de nosotros, siempre encuentro esa disposición de querer solucionar las cosas y seguir construyendo juntos.",
        "Eres demasiado inteligente, mi amor. Cuando te digo de broma que mereces los dos títulos, es porque sinceramente lo pienso. Tus conocimientos, tu capacidad y la manera en la que te desenvuelves me sorprenden muchísimo. Estás realmente preparada para tantas cosas que, a veces, me quedo admirándote sin que te des cuenta. Me declaro oficialmente tu mayor fan y admirador. Incluso podría fundar tu club de fans, donde seríamos tres integrantes: yo, Misky y Samy. Y estoy convencido de que ambos gatitos también estarían encantados de tener una mamá tan maravillosa.",
        "Volviendo a aquel día de las Barbies, recuerdo que llegamos volando a tu casita para abrirlas y grabar uno de nuestros primeros intentos de convertirnos en Youtubers o Tiktokers, haciendo nuestro propio unboxing. JAJAJAJA. Y, sinceramente, creo que estuvimos a la altura. Te encantaron tus muñequitas y yo era un hombre completamente feliz por habértelas regalado.",
        "Porque, amor, nunca se trató del precio, sino de las ganas que tenía de darte un ratito de felicidad, de ayudarte a desconectarte temporalmente de aquellos problemas que pasaban por tu cabeza y de regalarte un momento en el que simplemente pudieras disfrutar. Y, de alguna manera, también era algo que necesitaba yo. Verte feliz, compartir esa emoción y disfrutar de aquellas pequeñas cosas contigo me hacía muchísimo bien.",
        "Estoy viviendo los mejores meses de mi vida y no tengo ni una sola duda de ello. Porque cuando te digo que eres el amor de mi vida, realmente eres ese amor que me da vida. Eres esa persona con la que las cosas más sencillas adquieren un significado especial y con la que puedo encontrar felicidad en momentos que, antes de conocerte, probablemente habrían pasado desapercibidos.",
        "Ese mismo día también cocinamos juntos por primera vez e hicimos un fettuccine al Alfredo que, hasta el día de hoy, sigue siendo el mejor fettuccine que he probado en mi vida. Y siendo completamente objetivo, claro está. JAJAJAJA.",
        "Todo se sentía como magia. Preparar cositas, estar en tu cocina ayudándote y compartir aquel momento contigo me resultaba tan natural que parecía algo que ya había vivido en una vida pasada. No sé cómo explicarlo, pero estar ahí, haciendo algo tan cotidiano contigo, me hacía sentir demasiado bien. Fue uno de esos momentos en los que me di cuenta de que me gustaría cocinarte todas las veces que pueda, siempre que tú quieras, y seguir creando recuerdos a partir de cosas tan sencillas como preparar nuestra comida.",
        "Ese mismo día también nos comimos un maki grandazo, un maki dragón, que a mi gusto fue demasiado invasivo. Meterme semejante cantidad de sushi a la boca no fue precisamente mi experiencia culinaria favorita. JAJAJAJA. Pero, en fin, lo importante fue la compañía, las anécdotas y todo lo que nos llevamos de aquel momento. Porque, al final, hasta las comidas que no me gustan tanto terminan convirtiéndose en recuerdos bonitos cuando las comparto contigo.",
        "Y creo que eso es lo más lindo de todo esto. Cuando te regalo una Barbie, no solo eres feliz tú por traer al presente un ratito a la Vivi chiquita, sino que también me veo reflejado en ti. Puedo reconocer en tu emoción aquella felicidad que yo mismo sentía de niño cuando recibía algo que me hacía muchísima ilusión.",
        "Es como si, de alguna manera, pudiéramos compartir nuestras infancias desde el presente. Tú me muestras aquellas cosas que te hacían feliz y yo encuentro en ellas una parte de mí. Por eso me gustan tanto estos regalos, porque no son solamente muñequitas o carritos, sino pequeñas formas de conocernos mejor y de entender qué cosas nos hicieron ser quienes somos hoy.",
        "Así como cuando me regalaste mis Hot Wheels para el día de los Hot Wheels, que hasta ahora amo muchísimo y tengo separados de todos los demás porque son demasiado especiales para mí. Aquel regalo también significó muchísimo, porque no solo me diste unos carritos, sino que me hiciste sentir nuevamente aquella ilusión de cuando era pequeño.",
        "Y sé que ese día fui el peor hombre del mundo y terminé hiriendo tus sentimientos. Sé que con el tiempo lo hemos superado y que te pedí las disculpas correspondientes, pero hay un video que nunca te mostré porque no quería que aquello terminara convirtiéndose en una bola de nieve cada vez más grande. Preferí guardarlo y no alimentar algo que ya nos había hecho sentir mal.",
        "Pero quiero que sepas que, más allá de ese momento, tus regalos son demasiado especiales para mí. Los guardo con mucho cariño porque vienen de ti, porque sé el esfuerzo y la ilusión que hay detrás y porque me recuerdan que también tengo a alguien que quiere consentirme, que se preocupa por mis pequeñas alegrías y que encuentra en mi niño interior una parte de mí que merece ser querida.",
        "Y para cerrar este sobre quiero decirte algo desde el fondo de mi corazón: nunca dejaré de regalarte tus Barbies mientras sigan haciéndote feliz. Quiero que juntos podamos superar aquella colección que tuviste de niña y que, poquito a poquito, podamos llenar nuevamente ese espacio con muñequitas, recuerdos y momentos que sean nuestros.",
        "Te prometo que seguiré buscando esas Barbies que te ilusionan, que escucharé con atención cada historia que me cuentes sobre ellas y que siempre encontraré una manera de hacerte sonreír cuando vea algo que me recuerde a ti.",
        "Porque, mi chinita, no importa cuántos años pasen, siempre habrá una parte de ti que merecerá volver a sentirse pequeña, ilusionada y feliz.",
        "Y yo quiero ser esa persona que te acompañe en cada una de esas pequeñas felicidades.",
      ],
      closing: "Te amo muchísimo, mi Vivi. ❤️",
      signature: "Sebitas",
    },
    extras: [
      { kind: "video", video: { path: "dia-21/dia-21-video-1.mp4", aspectRatio: 3 / 4 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-2.mp4", aspectRatio: 9 / 16 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-3.mp4", aspectRatio: 9 / 16 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-4.mp4", aspectRatio: 9 / 16 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-5.mp4", aspectRatio: 3 / 4 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-6.mp4", aspectRatio: 3 / 4 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-7.mp4", aspectRatio: 3 / 4 } },
      { kind: "video", video: { path: "dia-21/dia-21-video-8.mp4", aspectRatio: 16 / 9 } },
      { kind: "regalo", giftId: "blondie-y-brownie-mariate" },
    ],
  };
}

/** Día 22: ASUUUU, Cajamarca y la suerte de tenerla. */
function cartaVeintidos(letter: string, title: string): Surprise {
  return {
    id: "dia-22",
    day: 22,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi corazoncito.",
      paragraphs: [
        "ASUUUUUUUUUU, CLARUUUUUUUU. ¿Cómo es posible que modismos como esos se hayan vuelto tan perfectos e ideales para nuestro día a día? Los integro tanto en mi vida que terminan convirtiéndose en pequeñas expresiones mágicas, y es imposible no acordarme de Cajamarca cada vez que los digo. Pero, sobre todo, es imposible no acordarme de ti, porque son esas pequeñas cosas tuyas las que hacen que tu esencia se quede conmigo incluso cuando no estás cerquita.",
        "Hay muchísimas cosas que admiro de ti, mi amor, y una de ellas es tu firmeza, esa seguridad tan bonita que tienes para decir las cosas, defender tus ideas y desenvolverte en la vida. Estás preparadísima para afrontar lo que venga, eres demasiado inteligente, creativa, despierta y hábil. De verdad, tienes una capacidad increíble para resolver las cosas por ti misma. Eres autodidacta, curiosa y capaz de aprender sin necesidad de que alguien tenga que estar detrás de ti explicándote cada paso. ASUUUU, qué mujer tan admirable. Es una suerte enorme tenerte y poder conocer de cerca a una persona con tantas cualidades como tú.",
        "Y es que tienes una personalidad que hace que sea demasiado fácil quererte. Eres tan linda conmigo que me siento amado en todos los lenguajes posibles, y eso me hace sentir tan, pero tan amado. Nunca antes me había sentido así, ni tampoco había amado tan profundamente a alguien. Tienes esa manera tan especial de hacerme sentir querido, de transmitirme ternura y de demostrarme que el amor también puede sentirse en las pequeñas cosas del día a día.",
        "Pero, por supuesto, no puedo dejar de hablar de tu personalidad tan chistosa. JAJAJAJAJA. Tienes unas ocurrencias acompañadas de unos gestos que me hacen reír demasiado. Tengo que admitir, imbatiblemente, que eres la persona con los chistes más chistosos y que más me hace reír hasta no poder más. Me encanta esa chispa que tienes, esa espontaneidad y esa manera tan tuya de convertir cualquier momento en algo divertido. Nunca pierdas esa esencia, mi amor, porque es una de las tantas cosas que te hacen tan especial.",
        "También me encanta lo inteligente que eres en absolutamente todo. Cuando jugamos, cuando tomas decisiones, cuando analizas las cosas o cuando me cuentas tus ideas, siempre termino admirando esa capacidad que tienes para pensar y desenvolverte. Y me encanta que me consultes las cosas, porque me hace sentir que mi opinión tiene un lugarcito en tu vida, aunque tú seas perfectamente capaz de resolverlo todo por tu cuenta. Eres esa persona cuya opinión también necesito escuchar cuando tengo algo importante en mente, porque confío muchísimo en tu criterio.",
        "Y ASUUUU, qué bonita voz tienes, mi amor. Me encanta cuando me hablas tiernamente, cuando me cuentas tus cosas y cuando simplemente te escucho hablar. Tu voz es tan melodiosa, linda, preciosa y perfecta que podría escucharla toda la vida, en esta y en todas las vidas que existan. De verdad, si yo hubiera sido ciego, me habría enamorado únicamente de tu voz, porque tiene una dulzura que me atraparía incluso sin haber podido contemplar toda la belleza que también tienes por fuera.",
        "Me encanta cuando me dices «CLARUUUUUU» con los ojitos bien abiertos, afirmando lo que dices y dándole ese énfasis tan tuyo. JAJAJAJA. Es que de verdad me haces acordar inmediatamente a ti, mi amor. Hay expresiones que terminan siendo tan tuyas que basta escucharlas una sola vez para que aparezcas en mi mente, y esa es definitivamente una de ellas.",
        "Y qué bonita es también tu manera de narrar las cosas. Eres tan, pero tan nítida al contar una historia que es imposible no quedarse pegado a tu relato. Me encanta escucharte conectar palabra con palabra, desarrollar una idea y luego darme un ejemplo para que pueda entenderlo todo perfectamente. Si pudiera, te pediría que narraras todas y cada una de nuestras historias y las tuviera grabadas en un MP3, para que cada vez que quisiera retroceder un momentito en el tiempo pudiera escucharlas directamente de la protagonista de esta linda historia. ASUUUU, qué privilegio sería poder volver a escuchar cada anécdota en tu voz.",
        "Y hablando de tu voz, me encanta cuando me dices «amor», porque es tan único que venga de ti. Escuchar esa palabra pronunciada por tu vocecita tiene algo que me derrite completamente. Y cuando me dices «amor, amor, amor» porque quieres que te haga caso en algo, JAJAJAJA, me da una ternura enorme. Pero cuando le aumentas un artículo y me dices «mi amor», definitivamente me dan ganas de bajarte el mundo entero, con todo y estrellas, constelaciones, multiversos y cualquier cosa que exista en él. Porque qué bonito es que una palabra tan sencilla pueda sentirse tan especial cuando viene de alguien como tú.",
        "Nunca dejes de ser tan tierna, tan linda y tan chistosa conmigo, mi amor. Porque esas pequeñas cosas tuyas son como el carbón, la energía y el impulso de este corazoncito. Siempre conserva esa ternura que te caracteriza, porque eres un amor de persona, alguien demasiado fácil de querer. Para mí fue muy fácil enamorarme de ti, porque confié ciegamente en tu persona. Y, para que te hagas una idea, me quité el chaleco antibalas en pleno Callao. JAJAJAJAJA. Mira que eso ya es decir bastante. Pero es que contigo encontré esa tranquilidad de poder confiar, de sentirme querido y de saber que estoy junto a una persona maravillosa.",
        "Y, por supuesto, no puedo dejar de mencionar Cajamarca. Me encanta su comida, su día a día, sus tiendas, sus calles, su arquitectura y hasta sus noches. Me gusta muchísimo conocer ese lugar que forma parte de ti, descubrir sus rinconcitos y disfrutar de todo lo que tiene para ofrecerme. Pero, siendo completamente sincero, nada de eso tendría el mismo sentido sin mi Vivi, porque eres tú quien le da alegría a todos esos escenarios. Sin ti, muchas de esas cosas simplemente no tendrían la misma vida para mí. Y es que Vivi le da vida a Cajamarca.",
        "También he aprendido muchísimo de ti, especialmente de tu manera de ver a los animalitos de la calle. Tu sensibilidad, tu consideración y esa forma tan bonita que tienes de mirar a los seres que muchas veces pasan desapercibidos me han enseñado a ser más humano. Y eso es algo que admiro muchísimo de ti, porque no solo eres una persona inteligente, hábil y preparada para la vida, sino también alguien con un corazón precioso.",
        "ASUUUUUU, mi amor, qué suerte la mía de tenerte. Qué suerte la de poder conocer todas estas facetas tuyas, de escuchar tus ocurrencias, de admirar tu inteligencia, de enamorarme de tu voz y de descubrir cada día nuevas razones para quererte.",
        "Eres una mujer increíble, mi Vivi, y espero que nunca dejes de reconocerlo.",
      ],
      closing: "Te amo eternamente, ahora y siempre. ❤️",
      signature: "Tu empleado favorito y único.",
    },
    extras: [
      { kind: "video", video: { path: "dia-22/dia-22-video.mp4", aspectRatio: 464 / 832 } },
      { kind: "regalo", giftId: "noche-de-makis-iro" },
    ],
  };
}

/** Día 23: por qué me enamoré de ti. */
function cartaVeintitres(letter: string, title: string): Surprise {
  return {
    id: "dia-23",
    day: 23,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Hola, mi cielito.",
      paragraphs: [
        "¿Alguna vez te has puesto a pensar por qué nos suceden ciertas cosas? ¿Por qué nos gusta tanto una canción, por qué encontramos fascinante algo que para los demás puede resultar insignificante o por qué, entre tantas personas en el mundo, terminamos sintiendo algo tan especial por alguien? Siempre me ha parecido curiosa esa necesidad que tenemos de encontrarle una explicación a todo, de buscar respuestas a las preguntas que se nos ocurren y de intentar comprender aquello que nos sorprende. Y hoy quiero hacerme una de esas preguntas que, aunque parece sencilla, tiene una respuesta que me resulta muchísimo más bonita de lo que imaginaba: ¿por qué me enamoré de ti?",
        "Si lo pienso detenidamente, creo que todo comenzó mucho antes de que fuéramos pareja. Desde que te conocí, siempre tuvimos una química preciosa. Las miradas, los chistes, las ganas de hacerte reír y esa confianza que nos permitía disfrutar tanto de nuestra compañía. Era increíble que bastaran unos cuantos minutos para que termináramos riéndonos de cualquier tontería, haciendo bromas o disfrutando de esos pequeños momentos que, sin darnos cuenta, nos iban acercando cada vez más. Quizá por mi parte había un poquito de pena, pero nunca había sido tan atrevido como para encararte y decirte que quería algo contigo. Y es que, ¿cómo iba a desperdiciar una conexión tan bonita? No podía ser posible que, teniendo tanta química, nos quedáramos simplemente con las ganas de descubrir qué podía pasar entre nosotros.",
        "Y si hay un recuerdo que me ayuda a entenderlo, definitivamente es aquel 3 de enero de 2026. Bailábamos cumbia, pop, reggaetón y tantas otras canciones, pero aquella noche había algo diferente en mí. Cuando bailaba contigo sentía que estaba con mi pareja de baile ideal, que no podía sentirme mejor y que no había nadie con quien hubiera disfrutado tanto de ese momento. Y no era solamente por lo bien que bailábamos juntos, sino también por lo linda que eras, por esa forma tan única, divertida y disfrutable que tenías de hacerlo. Era imposible no sentir algo especial. Y entonces llegó aquel beso que llevaba tanto tiempo queriendo darte, ese beso que no podía seguir guardándome, aunque las voces en mi cabeza me recordaran que, si lo hacía, quizá nuestra amistad nunca volvería a ser la misma. Pero ¿sabes qué? A veces hay cosas que uno simplemente necesita descubrir, y yo necesitaba descubrir qué podía significar tenerte de una manera todavía más bonita en mi vida.",
        "Aunque, si me preguntas por qué me enamoré de ti, no creo que pueda responderte solamente con un beso, una canción o una noche. Porque también me enamoré de tus pequeños detalles, de tu sencillez, de tu inteligencia, de tu creatividad, de tu humanidad, de tus ocurrencias, de tus gestos y de esos chistes que me hacen disfrutar tanto de ti. Me enamoré de lo fácil que era hacer planes contigo, de esa predisposición que tenías para disfrutar las cosas que yo amaba con todo mi corazón y de lo bonito que era descubrir que también podíamos construir momentos preciosos a partir de cosas muy sencillas.",
        "Y, Dios mío, me enamoré de lo bien que me escuchas. Nunca me había sentido tan escuchado como contigo. Recuerdo que alguna vez me comentaste que podías olvidarte de ciertas cosas, pero conmigo parecía que siempre recordabas esos pequeños detalles que te contaba. Y fue precisamente eso lo que me hizo sentir que podía hablarte de cualquier cosa, compartir mis gustos, mis ocurrencias y hasta las cosas más insignificantes de mi día, porque sabía que, de alguna manera, iban a encontrar un lugarcito en ti. ¿Te acuerdas de las veces que te hablaba de Dragon Ball? ¡Dios mío, Vivi! Tú dame algo de Dragon Ball y yo te regalo el mundo entero. Y cuando llegó San Valentín y me regalaste aquella lámpara de Dragon Ball junto con su llaverito, no sabes lo que significó para mí. Fue uno de esos momentos en los que pensé que, definitivamente, iba a sentirme escuchado a tu lado. Que mis pequeñas cosas también importaban, que podía ser yo mismo contigo y que había encontrado a alguien que prestaba atención incluso a esas partes de mí que quizás nadie más consideraba tan importantes.",
        "Y es que, mientras más intentaba encontrar razones para amarte, más razones aparecían. Tu madurez, tu manera de tomar decisiones, esa firmeza que admiro muchísimo, lo preparada que estás para la vida y esa capacidad tan increíble que tienes para resolver las cosas. Con el tiempo, mi amor por ti fue transformándose. Pasó de aquellas ilusiones preciosas que sentía al comienzo a convertirse en inspiración, admiración y en unas ganas enormes de construir algo lindo contigo. Me has hecho cambiar para mejor, me has enseñado a comunicarme, a expresar las cosas que me incomodan, a conversar sobre ellas y a encontrar juntos una manera de superarlas. Y eso es algo que jamás voy a dejar de valorar, porque no solamente me siento amado contigo, sino que también siento que puedo crecer a tu lado, aprender de ti y convertirme en una mejor versión de mí mismo.",
        "Quizá por eso fue tan bonito decirte «te amo» aquel 1 de mayo en Cajamarca. Porque no era una palabra que hubiera aparecido de la nada ni algo que dijera simplemente porque tú me lo decías. Era algo que llevaba dentro, algo que nacía de mi corazón y que inevitablemente tenía que compartir contigo. Y no pudo haber un momento más lindo para hacerlo, porque todo el amor que habíamos construido ya estaba ahí, esperando salir de nosotros. Me hace muy feliz recordar que, a tan solo dos meses de nuestra relación, ya nos decíamos esas palabras con tanta sinceridad. A veces pienso que hay sentimientos que llegan tan naturalmente que uno no necesita prepararse para decirlos, simplemente los siente y sabe que debe hacerlo.",
        "Y ahora que me hago esta pregunta, creo que entiendo un poquito mejor lo que me sucede contigo. Me enamoré de tu sencillez, de lo lindo que amas, de lo bello que me tratas, de la química que tenemos, de lo bien que me siento a tu lado y de todas esas pequeñas cosas que hacen que compartir la vida contigo sea tan bonito. Pero también me enamoré de algo que no sé si pueda explicar del todo. Porque, aunque puedo admirar tu inteligencia, respetar tu manera de ser, disfrutar de tus ocurrencias y encontrar miles de motivos para amarte, hay una parte de este sentimiento que simplemente no necesita una explicación. A veces el amor no necesita que le encontremos una respuesta, porque lo sentimos tan profundamente que intentar explicarlo termina siendo insuficiente.",
        "Y quizá ese sea el motivo por el que siempre voy a encontrar nuevas razones para enamorarme de ti. Porque hoy puedo escribir diez, mañana cien y pasado mañana mil, pero estoy seguro de que nunca terminaré de descubrir todo lo que me hace amarte. Y aunque hoy quise hacerme esta pregunta y tratar de encontrar una respuesta, sospecho que, por muchas razones que encuentre, siempre habrá algo de ti que simplemente me haga sentir que eres tú.",
        "Te amo muchísimo, mi amor. Y hoy quiero compartir contigo diez de esas razones por las que me enamoré de ti, aunque estoy seguro de que, cuando termine de contártelas, ya estaré encontrando otras diez más.",
      ],
      closing: "Con todo mi amor",
      signature: "Siempre tuyo",
    },
    extras: [
      { kind: "video", video: { path: "dia-23/dia-23-video.mp4", aspectRatio: 16 / 9 } },
      { kind: "regalo", giftId: "libro-de-los-porques" },
    ],
  };
}

/** Día 24: las ocurrencias, guardado desde la plataforma. */
function cartaVeinticuatro(letter: string, title: string): Surprise {
  return {
    id: "dia-24",
    day: 24,
    type: "carta",
    title,
    hint: letter,
    subtitle: "Contenido provisional",
    placeholder: true,
    content: {
      greeting: "Mi Vivi,",
      paragraphs: [
        "Hoy, en vísperas de Navidad, quiero escribirte sobre algo que me encanta de nosotros y que espero que nunca perdamos: nuestras ocurrencias, nuestras bromas y esa facilidad que tenemos para terminar riéndonos de cualquier tontería. Aunque debo admitir que, en esta relación, hay alguien que se aprovecha bastante de su supuesta superioridad para molestar al otro. Y sí, hablo de ti, señorita San Isidro, que parece que por vivir donde vives tienes todo el derecho de burlarte de un humilde vecino de La Victoria. A veces pienso que perfectamente podríamos ser Joel Gonzales y Fernanda de las Casas, JAJAJAJA.",
        "Pero, ¿sabes qué? Me encanta que seas así conmigo. Me encanta que me molestes, que te burles de mí y que yo pueda fingir que estoy indignadísimo por tus comentarios, cuando en realidad estoy disfrutando muchísimo de tener a una persona tan chistosa a mi lado. Me gusta que tengamos esos jueguitos en los que uno molesta al otro, que a veces nos hagamos los enojados y que siempre terminemos encontrando una forma cariñosa de volver a estar bien. Porque si algo disfruto muchísimo es cuando vienes a deseno jarme con tus besitos, tus caricias y tus abrazos. No sé cómo explicarte lo bonito que se siente pasar de fingir que estoy molesto contigo a terminar entre tus brazos, sintiéndome tan cómodo y tan feliz de estar ahí.",
        "Y hablando de tus abrazos, estoy esperando con muchísimas ansias que llegue el invierno para que podamos dormirnos una tarde entera, abrazaditos, sin ninguna preocupación, disfrutando de ese frío que nos invite a quedarnos juntitos. Quiero que tu perfume se quede pegado a mi piel, que pueda sentirte cerquita y que, por más que intente quitármelo, no haya nada en el mundo que consiga borrar ese olor tan bonito que me recuerda a ti. Qué lindo sería pasar una tarde así, molestándonos un ratito, riéndonos de cualquier cosa y después quedándonos dormidos entre abrazos.",
        "También me hace mucha gracia pensar en cómo ha ido creciendo nuestra confianza. Desde aquellas bromas que hacíamos al principio hasta las que ahora podemos permitirnos, como cuando fuimos a Cajamarca y nos daba vergüenza que el otro escuchara lo que hacíamos en el baño, así que terminábamos pidiéndonos que nos pongamos los audífonos. JAJAJAJA. Me parece demasiado gracioso que hayamos llegado a tener esa clase de confianza y que incluso podamos reírnos de cosas tan absurdas. Creo que es bonito ver cómo, poco a poco, hemos ido encontrando más formas de divertirnos juntos, de conocernos y de sentirnos cómodos siendo nosotros mismos.",
        "Y es que, para mí, lo más bonito no es solamente que podamos reírnos cuando estamos felices, sino que también podamos encontrar momentos de risa cuando las cosas no van tan bien. Me encanta tener a una persona tan graciosa en mi vida, alguien que puede hacerme reír incluso cuando parece que no hay forma de conseguirlo. Qué bonito es tener a alguien con quien compartir tantas tonterías, alguien que no necesita hacer nada extraordinario para regalarme un momento feliz. Y me gustaría que nunca sintieras que tienes que dejar de ser así, que tienes que dejar de hacer bromas o de encontrarle el lado divertido a las cosas porque hemos crecido o porque la vida se ha vuelto más seria. A mí me encanta esa faceta tuya, y espero que siempre tengas la libertad de ser tan chistosa, espontánea y ocurrente como te nazca ser.",
        "Hoy, que es 24 de diciembre, también me hace mucha ilusión pensar en las Navidades que podríamos compartir en el futuro. Entendemos que la Navidad tiene algo de especial porque nos permite volver a ser niños, revivir esa emoción que sentíamos cuando esperábamos los regalos y disfrutar de toda esa magia que envuelve estas fechas. Pero también sabemos que los regalos son solo una parte de ella, porque lo verdaderamente bonito es compartir esos momentos inolvidables con las personas que queremos. Y me alegra muchísimo imaginar que algún día estaremos organizando nuestra propia Navidad, poniéndonos de acuerdo sobre qué prepararemos para la cena, qué decoraciones pondremos, qué árbol escogeremos y cómo haremos para que nuestra casita se sienta llena de toda esa magia navideña. Me imagino a Misky y Samy por ahí, probablemente haciendo de las suyas y arruinando alguna decoración, mientras nosotros intentamos que todo salga bonito. Sería realmente muy lindo tener esas Navidades contigo.",
        "Y sabes, cuando pienso en nosotros dentro de diez o veinte años, me gustaría que muchas cosas hubieran cambiado, que hayamos vivido muchísimas experiencias y que tengamos nuevas historias que contar, pero que nuestro sentido del humor siga intacto. Que tú sigas encontrando maneras de molestarme, que yo siga cayendo en tus bromas, que te sigas riendo de mis tonterías y que nunca nos falten esos jueguitos en los que terminamos fingiendo estar enojados para después reencontrarnos con besitos y abrazos. Me daría mucha pena que algún día perdiéramos esa esencia, que dejáramos de reírnos de nuestros propios chistes o que mis ocurrencias dejaran de darte gracia. Porque me encanta que seas tú quien se ría de mis tonterías, y espero que siempre encuentres en mí a alguien dispuesto a seguirte el juego.",
        "Ojalá pasen los años, lleguen muchas Navidades y cambien tantas cosas en nuestras vidas, pero que nunca llegue un día en el que deje de reírme de tus ocurrencias, tú de mis tonterías y ambos sigamos encontrando en nuestras bromas una forma más de querernos.",
      ],
      closing: "Te amo muchísimo, mi Vivi. Feliz Navidad. ❤️",
      signature: "Tu único amor",
    },
    extras: [
      {
        kind: "regalo",
        note: "Nuestro arbolito de navidad. 🎄",
        giftId: "arbol-navidad",
      },
    ],
  };
}

/** Día 25: la primera Navidad juntos. */
function cartaVeinticinco(letter: string, title: string): Surprise {
  return {
    id: "dia-25",
    day: 25,
    type: "carta",
    title,
    hint: letter,
    placeholder: false,
    content: {
      greeting: "Mi amorcito,",
      paragraphs: [
        "¡Feliz Navidad! ❤️",
        "¿Sabes? Siempre he pensado en la Navidad como un día muy esperado, una fecha en la que tocaba preparar la cena, reunirnos, pasarla bonito y disfrutar de todas esas pequeñas cosas que hacen que diciembre sea tan especial. Pero este año ha pasado algo curioso, porque siento que la Navidad se ha convertido en algo mucho más grande para mí. Ahora tengo a una personita especial con quien compartirla, a quien puedo darle un presente, con quien puedo hacer planes navideños y, sobre todo, a quien puedo hacer feliz aprovechando toda la magia que envuelve estas fechas.",
        "Y no sabes cuánto me emociona eso.",
        "Tengo tantas ganas de hacer feliz a mi Vivi chiquita, de rodearnos de Navidad, de planear nuestras cositas y de disfrutar juntos cada pequeña tradición. Todavía nos queda pendiente nuestra chocolatada con panetón, que tendrá que esperar a que pase tu cumpleaños para no arruinarnos el conteo de calorías JAJAJA. Pero ya llegará ese momento en el que podamos sentarnos a disfrutar de nuestra chocolatada y nuestro panetoncito como dos niños felices.",
        "Y hablando de niños, quiero contarte un poquito de cómo era mi Navidad.",
        "Cuando era pequeño, la pasaba con mi abuela y todos mis primos. Me entretenía jugando con chispitas mariposas porque a los cohetecillos les tenía muchísimo miedo JAJAJA. Y cuando llegaba la noche, nos poníamos a jugar fútbol durante horas, hasta que nuestra ropa de estreno terminaba hecha tierra. Era increíble que llegáramos a la hora de Navidad todos sudados, con las caritas llenas de tierra y probablemente sin haber dejado de jugar ni un solo minuto. Pero así éramos felices, con nuestra pelota, nuestros primos y todas esas ocurrencias que hacían que la noche fuera inolvidable.",
        "Ahora quiero que tú también me cuentes cómo era tu Navidad de pequeña. Sé que me comentaste que recibías muchos regalos, pero me gustaría que me refresques la memoria, que me cuentes qué te emocionaba, qué esperabas de esas fechas y qué cosas recuerdas con más cariño. Quiero conocer otra vez a esa Vivi chiquita que esperaba la Navidad con tanta ilusión y, de alguna manera, poder vivir un poquito de esa magia contigo.",
        "Porque ahora me toca imaginar nuestras propias navidades.",
        "Me imagino cocinando contigo, discutiendo sobre quién tiene la razón al poner ciertos ingredientes y tratando de no estorbar demasiado en la cocina. Yo seguramente estaría habilitándote todas las cosas, tratando de ser útil y preguntándote cada dos minutos si necesitas algo, porque no quiero que me mandes a sentarme a un rincón mientras haces todo tú sola JAJAJA. Al final, lo que más me gustaría es que seamos un equipo, que podamos preparar nuestra cena y reírnos de todas las tonterías que seguramente ocurrirán en el proceso.",
        "Después buscaríamos unas buenas películas navideñas para ver mientras esperamos que el reloj marque las doce. Y, por supuesto, tendríamos que vigilar a nuestros gatitos, que probablemente estarían destruyendo el árbol, jugando con los adornos o intentando comerse alguna cosa que no deberían. Nuestra Navidad tendría que incluirlos, porque ya sabemos que en esa casa no seremos solamente dos los que quieran protagonismo.",
        "También me gustaría inventar una tradición que sea exclusivamente nuestra: comer Inca Kola con panetón.",
        "Y es que esto me recuerda a mi papá, que siempre me contaba que su abuelita llegaba en Navidad con eso porque no sabía cocinar y le daba flojera preparar algo para sus cuchomil hijos JAJAJA. Así que sus navidades eran básicamente eso, cena de Inca Kola con panetón. Y no sé, me parece tan bonito que una historia familiar tan graciosa pueda convertirse en una tradición que algún día compartamos nosotros.",
        "Y quién sabe, quizás algún día estemos comiendo nuestro panetón con Inca Kola y tengamos a Misky y Samy por ahí, mirándonos con sus caritas de «¿y nosotros qué?». JAJAJA. Me hace mucha ilusión imaginar nuestras navidades con ellos, hablándoles como siempre, contándoles nuestras cosas y haciéndolos parte de todos esos momentos bonitos que compartiremos. Seguro que terminaremos más pendientes de lo que hacen los gatitos que de la película que estamos viendo.",
        "Por cierto, el regalo de Navidad de hoy es un secreto. Hasta el cupón que te toca es una incógnita. Por ahora solo puedo decirte que es tu regalo de Navidad y que espero que te haga mucha ilusión. Aunque debo confesarte que conseguir algunos de tus regalos ha sido toda una aventura.",
        "¿Recuerdas que te conté que había ido al centro por segunda vez? Bueno, la verdadera razón no fueron las bolsas, sino que había ido a comprar una sorpresa para ti. La primera vez tardé tanto en decidir cuál escoger que cuando regresé, la tienda ya había cerrado y me quedé con la elección en el aire. Como estaba en una oferta buenísima, decidí regresar al día siguiente a toda costa.",
        "Y cuando por fin llegué, ¡SOLO HABÍA STOCK DE UN PRODUCTO!",
        "La tienda parecía tenerlo registrado, pero nadie lo encontraba. La vendedora me decía que no había, que no estaba en tienda, y yo ya estaba empezando a pensar que el producto se había ido de vacaciones a Namekusein. En eso apareció una administradora, o quién sabe quién sería, porque tenía una superioridad jerárquica que se notaba a kilómetros, y le dijo: «¿QUÉ COSA? ¿CÓMO QUE NO HAY? AHORITA MISMO TE PONES A BUSCAR».",
        "Y no pasaron ni diez minutos cuando, por arte de magia, por arte de Houdini, apareció.",
        "La chica me dijo: «Uff, la última».",
        "Y yo tenía una sonrisa de oreja a oreja porque sabía que era el producto que más querías. Lo compré inmediatamente y, mientras lo hacía, en mi mente te decía que eras el amor de mi vida y que te amaba muchísimo. Obviamente, todo en mi mente, porque esperaba que de alguna manera telepática pudieras sentirlo JAJAJA.",
        "Así que sí, esa fue la extraña razón por la que regresé al centro de Lima por segunda vez. Me metí a esa galería en cuyo sótano no cabía ni una alma más, esperé, busqué, insistí y terminé consiguiendo algo que quería darte.",
        "Y volvería mil veces más por alguna cosa que a ti te guste.",
        "Pero sabes qué, mi amor, hay algo que me hace todavía más ilusión que imaginar nuestras futuras navidades.",
        "Me gustaría que cada Navidad tuviera una progresión. Que cada año estemos un poquito más cerca de nuestros sueños, que vayamos cumpliendo nuestras metas y que, conforme avancemos en nuestra relación, también avancemos en nuestras vidas. Que cada Navidad podamos mirar hacia atrás y decir: «Mira todo lo que hemos conseguido desde aquella primera Navidad».",
        "Me gusta verte feliz, me gusta verte progresar y me encanta ver a la chica en la que te estás convirtiendo. A día de hoy veo a una Vivi muy empoderada, muy segura de sí misma, muy tranquila y muy feliz. Y cuando pienso en aquella chica que conocí en enero de 2026 y la comparo con la que tengo hoy frente a mí, me da muchísima alegría ver todo lo que has crecido, todo lo que has conseguido y todo lo que todavía te espera.",
        "Ojalá cada Navidad nos encuentre con nuevos motivos para celebrar, con nuevos sueños cumplidos, con nuevas historias que contar y con nuevas tradiciones que inventar. Que nunca nos falten las ganas de hacer cosas juntos, de reírnos, de sorprendernos y de seguir construyendo algo bonito.",
        "Y si algún día nuestra Navidad termina con una cena desastrosa, un árbol destruido por los gatos, una película que ninguno terminó de ver y una chocolatada que nos hizo olvidar por completo las calorías, espero que podamos decir que fue una Navidad maravillosa.",
        "Porque esta es nuestra primera Navidad, mi amorcito, y me hace muchísima ilusión que sea apenas el comienzo de todas las que nos esperan.",
      ],
      closing: "Te amo ahora y siempre.",
      signature: "¡Feliz Navidad, mi amorcito! ❤️🎄",
    },
    extras: [
      {
        kind: "fotos",
        photos: [
          {
            path: "dia-25/dia-25-foto-1.jpg",
            alt: "Los dos sonriendo frente a un árbol de Navidad iluminado.",
            width: 1280,
            height: 960,
          },
          {
            path: "dia-25/dia-25-foto-2.jpg",
            alt: "Selfie de los dos, con el árbol de Navidad detrás.",
            width: 960,
            height: 1280,
          },
          {
            path: "dia-25/dia-25-foto-3.jpg",
            alt: "De pie, con gorra roja, sosteniendo un dibujo de árboles de Navidad que dice Miranda Arana.",
            width: 960,
            height: 1280,
          },
        ],
      },
      { kind: "video", video: { path: "dia-25/dia-25-video.mp4", aspectRatio: 16 / 9 } },
      { kind: "regalo", giftId: "regalo-navidad-secreto" },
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
