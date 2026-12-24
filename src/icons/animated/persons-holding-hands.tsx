import type { SVGProps } from 'react'

export interface PersonsHoldingHandsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// In love: they squeeze hands, and out of the two joined hands a big heart rises up between them; it beats twice, lub-dub, and at every beat they both
// bob at the knees with their free arms in the air; then the heart sinks back into their hands.
// Lucide draws all four arms (and each pair of legs) as one path, so stand-in limbs take over, the one figure the mirror image of the other; both inner hands are aimed at one shared point.
const css = `
.la-persons-holding-hands .la-persons-holding-hands__fx-limb { opacity: 0; }
.la-persons-holding-hands .la-persons-holding-hands__fx-heart { opacity: 0; transform-box: view-box; transform-origin: 0px 0px; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-limb, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-limb { animation: la-persons-holding-hands-limb 1.35s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__joined, .la-persons-holding-hands.la-on .la-persons-holding-hands__joined { animation: la-persons-holding-hands-joined 1.35s both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-a, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-a { animation: la-persons-holding-hands-arm-a 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__arm-b, .la-persons-holding-hands.la-on .la-persons-holding-hands__arm-b { animation: la-persons-holding-hands-arm-b 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-a, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-a { animation: la-persons-holding-hands-leg-a 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__leg-b, .la-persons-holding-hands.la-on .la-persons-holding-hands__leg-b { animation: la-persons-holding-hands-leg-b 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__torso, .la-persons-holding-hands.la-on .la-persons-holding-hands__torso { animation: la-persons-holding-hands-torso 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__head, .la-persons-holding-hands.la-on .la-persons-holding-hands__head { animation: la-persons-holding-hands-head 1.35s linear both; }
.la-persons-holding-hands:hover .la-persons-holding-hands__fx-heart, .la-persons-holding-hands.la-on .la-persons-holding-hands__fx-heart { animation: la-persons-holding-hands-heart 1.35s both; }
@keyframes la-persons-holding-hands-limb {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.07% { opacity: 1; animation-timing-function: steps(1, end); }
  99.85%, 100% { opacity: 0; }
}
@keyframes la-persons-holding-hands-joined {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.07% { opacity: 0; animation-timing-function: steps(1, end); }
  99.85%, 100% { opacity: 1; }
}
@keyframes la-persons-holding-hands-arm-a {
  0% { d: path('M17 8L19 8.9Q20.5 9.5 21.1 11L22 13'); }
  7.41% { d: path('M17 9.4L19.2 9.3Q20.8 9.2 21.4 10.6L22.3 12.7'); }
  12.59% { d: path('M17 9.6L19.2 9.3Q20.8 9.2 21.5 10.6L22.4 12.6'); }
  13.33% { d: path('M17 9.2L18.8 7.8Q20 6.9 20.9 8.2L22.2 10'); }
  14.81% { d: path('M17 8.6L17.7 6.5Q18.3 5 19.8 5.5L21.9 6.2'); }
  16.3% { d: path('M17 8.3L17.5 6.1Q17.9 4.6 19.5 4.5L21.7 4.4'); }
  19.26% { d: path('M17 8.1L17.6 5.9Q18 4.4 19.6 3.9L21.6 3.1'); }
  24.44%, 32.59% { d: path('M17 8L17.7 5.9Q18.1 4.4 19.6 3.7L21.6 2.8'); }
  35.56% { d: path('M17 8.6L17.7 6.5Q18.3 5 19.8 4.6L21.9 4.1'); }
  38.52% { d: path('M17 8.7L17.7 6.6Q18.3 5.1 19.9 4.8L22 4.3'); }
  44.44% { d: path('M17 8L17.7 5.9Q18.1 4.4 19.6 3.7L21.6 2.8'); }
  47.41% { d: path('M17 8.1L17.7 6Q18.2 4.5 19.6 3.9L21.7 3.1'); }
  48.89% { d: path('M17 8.5L17.7 6.4Q18.2 4.9 19.8 4.4L21.9 3.8'); }
  52.59% { d: path('M17 8.7L17.7 6.6Q18.3 5.1 19.9 4.8L22 4.3'); }
  57.78% { d: path('M17 8L17.7 5.9Q18.1 4.4 19.6 3.8L21.6 2.9'); }
  75.56% { d: path('M17 8L17.7 5.9Q18.1 4.4 19.6 3.7L21.6 2.8'); }
  78.52% { d: path('M17 8L17.5 5.9Q17.9 4.3 19.5 4L21.6 3.5'); }
  81.48% { d: path('M17 8L17.7 5.9Q18.3 4.4 19.7 5.1L21.7 6'); }
  84.44% { d: path('M17 8L18.8 6.7Q20.1 5.8 20.8 7.2L21.9 9.2'); }
  87.41% { d: path('M17 8L19.2 7.7Q20.8 7.5 21.3 9L21.9 11.1'); }
  93.33% { d: path('M17 8L19.1 8.7Q20.6 9.1 21.2 10.6L22 12.7'); }
  100% { d: path('M17 8L19 8.9Q20.5 9.5 21.1 11L22 13'); }
}
@keyframes la-persons-holding-hands-arm-b {
  0% { d: path('M17 8L15 8.9Q13.5 9.5 12.9 11L12 13'); }
  7.41% { d: path('M17 9.4L14.8 9.8Q13.3 10.1 12.7 11.6L12 13.7'); }
  12.59% { d: path('M17 9.6L14.8 10Q13.2 10.2 12.7 11.7L12 13.8'); }
  16.3% { d: path('M17 8.3L14.9 8.8Q13.3 9.2 12.8 10.7L12 12.8'); }
  20.74% { d: path('M17 8L14.9 8.6Q13.3 9.1 12.8 10.6L12 12.6'); }
  32.59% { d: path('M17 8L14.9 8.8Q13.4 9.3 12.8 10.8L12 12.8'); }
  38.52% { d: path('M17 8.7L14.9 9.4Q13.4 9.9 12.8 11.4L12 13.4'); }
  45.93% { d: path('M17 8L14.9 8.7Q13.4 9.3 12.8 10.8L12 12.8'); }
  52.59% { d: path('M17 8.7L14.9 9.4Q13.4 9.9 12.8 11.4L12 13.4'); }
  59.26% { d: path('M17 8L14.9 8.7Q13.4 9.3 12.8 10.8L12 12.8'); }
  100% { d: path('M17 8L15 8.9Q13.5 9.5 12.9 11L12 13'); }
}
@keyframes la-persons-holding-hands-leg-a {
  0% { d: path('M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21'); }
  5.93% { d: path('M17 15.2L18.9 16.3Q20.3 17.2 20.2 18.8L20 21'); }
  12.59% { d: path('M17 15.6L19.1 16.5Q20.5 17.2 20.3 18.8L20 21'); }
  16.3% { d: path('M17 14.3L18.5 16Q19.5 17.2 19.7 18.8L20 21'); }
  20.74% { d: path('M17 14L18.2 15.9Q19.1 17.3 19.5 18.8L20 21'); }
  31.85% { d: path('M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21'); }
  35.56% { d: path('M17 14.6L18.7 16.1Q19.9 17.2 19.9 18.8L20 21'); }
  38.52% { d: path('M17 14.7L18.7 16.1Q20 17.2 20 18.8L20 21'); }
  45.93% { d: path('M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21'); }
  48.89% { d: path('M17 14.5L18.6 16Q19.8 17.2 19.9 18.8L20 21'); }
  52.59% { d: path('M17 14.7L18.7 16.1Q20 17.2 20 18.8L20 21'); }
  59.26%, 100% { d: path('M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21'); }
}
@keyframes la-persons-holding-hands-leg-b {
  0% { d: path('M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21'); }
  5.93% { d: path('M17 15.2L15.1 16.3Q13.7 17.2 13.8 18.8L14 21'); }
  12.59% { d: path('M17 15.6L14.9 16.5Q13.5 17.2 13.7 18.8L14 21'); }
  16.3% { d: path('M17 14.3L15.5 16Q14.5 17.2 14.3 18.8L14 21'); }
  20.74% { d: path('M17 14L15.8 15.9Q14.9 17.3 14.5 18.8L14 21'); }
  31.85% { d: path('M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21'); }
  35.56% { d: path('M17 14.6L15.3 16.1Q14.1 17.2 14.1 18.8L14 21'); }
  38.52% { d: path('M17 14.7L15.3 16.1Q14 17.2 14 18.8L14 21'); }
  45.93% { d: path('M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21'); }
  48.89% { d: path('M17 14.5L15.4 16Q14.2 17.2 14.1 18.8L14 21'); }
  52.59% { d: path('M17 14.7L15.3 16.1Q14 17.2 14 18.8L14 21'); }
  59.26%, 100% { d: path('M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21'); }
}
@keyframes la-persons-holding-hands-torso {
  0% { d: path('M17 8L17 14'); }
  7.41% { d: path('M17 9.4L17 15.4'); }
  12.59% { d: path('M17 9.6L17 15.6'); }
  16.3% { d: path('M17 8.3L17 14.3'); }
  20.74%, 32.59% { d: path('M17 8L17 14'); }
  38.52% { d: path('M17 8.7L17 14.7'); }
  45.93% { d: path('M17 8L17 14'); }
  52.59% { d: path('M17 8.7L17 14.7'); }
  59.26%, 100% { d: path('M17 8L17 14'); }
}
@keyframes la-persons-holding-hands-head {
  0% { transform: none; }
  7.41% { transform: translate(0px, 1.4px); }
  12.59% { transform: translate(0px, 1.6px); }
  16.3% { transform: translate(0px, .3px); }
  20.74%, 32.59% { transform: none; }
  38.52% { transform: translate(0px, .7px); }
  45.93% { transform: none; }
  52.59% { transform: translate(0px, .7px); }
  59.26%, 100% { transform: none; }
}
@keyframes la-persons-holding-hands-heart {
  0% { opacity: 0; transform: translateY(6.5px) scale(.2); animation-timing-function: steps(1, end); }
  15.56% { opacity: 1; transform: translateY(6.5px) scale(.2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  28.15%, 31.85% { opacity: 1; transform: scale(.72); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  38.52% { opacity: 1; transform: scale(.56); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.44% { opacity: 1; transform: scale(.76); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  52.59% { opacity: 1; transform: scale(.56); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  59.26%, 74.81% { opacity: 1; transform: scale(.76); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  85.19% { opacity: 1; transform: translateY(6.5px) scale(.2); animation-timing-function: steps(1, end); }
  85.26%, 100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-persons-holding-hands .la-persons-holding-hands__fx-limb, .la-persons-holding-hands .la-persons-holding-hands__joined, .la-persons-holding-hands .la-persons-holding-hands__arm-a, .la-persons-holding-hands .la-persons-holding-hands__arm-b, .la-persons-holding-hands .la-persons-holding-hands__leg-a, .la-persons-holding-hands .la-persons-holding-hands__leg-b, .la-persons-holding-hands .la-persons-holding-hands__torso, .la-persons-holding-hands .la-persons-holding-hands__head, .la-persons-holding-hands .la-persons-holding-hands__fx-heart { animation: none !important; } }
`

