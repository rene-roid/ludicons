import { useId, type SVGProps } from 'react'

export interface CommandIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Copy, paste: the symbol shrinks onto its key on the keyboard and the shortcut is typed, command, C, V, each key
// thumped down into its socket; then the key is gone and the symbol grows back.
const css = `
.la-command .la-command__fx-key, .la-command .la-command__fx-base, .la-command .la-command__fx-g-cmd, .la-command .la-command__fx-g-c, .la-command .la-command__fx-g-v { opacity: 0; }
.la-command .la-command__symbol { transform-box: view-box; transform-origin: 12px 12px; }
.la-command:hover .la-command__symbol, .la-command.la-on .la-command__symbol { animation: la-command-symbol 1.15s both; }
.la-command:hover .la-command__face, .la-command.la-on .la-command__face { animation: la-command-face 1.15s both; }
.la-command:hover .la-command__shade, .la-command.la-on .la-command__shade { animation: la-command-shade 1.15s both; }
.la-command:hover .la-command__fx-key, .la-command.la-on .la-command__fx-key { animation: la-command-fx-key 1.15s both; }
.la-command:hover .la-command__fx-base, .la-command.la-on .la-command__fx-base { animation: la-command-fx-base 1.15s both; }
.la-command:hover .la-command__fx-g-cmd, .la-command.la-on .la-command__fx-g-cmd { animation: la-command-fx-g-cmd 1.15s both; }
.la-command:hover .la-command__fx-g-c, .la-command.la-on .la-command__fx-g-c { animation: la-command-fx-g-c 1.15s both; }
.la-command:hover .la-command__fx-g-v, .la-command.la-on .la-command__fx-g-v { animation: la-command-fx-g-v 1.15s both; }
@keyframes la-command-symbol {
  0% { opacity: 1; stroke-width: 2; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  9.57% { opacity: 1; stroke-width: 2.7; transform: translateY(-2.5px) scale(.64); animation-timing-function: steps(1, end); }
  9.65% { opacity: 0; stroke-width: 2.7; transform: translateY(-2.5px) scale(.64); animation-timing-function: steps(1, end); }
  83.48% { opacity: 1; stroke-width: 2.7; transform: translateY(-2.5px) scale(.64); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.52% { opacity: 1; stroke-width: 2; transform: none; }
  100% { opacity: 1; stroke-width: 2; transform: none; }
}
@keyframes la-command-face {
  0% { transform: translateY(0); animation-timing-function: steps(1, end); }
  9.57% { transform: translateY(0); animation-timing-function: linear; }
  14.78% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.13% { transform: translateY(2.4px); animation-timing-function: linear; }
  25.22% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.43% { transform: translateY(0); animation-timing-function: linear; }
  36.52% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { transform: translateY(2.4px); animation-timing-function: linear; }
  47.83% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { transform: translateY(0); animation-timing-function: linear; }
  59.13% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.48% { transform: translateY(2.4px); animation-timing-function: linear; }
  71.3% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.39% { transform: translateY(0); }
  100% { transform: translateY(0); }
}
@keyframes la-command-shade {
  0% { transform: translateY(0); animation-timing-function: steps(1, end); }
  9.57% { transform: translateY(0); animation-timing-function: linear; }
  14.78% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  19.13% { transform: translateY(2.4px); animation-timing-function: linear; }
  25.22% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30.43% { transform: translateY(0); animation-timing-function: linear; }
  36.52% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  40.87% { transform: translateY(2.4px); animation-timing-function: linear; }
  47.83% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  53.04% { transform: translateY(0); animation-timing-function: linear; }
  59.13% { transform: translateY(0); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  63.48% { transform: translateY(2.4px); animation-timing-function: linear; }
  71.3% { transform: translateY(2.4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  77.39% { transform: translateY(0); }
  100% { transform: translateY(0); }
}
@keyframes la-command-fx-key {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-command-fx-base {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.57% { opacity: 1; animation-timing-function: steps(1, end); }
  83.48% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-command-fx-g-cmd {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  31.3% { opacity: 0; animation-timing-function: steps(1, end); }
  77.39% { opacity: 1; }
  100% { opacity: 1; }
}
@keyframes la-command-fx-g-c {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.3% { opacity: 1; animation-timing-function: steps(1, end); }
  53.91% { opacity: 0; }
  100% { opacity: 0; }
}
@keyframes la-command-fx-g-v {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  53.91% { opacity: 1; animation-timing-function: steps(1, end); }
  77.39% { opacity: 0; }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-command .la-command__symbol, .la-command .la-command__face, .la-command .la-command__shade, .la-command .la-command__fx-key, .la-command .la-command__fx-base, .la-command .la-command__fx-g-cmd, .la-command .la-command__fx-g-c, .la-command .la-command__fx-g-v { animation: none !important; } }
`

export function CommandIcon({ size = 24, animate, className, ...props }: CommandIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-command${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-command-glyph-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <path className="la-command__fx-g-cmd" transform="translate(4.32 1.82) scale(.64)" strokeWidth={2.6} d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" stroke="#000" />
          <path className="la-command__fx-g-c" d="M15.5 6.3a4.7 4.7 0 1 0 0 6.4" stroke="#000" strokeWidth={2.2} />
          <path className="la-command__fx-g-v" d="m7.8 5.2 4.2 8.6 4.2-8.6" stroke="#000" strokeWidth={2.2} />
        </mask>
        <mask id={`la-command-socket-${uid}`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" stroke="none" />
          <rect className="la-command__shade" x="-.5" y="-2" width="25" height="21.3" rx="4" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path className="la-command__symbol" d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
      <g mask={`url(#la-command-socket-${uid})`}>
        <path className="la-command__fx-base" d="M2 14v5a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3v-5" />
      </g>
      <g className="la-command__face">
        <g mask={`url(#la-command-glyph-${uid})`}>
          <rect className="la-command__fx-key" x="1" y="1" width="22" height="17" rx="3.4" fill="currentColor" stroke="none" />
        </g>
      </g>
    </svg>
  )
}

export default CommandIcon
