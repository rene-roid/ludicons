import { useId, type SVGProps } from 'react'

export interface InfoIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Asked and answered: the i turns on its head and its stem curls up into a question mark, which wonders for a moment, gets it,
// straightens out and turns back into the i as the whole circle lights up.
const css = `
.la-info .la-info__glyph, .la-info .la-info__fx-question { transform-box: view-box; transform-origin: 12px 12px; }
.la-info .la-info__fx-question, .la-info .la-info__fx-lit { opacity: 0; }
.la-info .la-info__flood, .la-info .la-info__hole { transform-box: view-box; transform-origin: 12px 12px; }
.la-info:hover .la-info__glyph, .la-info.la-on .la-info__glyph { animation: la-info-glyph 1.35s both; }
.la-info:hover .la-info__fx-question, .la-info.la-on .la-info__fx-question { animation: la-info-fx-question 1.35s both; }
.la-info:hover .la-info__fx-question-hook, .la-info.la-on .la-info__fx-question-hook { animation: la-info-fx-question-hook 1.35s both; }
.la-info:hover .la-info__fx-question-point, .la-info.la-on .la-info__fx-question-point { animation: la-info-fx-question-point 1.35s both; }
.la-info:hover .la-info__fx-lit, .la-info.la-on .la-info__fx-lit { animation: la-info-fx-lit 1.35s both; }
.la-info:hover .la-info__flood, .la-info.la-on .la-info__flood { animation: la-info-flood 1.35s both; }
.la-info:hover .la-info__hole, .la-info.la-on .la-info__hole { animation: la-info-hole 1.35s both; }
@keyframes la-info-glyph {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  16.3% { opacity: 1; transform: rotate(180deg); animation-timing-function: steps(1, end); }
  16.37% { opacity: 0; transform: rotate(180deg); animation-timing-function: steps(1, end); }
  49.63% { opacity: 1; transform: rotate(180deg); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  61.48% { opacity: 1; transform: rotate(360deg); animation-timing-function: steps(1, end); }
  61.56% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  83.7% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-info-fx-question {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  16.3% { opacity: 1; animation-timing-function: steps(1, end); }
  49.63% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-info-fx-question-hook {
  0% { d: path("M12 8C12 8.400 12 8.900 12 9.300C12 9.800 12 10.200 12 10.700C12 11.200 12 11.600 12 12"); animation-timing-function: linear; }
  16.3% { d: path("M12 8C12 8.400 12 8.900 12 9.300C12 9.800 12 10.200 12 10.700C12 11.200 12 11.600 12 12"); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.93% { d: path("M9 9.200C9.500 7.600 10.700 6.700 12 6.700C13.700 6.700 15.100 7.900 15.100 9.500C15.100 11.300 12.900 12 12 12.700"); animation-timing-function: linear; }
  42.96% { d: path("M9 9.200C9.500 7.600 10.700 6.700 12 6.700C13.700 6.700 15.100 7.900 15.100 9.500C15.100 11.300 12.900 12 12 12.700"); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.63% { d: path("M12 8C12 8.400 12 8.900 12 9.300C12 9.800 12 10.200 12 10.700C12 11.200 12 11.600 12 12"); }
  100% { d: path("M12 8C12 8.400 12 8.900 12 9.300C12 9.800 12 10.200 12 10.700C12 11.200 12 11.600 12 12"); }
}
@keyframes la-info-fx-question-point {
  0% { transform: none; animation-timing-function: linear; }
  16.3% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25.93% { transform: translateY(.9px); animation-timing-function: linear; }
  29.63% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34.81% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  42.96% { transform: translateY(.9px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49.63% { transform: none; }
  100% { transform: none; }
}
@keyframes la-info-fx-lit {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  61.48% { opacity: 1; animation-timing-function: steps(1, end); }
  95.56% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-info-flood {
  0% { transform: scale(.62); animation-timing-function: linear; }
  61.48% { transform: scale(.62); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68.89% { transform: none; }
  100% { transform: none; }
}
@keyframes la-info-hole {
  0% { transform: scale(0); animation-timing-function: steps(1, end); }
  83.7% { transform: scale(.6); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  94.81% { transform: scale(1.05); animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-info .la-info__glyph, .la-info .la-info__fx-question, .la-info .la-info__fx-question-hook, .la-info .la-info__fx-question-point, .la-info .la-info__fx-lit, .la-info .la-info__flood, .la-info .la-info__hole { animation: none !important; } }
`

export function InfoIcon({ size = 24, animate, className, ...props }: InfoIconProps) {
  const uid = `la-info-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-info${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${uid}-cut`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path stroke="#000" strokeWidth={2.3} d="M12 16v-4M12 8h.01" />
          <circle className="la-info__hole" cx="12" cy="12" r="10" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${uid}-cut)`}>
        <g className="la-info__flood"><circle className="la-info__fx-lit" cx="12" cy="12" r="10" fill="currentColor" stroke="none" /></g>
      </g>
      <circle cx="12" cy="12" r="10" />
      <g className="la-info__glyph">
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </g>
      <g className="la-info__fx-question">
        <path className="la-info__fx-question-hook" d="M12 8C12 8.4 12 8.9 12 9.3C12 9.8 12 10.2 12 10.7C12 11.2 12 11.6 12 12" />
        <path className="la-info__fx-question-point" d="M12 16h.01" />
      </g>
    </svg>
  )
}

export default InfoIcon
