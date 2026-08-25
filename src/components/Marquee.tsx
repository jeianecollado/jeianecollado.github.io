const words = [
  'Discipline',
  'Hard work',
  'Clean interfaces',
  'Information Systems',
  'Front-end craft',
  'Finance',
  'Always learning',
]

/**
 * An edge-to-edge scrolling band that separates the hero from the page.
 * The list is rendered twice so the loop is seamless at -50%.
 */
export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].flatMap((copy) =>
          words.map((word) => (
            <span className="marquee__item" key={`${copy}-${word}`}>
              {word}
            </span>
          )),
        )}
      </div>
    </div>
  )
}