export function PersonsHoldingHandsIcon({ size = 24, animate, className, ...props }: PersonsHoldingHandsIconProps) {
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
      className={`la-persons-holding-hands${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <circle className="la-persons-holding-hands__head" cx="17" cy="4" r="1" fill="currentColor" />
      <circle className="la-persons-holding-hands__head" cx="7" cy="4" r="1" fill="currentColor" />
      <g className="la-persons-holding-hands__joined">
        <path d="m10 21-.578-1.734A26.6 26.6 0 0 0 7 14a26.6 26.6 0 0 0-2.422 5.266L4 21" />
        <path d="M17 8v6" />
        <path d="M2 13s2.415-5 5-5 5 5 5 5 2.415-5 5-5 5 5 5 5" />
        <path d="m20 21-.578-1.734A26.6 26.6 0 0 0 17 14a26.6 26.6 0 0 0-2.422 5.266L14 21" />
        <path d="M7 8v6" />
      </g>
      <g className="la-persons-holding-hands__fx-limb">
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__arm-a" d="M17 8L19 8.9Q20.5 9.5 21.1 11L22 13" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__arm-b" d="M17 8L15 8.9Q13.5 9.5 12.9 11L12 13" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__leg-a" d="M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__leg-b" d="M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__torso" d="M17 8L17 14" />
      </g>
      <g className="la-persons-holding-hands__fx-limb" transform="matrix(-1 0 0 1 24 0)">
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__arm-a" d="M17 8L19 8.9Q20.5 9.5 21.1 11L22 13" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__arm-b" d="M17 8L15 8.9Q13.5 9.5 12.9 11L12 13" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__leg-a" d="M17 14L18.2 15.9Q19 17.3 19.4 18.8L20 21" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__leg-b" d="M17 14L15.8 15.9Q15 17.3 14.6 18.8L14 21" />
        <path className="la-persons-holding-hands__fx-limb-s la-persons-holding-hands__torso" d="M17 8L17 14" />
      </g>
      <g transform="translate(12 6.3)">
        <path className="la-persons-holding-hands__fx-heart" fill="currentColor" stroke="none" d="M0 4.2C-1.7 2.7-4.1 1-4.1-1.3A2.3 2.3 0 0 1 0-2.6 2.3 2.3 0 0 1 4.1-1.3C4.1 1 1.7 2.7 0 4.2z" />
      </g>
    </svg>
  )
}

export default PersonsHoldingHandsIcon
