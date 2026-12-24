import type { SVGProps } from 'react'

export interface PersonSittingPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Gone fishing: the figure takes out a rod, casts the line and sits there, waiting; the tip twitches, twitches again, and up comes the rod with a big fish
// on the hook; it wriggles on the line for a moment, then it is let go, drops back down and the rod is put away.
// Rod, line and arm are drawn from one set of computed poses, so they never come apart. The water is below the frame.
const css = `
.la-person-sitting-playful .la-person-sitting-playful__person { transform-box: view-box; transform-origin: 10px 18px; }
.la-person-sitting-playful .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-line, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm { opacity: 0; }
.la-person-sitting-playful .la-person-sitting-playful__fx-fish { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-person-sitting-playful:hover .la-person-sitting-playful__person, .la-person-sitting-playful.la-on .la-person-sitting-playful__person { animation: la-person-sitting-playful-person 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle { animation: la-person-sitting-playful-tackle 1.5s both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-rod { animation: la-person-sitting-playful-tackle-rod 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-line, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-line { animation: la-person-sitting-playful-tackle-line 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-tackle-arm, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-tackle-arm { animation: la-person-sitting-playful-tackle-arm 1.5s linear both; }
.la-person-sitting-playful:hover .la-person-sitting-playful__fx-fish, .la-person-sitting-playful.la-on .la-person-sitting-playful__fx-fish { animation: la-person-sitting-playful-fish 1.5s both; }
@keyframes la-person-sitting-playful-person {
  0%, 29.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  42.67% { transform: rotate(3deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.67%, 76.67% { transform: rotate(-6deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.67%, 100% { transform: none; }
}
@keyframes la-person-sitting-playful-tackle {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  2.67% { opacity: 1; animation-timing-function: steps(1, end); }
  89.67%, 100% { opacity: 0; }
}
@keyframes la-person-sitting-playful-tackle-rod {
  0%, 4% { opacity: 1; d: path('M13.2 12Q13.9 11.3 14.6 10.6'); }
  5.33% { opacity: 1; d: path('M13.2 12Q15.5 10 17.7 8'); }
  6.67% { opacity: 1; d: path('M13.2 12Q16.4 9.2 19.6 6.5'); }
  8% { opacity: 1; d: path('M13.2 12Q16.9 8.9 20.5 5.7'); }
  10.67% { opacity: 1; d: path('M13.2 12Q17.2 8.6 21.2 5.2'); }
  29.33% { opacity: 1; d: path('M13.2 12Q17.4 8.3 21.4 5'); }
  30.67% { opacity: 1; d: path('M13.2 12Q17.7 8.5 21 6.4'); }
  32.67% { opacity: 1; d: path('M13.2 12Q17.9 8.1 21 6.6'); }
  34.67% { opacity: 1; d: path('M13.2 12Q17.6 8.3 21.3 5.4'); }
  36.67% { opacity: 1; d: path('M13.2 12Q17.4 8.3 21.4 5'); }
  37.33% { opacity: 1; d: path('M13.2 12Q17.4 8.9 21.1 6.3'); }
  38.67% { opacity: 1; d: path('M13.2 12Q17.9 8.3 21 6.9'); }
  41.33% { opacity: 1; d: path('M13.2 12Q18.1 8 21 7.3'); }
  42.67% { opacity: 1; d: path('M12.8 11.1Q17.7 7.4 21 7.4'); }
  44% { opacity: 1; d: path('M12.6 10.7Q17.6 6.2 20.4 4.8'); }
  45.33% { opacity: 1; d: path('M12.5 10.5Q17.5 5.7 20 3.5'); }
  48% { opacity: 1; d: path('M12.4 10.4Q17.3 5.4 19.8 2.7'); }
  52% { opacity: 1; d: path('M12.4 10.4Q17.3 5.4 19.8 2.6'); }
  56% { opacity: 1; d: path('M12.4 10.4Q16.9 6 20 3.2'); }
  78.67% { opacity: 1; d: path('M12.4 10.4Q16.9 6.1 20 3.2'); }
  80% { opacity: 1; d: path('M12.4 10.5Q16.5 6.6 19.7 3.6'); }
  81.33% { opacity: 1; d: path('M12.6 10.8Q15.6 8 18.5 5.3'); }
  82.67% { opacity: 1; d: path('M12.9 11.4Q14.8 9.6 16.7 7.7'); }
  84% { opacity: 1; d: path('M13.1 11.7Q14.3 10.5 15.6 9.2'); }
  85.33% { opacity: 1; d: path('M13.1 11.9Q14.1 10.9 15 10'); }
  88%, 100% { opacity: 1; d: path('M13.2 12Q13.9 11.3 14.6 10.6'); }
}
@keyframes la-person-sitting-playful-tackle-line {
  0%, 4% { opacity: 1; d: path('M14.6 10.6L14.6 11.6'); }
  5.33% { opacity: 1; d: path('M17.7 8L17.7 10.4'); }
  6.67% { opacity: 1; d: path('M19.6 6.5L19.6 9.7'); }
  8% { opacity: 1; d: path('M20.5 5.7L20.5 9.3'); }
  10.67% { opacity: 1; d: path('M21.2 5.2L21.2 9.1'); }
  15.33% { opacity: 1; d: path('M21.4 5L21.4 9'); }
  16% { opacity: 1; d: path('M21.4 5L21.4 9.1'); }
  17.33% { opacity: 1; d: path('M21.4 5L21.4 10.5'); }
  18.67% { opacity: 1; d: path('M21.4 5L21.4 13.6'); }
  20% { opacity: 1; d: path('M21.4 5L21.4 15.6'); }
  21.33% { opacity: 1; d: path('M21.4 5L21.4 16.5'); }
  24%, 29.33% { opacity: 1; d: path('M21.4 5L21.4 17'); }
  30.67% { opacity: 1; d: path('M21 6.4L21.4 18.3'); }
  32.67% { opacity: 1; d: path('M21 6.6L21.4 18.4'); }
  34.67% { opacity: 1; d: path('M21.3 5.4L21.4 17.3'); }
  36.67% { opacity: 1; d: path('M21.4 5L21.4 17'); }
  37.33% { opacity: 1; d: path('M21.1 6.3L21.4 18.2'); }
  38.67% { opacity: 1; d: path('M21 6.9L21.4 18.8'); }
  42.67% { opacity: 1; d: path('M21 7.4L21.4 18.8'); }
  44% { opacity: 1; d: path('M20.4 4.8L20.6 13'); }
  45.33% { opacity: 1; d: path('M20 3.5L20.1 9.9'); }
  46.67% { opacity: 1; d: path('M19.9 3L20 8.5'); }
  48% { opacity: 1; d: path('M19.8 2.7L19.9 7.9'); }
  52% { opacity: 1; d: path('M19.8 2.6L19.8 7.4'); }
  57.33%, 78.67% { opacity: 1; d: path('M20 3.2L20 8.2'); }
  80% { opacity: 1; d: path('M19.7 3.6L19.9 8.2'); }
  81.33% { opacity: 1; d: path('M18.5 5.3L19.8 8.3'); }
  82.67% { opacity: 1; d: path('M16.7 7.7L19.5 8.5'); }
  84% { opacity: 1; d: path('M15.6 9.2L19.1 8.8'); }
  85.33% { opacity: 1; d: path('M15 10L18.4 9.2'); }
  88% { opacity: 1; d: path('M14.6 10.6L16.3 10.5'); }
  88.67%, 100% { opacity: 1; d: path('M14.6 10.6L14.6 11.6'); }
}
@keyframes la-person-sitting-playful-tackle-arm {
  0%, 41.33% { opacity: 1; d: path('M10 8.6L11.8 8.9Q13 9.1 13.1 10.3L13.2 12'); }
  44% { opacity: 1; d: path('M10 8.6L11.7 8.1Q12.9 7.8 12.8 9L12.6 10.7'); }
  50.67%, 78.67% { opacity: 1; d: path('M10 8.6L11.7 8Q12.8 7.5 12.6 8.7L12.4 10.4'); }
  85.33% { opacity: 1; d: path('M10 8.6L11.8 8.8Q13 9 13 10.2L13.1 11.9'); }
  100% { opacity: 1; d: path('M10 8.6L11.8 8.9Q13 9.1 13.1 10.3L13.2 12'); }
}
@keyframes la-person-sitting-playful-fish {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translate(21.4px, 18.8px) rotate(0deg) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  42.67% { opacity: 1; transform: translate(21.4px, 17px) rotate(0deg) scale(.5); animation-timing-function: cubic-bezier(.2, .9, .4, 1); }
  52.67% { opacity: 1; transform: translate(19.8px, 7.4px) rotate(-16deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  60% { opacity: 1; transform: translate(20px, 8.2px) rotate(18deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66.67% { opacity: 1; transform: translate(20px, 8.2px) rotate(-14deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  72.67% { opacity: 1; transform: translate(20px, 8.2px) rotate(10deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  77.33% { opacity: 1; transform: translate(20px, 8.2px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  84% { opacity: 1; transform: translate(20.4px, 13px) rotate(0deg); animation-timing-function: linear; }
  88.67% { opacity: 1; transform: translate(20.4px, 20px) scale(.2); animation-timing-function: steps(1, end); }
  88.73%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-person-sitting-playful .la-person-sitting-playful__person, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-rod, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-line, .la-person-sitting-playful .la-person-sitting-playful__fx-tackle-arm, .la-person-sitting-playful .la-person-sitting-playful__fx-fish { animation: none !important; } }
`

