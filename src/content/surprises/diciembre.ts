import type { Surprise } from "../types";
import { TITULOS_PRELIMINARES } from "./titulos";

/**
 * Sorpresas del 1 al 28 de diciembre (semilla).
 * En runtime la fuente de verdad es Supabase / el panel admin.
 * Conserva el `id` de cada día al editar el contenido.
 */
export const DECEMBER_SURPRISES: readonly Surprise[] = TITULOS_PRELIMINARES.filter(
  (entry) => entry.day <= 28,
).map((entry) =>
  entry.day === 1
    ? cartaUno(entry.letter, entry.title)
    : pendiente(entry.day, entry.letter, entry.title),
);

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
