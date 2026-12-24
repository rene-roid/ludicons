import { useId, type SVGProps } from 'react'

export interface FileDatabaseIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Imported: a little page drops out of the file into the open drum and the lower disk turns solid, a second one drops in and the
// upper disk turns solid; the full drum stands a beat, then is read out again and drains.
const css = `
.la-file-database__fx-doc-1, .la-file-database__fx-doc-2 { transform-box: view-box; transform-origin: 0 0; }
.la-file-database__fx-doc-1, .la-file-database__fx-doc-2, .la-file-database__fx-level { opacity: 0; }
.la-file-database:hover .la-file-database__stack, .la-file-database.la-on .la-file-database__stack { animation: la-file-database-stack 1.2s both; }
.la-file-database:hover .la-file-database__mid, .la-file-database.la-on .la-file-database__mid { animation: la-file-database-mid 1.2s both; }
.la-file-database:hover .la-file-database__fx-doc-1, .la-file-database.la-on .la-file-database__fx-doc-1 { animation: la-file-database-doc-1 1.2s both; }
.la-file-database:hover .la-file-database__fx-doc-2, .la-file-database.la-on .la-file-database__fx-doc-2 { animation: la-file-database-doc-2 1.2s both; }
.la-file-database:hover .la-file-database__fx-level, .la-file-database.la-on .la-file-database__fx-level { animation: la-file-database-level 1.2s both; }
@keyframes la-file-database-doc-1 {
  0% { opacity: 0; transform: translate(8.2px, 6.2px) scale(.4); animation-timing-function: steps(1, end); }
  2% { opacity: 1; transform: translate(8.2px, 6.2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  9% { opacity: 1; transform: translate(8.2px, 6.2px); animation-timing-function: linear; }
  11% { opacity: 1; transform: translate(8.2px, 6.2px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  24% { opacity: 1; transform: translate(7px, 19px); animation-timing-function: steps(1, end); }
  24.1%, 100% { opacity: 0; transform: translate(7px, 19px); }
}
@keyframes la-file-database-doc-2 {
  0% { opacity: 0; transform: translate(8.2px, 6.2px) scale(.4); animation-timing-function: steps(1, end); }
  26% { opacity: 1; transform: translate(8.2px, 6.2px) scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  33% { opacity: 1; transform: translate(8.2px, 6.2px); animation-timing-function: linear; }
  35% { opacity: 1; transform: translate(8.2px, 6.2px); animation-timing-function: cubic-bezier(.5, 0, 1, .7); }
  48% { opacity: 1; transform: translate(7px, 19px); animation-timing-function: steps(1, end); }
  48.1%, 100% { opacity: 0; transform: translate(7px, 19px); }
}
@keyframes la-file-database-stack {
  0%, 22% { transform: none; animation-timing-function: steps(1, end); }
  22.1% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30%, 46% { transform: none; animation-timing-function: steps(1, end); }
  46.1% { transform: translateY(1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  54%, 100% { transform: none; }
}
@keyframes la-file-database-level {
  0%, 22% { opacity: 0; transform: translateY(8px); animation-timing-function: steps(1, end); }
  22.1% { opacity: 1; transform: translateY(8px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  32%, 46% { opacity: 1; transform: translateY(4px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  56%, 72% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.3, 0, .2, 1); }
  94% { opacity: 1; transform: translateY(8px); animation-timing-function: steps(1, end); }
  94.1%, 100% { opacity: 0; transform: translateY(8px); }
}
@keyframes la-file-database-mid {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  48% { opacity: 0; animation-timing-function: steps(1, end); }
  81% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@media (prefers-reduced-motion: reduce) { .la-file-database .la-file-database__stack, .la-file-database .la-file-database__mid, .la-file-database .la-file-database__fx-doc-1, .la-file-database .la-file-database__fx-doc-2, .la-file-database .la-file-database__fx-level { animation: none !important; } }
`

export function FileDatabaseIcon({ size = 24, animate, className, ...props }: FileDatabaseIconProps) {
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
      className={`la-file-database${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-file-database-cut-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" stroke="none" />
          <path d="M2 16a5 2 0 0 0 10 0" stroke="#000" strokeWidth={1.4} />
        </mask>
        <clipPath id={`la-file-database-body-${id}`}><path d="M2 12a5 2 0 0 0 10 0v8a5 2 0 0 1-10 0z" /></clipPath>
        <clipPath id={`la-file-database-mouth-${id}`}><path d="M0 0h24v12H12a5 2 0 0 1-10 0H0z" /></clipPath>
      </defs>
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <path d="M4 6.3V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-2.43" />
      <g className="la-file-database__stack">
        <g mask={`url(#la-file-database-cut-${id})`}>
          <g clipPath={`url(#la-file-database-body-${id})`}>
            <path className="la-file-database__fx-level" d="M2 12a5 2 0 0 0 10 0v12H2z" fill="currentColor" stroke="none" />
          </g>
        </g>
        <path d="M12 12v8a5 2 0 0 1-10 0v-8" />
        <path className="la-file-database__mid" d="M12 16a5 2 0 0 1-10 0" />
        <ellipse cx="7" cy="12" rx="5" ry="2" />
      </g>
      <g clipPath={`url(#la-file-database-mouth-${id})`} fill="currentColor" stroke="none">
        <path className="la-file-database__fx-doc-1" d="M-2.2-2.8H.3L2.2-.9v3.7h-4.4z" />
        <path className="la-file-database__fx-doc-2" d="M-2.2-2.8H.3L2.2-.9v3.7h-4.4z" />
      </g>
    </svg>
  )
}

export default FileDatabaseIcon