export function PersonSittingPlayfulIcon({ size = 24, animate, className, ...props }: PersonSittingPlayfulIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`la-person-sitting-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person-sitting-playful__person">
        <path d="M13 18h-2.959a3 3 0 0 1-2.959-2.507L6 9" />
        <path d="M17 21v-6a1 1 0 0 0-1-1h-4.153a1 1 0 0 1-.986-.836L10 8" />
        <circle cx="10" cy="4" r="1" fill="currentColor" />
      </g>
      <g className="la-person-sitting-playful__fx-tackle">
        <path className="la-person-sitting-playful__fx-tackle-arm" strokeWidth={1.8} d="M10 8.6L11.8 8.9Q13 9.1 13.1 10.3L13.2 12" />
        <path className="la-person-sitting-playful__fx-tackle-rod" strokeWidth={1.4} d="M13.2 12Q13.9 11.3 14.6 10.6" />
        <path className="la-person-sitting-playful__fx-tackle-line" strokeWidth={1} d="M14.6 10.6L14.6 11.6" />
      </g>
      <path className="la-person-sitting-playful__fx-fish" fill="currentColor" stroke="none" d="M0 .3c1.7 1 2.2 2.9 1.5 4.7C1.2 5.9.7 6.5.4 6.9L1.9 8.9c.3.4 0 .8-.5.7L0 9.2l-1.4.4c-.5.1-.8-.3-.5-.7L-.4 6.9C-.7 6.5-1.2 5.9-1.5 5-2.2 3.2-1.7 1.3 0 .3z" />
    </svg>
  )
}

export default PersonSittingPlayfulIcon
