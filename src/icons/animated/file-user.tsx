import { useId, type SVGProps } from 'react'

export interface FileUserIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Whose file it is: the person drops out of the foot of the page, then comes back up onto it, head first with the shoulders just
// behind (as in user and square-user).
const css = `
.la-file-user:hover .la-file-user__head, .la-file-user.la-on .la-file-user__head { animation: la-file-user-head .85s both; }
.la-file-user:hover .la-file-user__shoulders, .la-file-user.la-on .la-file-user__shoulders { animation: la-file-user-shoulders .85s both; }
@keyframes la-file-user-head {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  27.06%, 35.29% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  74.12%, 100% { transform: none; }
}
@keyframes la-file-user-shoulders {
  0% { transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, .8); }
  27.06%, 49.41% { transform: translateY(11px); animation-timing-function: cubic-bezier(.2, .7, .2, 1); }
  88.24%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-user .la-file-user__head, .la-file-user .la-file-user__shoulders { animation: none !important; } }
`

export function FileUserIcon({ size = 24, animate, className, ...props }: FileUserIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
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
      className={`la-file-user${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-user-foot-${uid}`}>
          <path d="M4 2h16v20H4z" />
        </clipPath>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-user-foot-${uid})`}>
        <path className="la-file-user__shoulders" d="M16 22a4 4 0 0 0-8 0" />
        <circle className="la-file-user__head" cx="12" cy="15" r="3" />
      </g>
    </svg>
  )
}

export default FileUserIcon
