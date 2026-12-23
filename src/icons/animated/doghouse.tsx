import { useId, type SVGProps } from 'react'

export interface DoghouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Who lives here: a floppy-eared pup pops its head out of the doorway, looks at you and barks twice, so loud that
// the roof jumps off the walls each time, then ducks back inside.
const css = `
.la-doghouse .la-doghouse__fx-pup, .la-doghouse .la-doghouse__fx-cut, .la-doghouse .la-doghouse__fx-mouth { opacity: 0; }
.la-doghouse .la-doghouse__fx-pup, .la-doghouse .la-doghouse__fx-cut { transform-box: view-box; transform-origin: 12px 20px; }
.la-doghouse:hover .la-doghouse__fx-pup, .la-doghouse.la-on .la-doghouse__fx-pup,
.la-doghouse:hover .la-doghouse__fx-cut, .la-doghouse.la-on .la-doghouse__fx-cut { animation: la-doghouse-fx-pup 1.2s both; }
.la-doghouse:hover .la-doghouse__fx-mouth, .la-doghouse.la-on .la-doghouse__fx-mouth { animation: la-doghouse-fx-mouth 1.2s steps(1, end) both; }
.la-doghouse:hover .la-doghouse__shut, .la-doghouse.la-on .la-doghouse__shut { animation: la-doghouse-shut 1.2s steps(1, end) both; }
.la-doghouse:hover .la-doghouse__roof, .la-doghouse.la-on .la-doghouse__roof { animation: la-doghouse-roof 1.2s both; }
@keyframes la-doghouse-fx-pup {
  0% { opacity: 0; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  8% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  20% { opacity: 1; transform: scale(.9); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  32% { opacity: 1; transform: scale(.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  36% { opacity: 1; transform: translateY(-.8px) scale(.98); animation-timing-function: steps(1, end); }
  45% { opacity: 1; transform: translateY(-.8px) scale(.98); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  51% { opacity: 1; transform: scale(.9); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  55% { opacity: 1; transform: translateY(-.8px) scale(.98); animation-timing-function: steps(1, end); }
  64% { opacity: 1; transform: translateY(-.8px) scale(.98); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  70% { opacity: 1; transform: scale(.9); }
  78% { opacity: 1; transform: scale(.9); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  88% { opacity: 1; transform: translateY(1px) scale(.3); animation-timing-function: steps(1, end); }
  88.1% { opacity: 0; transform: translateY(1px) scale(.3); }
  100% { opacity: 0; transform: translateY(1px) scale(.3); }
}
@keyframes la-doghouse-fx-mouth { 0% { opacity: 0; } 35% { opacity: 1; } 46% { opacity: 0; } 54% { opacity: 1; } 65%, 100% { opacity: 0; } }
@keyframes la-doghouse-shut { 0% { opacity: 1; } 35% { opacity: 0; } 46% { opacity: 1; } 54% { opacity: 0; } 65%, 100% { opacity: 1; } }
@keyframes la-doghouse-roof {
  0% { transform: none; }
  34% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38% { transform: translateY(-1.7px); }
  43% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  49% { transform: none; }
  53% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  57% { transform: translateY(-1.7px); }
  62% { transform: translateY(-1.7px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  68% { transform: none; }
  100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-doghouse .la-doghouse__fx-pup, .la-doghouse .la-doghouse__fx-cut, .la-doghouse .la-doghouse__fx-mouth, .la-doghouse .la-doghouse__shut, .la-doghouse .la-doghouse__roof { animation: none !important; } }
`

export function DoghouseIcon({ size = 24, animate, className, ...props }: DoghouseIconProps) {
  const id = `la-doghouse-${useId().replace(/\W/g, '')}`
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
      className={`la-doghouse${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-house`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <path fill="#fff" stroke="none" d="M-4-4h32v32h-32z" />
          <path className="la-doghouse__fx-cut" d="M12 10.8c1.2 0 2 .2 2.7.6.8-.5 2.3-.3 2.9.9.6 1.3.9 3.1.5 4.2-.3.7-1.3.7-1.9.2-.1 2.5-1.8 4.3-4.2 4.3s-4.1-1.8-4.2-4.3c-.6.5-1.6.5-1.9-.2-.4-1.1-.1-2.9.5-4.2.6-1.2 2.1-1.4 2.9-.9.7-.4 1.5-.6 2.7-.6z" fill="#000" stroke="#000" strokeWidth={2} />
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="-4" y="-4" width="32" height="32">
          <path fill="#fff" stroke="none" d="M-4-4h32v32h-32z" />
          <path d="M10.2 14.4v.5M13.8 14.4v.5" stroke="#000" strokeWidth={1.5} />
          <path className="la-doghouse__shut" d="M11.4 17.5h1.2l-.6.6z" stroke="#000" strokeWidth={1.2} />
          <ellipse className="la-doghouse__fx-mouth" cx="12" cy="18.2" rx="1.5" ry="1.9" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g mask={`url(#${id}-house)`}>
        <g className="la-doghouse__roof">
          <path d="m2 9.718 8.82-6.333a2 2 0 0 1 2.36 0L22 9.718" />
        </g>
        <path d="m20 8.282-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282" />
        <path d="M8.5 9.938a7 7 0 0 1 7 0" />
        <path d="M9 21v-5a3 3 0 0 1 6 0v5" />
      </g>
      <g className="la-doghouse__fx-pup">
        <path className="la-doghouse__fx-pup-head" mask={`url(#${id}-face)`} fill="currentColor" stroke="none" d="M12 10.8c1.2 0 2 .2 2.7.6.8-.5 2.3-.3 2.9.9.6 1.3.9 3.1.5 4.2-.3.7-1.3.7-1.9.2-.1 2.5-1.8 4.3-4.2 4.3s-4.1-1.8-4.2-4.3c-.6.5-1.6.5-1.9-.2-.4-1.1-.1-2.9.5-4.2.6-1.2 2.1-1.4 2.9-.9.7-.4 1.5-.6 2.7-.6z" />
      </g>
    </svg>
  )
}

export default DoghouseIcon
