import { useId, type SVGProps } from 'react'

export interface SquirrelIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Snack time: the squirrel holds up an acorn under its chin and nibbles it from the top, bite, bite, ducking its head each time,
// then pops the rest into its mouth and savours it with a happy eye.
const css = `
.la-squirrel .la-squirrel__fx-acorn, .la-squirrel .la-squirrel__fx-shade { opacity: 0; transform-box: view-box; transform-origin: 20.3px 19.6px; }
.la-squirrel .la-squirrel__fx-teeth, .la-squirrel .la-squirrel__fx-chin, .la-squirrel .la-squirrel__fx-smile { opacity: 0; }
.la-squirrel:hover .la-squirrel__squirrel, .la-squirrel.la-on .la-squirrel__squirrel { animation: la-squirrel-squirrel 1.25s both; }
.la-squirrel:hover .la-squirrel__fx-acorn, .la-squirrel.la-on .la-squirrel__fx-acorn { animation: la-squirrel-fx-acorn 1.25s both; }
.la-squirrel:hover .la-squirrel__fx-shade, .la-squirrel.la-on .la-squirrel__fx-shade { animation: la-squirrel-fx-shade 1.25s both; }
.la-squirrel:hover .la-squirrel__fx-teeth, .la-squirrel.la-on .la-squirrel__fx-teeth { animation: la-squirrel-fx-teeth 1.25s both; }
.la-squirrel:hover .la-squirrel__fx-chin, .la-squirrel.la-on .la-squirrel__fx-chin { animation: la-squirrel-fx-chin 1.25s both; }
.la-squirrel:hover .la-squirrel__eye, .la-squirrel.la-on .la-squirrel__eye { animation: la-squirrel-eye 1.25s both; }
.la-squirrel:hover .la-squirrel__fx-smile, .la-squirrel.la-on .la-squirrel__fx-smile { animation: la-squirrel-fx-smile 1.25s both; }
@keyframes la-squirrel-squirrel {
  0%, 18% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  25% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  40% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  48% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-squirrel-fx-acorn {
  0% { opacity: 0; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateY(2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { opacity: 1; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-squirrel-fx-shade {
  0% { opacity: 0; transform: translateY(2px) scale(.4); animation-timing-function: steps(1, end); }
  5% { opacity: 1; transform: translateY(2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  15%, 56% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  64% { opacity: 1; transform: translateY(-5px); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-squirrel-fx-teeth {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translateY(2.3px); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-squirrel-fx-chin {
  0% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  25% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  40% { opacity: 1; transform: translateY(2.3px); animation-timing-function: steps(1, end); }
  64.1%, 100% { opacity: 0; transform: none; }
}
@keyframes la-squirrel-eye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  58% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-squirrel-fx-smile {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  58% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-squirrel .la-squirrel__squirrel, .la-squirrel .la-squirrel__fx-acorn, .la-squirrel .la-squirrel__fx-shade, .la-squirrel .la-squirrel__fx-teeth, .la-squirrel .la-squirrel__fx-chin, .la-squirrel .la-squirrel__eye, .la-squirrel .la-squirrel__fx-smile { animation: none !important; } }
`

export function SquirrelIcon({ size = 24, animate, className, ...props }: SquirrelIconProps) {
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
      className={`la-squirrel${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-squirrel-hold-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <g className="la-squirrel__fx-shade">
            <path transform="translate(20.3 19.6) scale(.8)" d="M-3-1.1a3 2.5 0 0 1 6 0l-.6 2c0 2-1.2 3-2.4 3.9-1.2-.9-2.4-1.9-2.4-3.9z" fill="#000" stroke="#000" strokeWidth={3} />
          </g>
          <rect className="la-squirrel__fx-chin" x="14" y="8" width="12" height="8.1" fill="#fff" stroke="none" />
        </mask>
        <mask id={`la-squirrel-eaten-${id}`} maskUnits="userSpaceOnUse" x="-12" y="-24" width="48" height="60">
          <rect x="-12" y="-24" width="48" height="60" fill="#fff" stroke="none" />
          <path className="la-squirrel__fx-teeth" d="M14 8h12v8.8h-1a1 1 0 0 1-2 0a1 1 0 0 1-2 0a1 1 0 0 1-2 0a1 1 0 0 1-2 0h-3z" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#la-squirrel-hold-${id})`}>
        <g className="la-squirrel__squirrel">
          <path d="M15.236 22a3 3 0 0 0-2.2-5" />
          <path d="M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4" />
          <path className="la-squirrel__eye" d="M18 13h.01" />
          <path className="la-squirrel__fx-smile" d="M16.7 13.4a1.3 1.3 0 0 1 2.6 0" strokeWidth={1.6} />
          <path d="M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10" />
        </g>
      </g>
      {/* the acorn */}
      <g mask={`url(#la-squirrel-eaten-${id})`}>
        <g className="la-squirrel__fx-acorn">
          <path className="la-squirrel__fx-acorn-nut" fill="currentColor" strokeWidth={1} transform="translate(20.3 19.6) scale(.8)" d="M-3-1.1a3 2.5 0 0 1 6 0zM0-3.4v-.7M-2.4.9h4.8c0 2-1.2 3-2.4 3.9-1.2-.9-2.4-1.9-2.4-3.9z" />
        </g>
      </g>
    </svg>
  )
}

export default SquirrelIcon
