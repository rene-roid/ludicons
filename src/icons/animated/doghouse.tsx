import { type SVGProps, useId } from 'react'

export interface DoghouseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Somebody is home: a pup looks out of the doorway, blinks once at you, and goes back inside.
const css = `
.la-doghouse .la-doghouse__fx-pup, .la-doghouse .la-doghouse__fx-cut { transform-box: view-box; transform-origin: 12px 20px; transform: scale(0); }
.la-doghouse .la-doghouse__look { transform-box: view-box; transform-origin: 12px 20px; }
.la-doghouse .la-doghouse__eyes { transform-box: view-box; transform-origin: 12px 14.65px; }
.la-doghouse:hover .la-doghouse__fx-pup, .la-doghouse.la-on .la-doghouse__fx-pup { animation: la-doghouse-fx-pup 1.15s both; }
.la-doghouse:hover .la-doghouse__fx-cut, .la-doghouse.la-on .la-doghouse__fx-cut { animation: la-doghouse-fx-pup 1.15s both; }
.la-doghouse:hover .la-doghouse__look, .la-doghouse.la-on .la-doghouse__look { animation: la-doghouse-look 1.15s both; }
.la-doghouse:hover .la-doghouse__eyes, .la-doghouse.la-on .la-doghouse__eyes { animation: la-doghouse-eyes 1.15s both; }
@keyframes la-doghouse-fx-pup {
  0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  28.7%, 68.7% { transform: scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91%, 100% { transform: scale(0); }
}
@keyframes la-doghouse-look {
  0% { transform: none; animation-timing-function: steps(1, end); }
  0.09% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  28.7%, 68.7% { transform: scale(.92); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  93.91% { transform: scale(0); animation-timing-function: steps(1, end); }
  95.65%, 100% { transform: none; }
}
@keyframes la-doghouse-eyes {
  0%, 45.22% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50.43%, 53.04% { transform: scaleY(.15); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  59.13%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-doghouse .la-doghouse__fx-pup, .la-doghouse .la-doghouse__fx-cut, .la-doghouse .la-doghouse__look, .la-doghouse .la-doghouse__eyes { animation: none !important; } }
`

export function DoghouseIcon({ size = 24, animate, className, ...props }: DoghouseIconProps) {
  const id = `la-doghouse-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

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
        <mask id={`${id}-house`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path className="la-doghouse__fx-cut" d="M12 10.8c1.2 0 2 .2 2.7.6.8-.5 2.3-.3 2.9.9.6 1.3.9 3.1.5 4.2-.3.7-1.3.7-1.9.2-.1 2.5-1.8 4.3-4.2 4.3s-4.1-1.8-4.2-4.3c-.6.5-1.6.5-1.9-.2-.4-1.1-.1-2.9.5-4.2.6-1.2 2.1-1.4 2.9-.9.7-.4 1.5-.6 2.7-.6z" fill="#000" stroke="#000" strokeWidth={2} />
        </mask>
        <mask id={`${id}-face`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <g className="la-doghouse__look">
            <path className="la-doghouse__eyes" d="M10.2 14.4v.5M13.8 14.4v.5" stroke="#000" strokeWidth={1.5} />
            <path d="M11.4 17.5h1.2l-.6.6z" stroke="#000" strokeWidth={1.2} />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-house)`}>
        <path d="m2 9.718 8.82-6.333a2 2 0 0 1 2.36 0L22 9.718" />
        <path d="m20 8.282-1.007 10.902A2 2 0 0 1 17 21H7a2 2 0 0 1-1.992-1.816L4 8.282" />
        <path d="M8.5 9.938a7 7 0 0 1 7 0" />
        <path d="M9 21v-5a3 3 0 0 1 6 0v5" />
      </g>
      <g mask={`url(#${id}-face)`}>
        <path className="la-doghouse__fx-pup" fill="currentColor" stroke="none" d="M12 10.8c1.2 0 2 .2 2.7.6.8-.5 2.3-.3 2.9.9.6 1.3.9 3.1.5 4.2-.3.7-1.3.7-1.9.2-.1 2.5-1.8 4.3-4.2 4.3s-4.1-1.8-4.2-4.3c-.6.5-1.6.5-1.9-.2-.4-1.1-.1-2.9.5-4.2.6-1.2 2.1-1.4 2.9-.9.7-.4 1.5-.6 2.7-.6z" />
      </g>
    </svg>
  )
}

export default DoghouseIcon
