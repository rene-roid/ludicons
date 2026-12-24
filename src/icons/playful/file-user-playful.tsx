import { useId, type SVGProps } from 'react'

export interface FileUserPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody is in there: the person on the page comes right up to it as if to a window, opens their eyes, looks out to the left and to
// the right, sees you and smiles, and steps back into place.
// The fold makes way for them, and they are clipped at the foot of the page, where their shoulders end.
const css = `
.la-file-user-playful__person { transform-box: view-box; transform-origin: 12px 15px; }
.la-file-user-playful__fx-face-eyes { transform-box: view-box; transform-origin: 12px 14.7px; }
.la-file-user-playful__fx-face { opacity: 0; }
.la-file-user-playful:hover .la-file-user-playful__fold, .la-file-user-playful.la-on .la-file-user-playful__fold { animation: la-file-user-playful-fold 1.25s both; }
.la-file-user-playful:hover .la-file-user-playful__person, .la-file-user-playful.la-on .la-file-user-playful__person { animation: la-file-user-playful-near 1.25s both; }
.la-file-user-playful:hover .la-file-user-playful__fx-face, .la-file-user-playful.la-on .la-file-user-playful__fx-face { animation: la-file-user-playful-show 1.25s both; }
.la-file-user-playful:hover .la-file-user-playful__fx-face-eyes, .la-file-user-playful.la-on .la-file-user-playful__fx-face-eyes { animation: la-file-user-playful-look 1.25s both; }
.la-file-user-playful:hover .la-file-user-playful__fx-face-smile, .la-file-user-playful.la-on .la-file-user-playful__fx-face-smile { animation: la-file-user-playful-smile 1.25s both; }
@keyframes la-file-user-playful-fold {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  10% { opacity: 0; animation-timing-function: steps(1, end); }
  86% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-file-user-playful-near {
  0% { transform: none; stroke-width: 2; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  20%, 78% { transform: translate(0, -2.3px) scale(1.6); stroke-width: 1.25; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  98%, 100% { transform: none; stroke-width: 2; }
}
@keyframes la-file-user-playful-show {
  0%, 20% { opacity: 0; }
  20.1%, 79% { opacity: 1; }
  79.1%, 100% { opacity: 0; }
}
@keyframes la-file-user-playful-look {
  0%, 20% { transform: scale(1, .2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  25%, 27% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  34%, 41% { transform: translateX(-.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  48%, 55% { transform: translateX(.7px); animation-timing-function: cubic-bezier(.5, 0, .2, 1); }
  60% { transform: none; animation-timing-function: ease-in-out; }
  63% { transform: scale(1, .2); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67%, 76% { transform: none; animation-timing-function: ease-in-out; }
  79%, 100% { transform: scale(1, .2); }
}
@keyframes la-file-user-playful-smile {
  0%, 59% { opacity: 0; stroke-dasharray: .4 2; stroke-dashoffset: -0.3; animation-timing-function: steps(1, end); }
  59.1% { opacity: 1; stroke-dasharray: .4 2; stroke-dashoffset: -0.3; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  67%, 100% { opacity: 1; stroke-dasharray: 1.05 2; stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-file-user-playful .la-file-user-playful__fold, .la-file-user-playful .la-file-user-playful__person, .la-file-user-playful .la-file-user-playful__fx-face, .la-file-user-playful .la-file-user-playful__fx-face-eyes, .la-file-user-playful .la-file-user-playful__fx-face-smile { animation: none !important; } }
`

export function FileUserPlayfulIcon({ size = 24, animate, className, ...props }: FileUserPlayfulIconProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '')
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
      className={`la-file-user-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-user-playful-foot-${id}`}><path d="M0 0h24v22H0z" /></clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path className="la-file-user-playful__fold" d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-user-playful-foot-${id})`}>
        <g className="la-file-user-playful__person">
          <path d="M16 22a4 4 0 0 0-8 0" />
          <circle cx="12" cy="15" r="3" />
          <g className="la-file-user-playful__fx-face">
            <path className="la-file-user-playful__fx-face-eyes" d="M11 14.6h.01M13 14.6h.01" strokeWidth={1.2} />
            <path className="la-file-user-playful__fx-face-smile" pathLength={1} d="M10.8 16.1c.6.8 1.8.8 2.4 0" strokeWidth={.9} />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FileUserPlayfulIcon
