import { type SVGProps } from 'react'

export interface LibraryIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Looking along the shelf: one book after another is tipped up out of the row and slides back in, until the last one,
// which stands up straight and leans back against its place.
const css = `
.la-library .la-library__lean { transform-box: view-box; transform-origin: 20px 20px; }
.la-library:hover .la-library__one, .la-library.la-on .la-library__one { animation: la-library-one 1s both; }
.la-library:hover .la-library__two, .la-library.la-on .la-library__two { animation: la-library-two 1s both; }
.la-library:hover .la-library__three, .la-library.la-on .la-library__three { animation: la-library-three 1s both; }
.la-library:hover .la-library__lean, .la-library.la-on .la-library__lean { animation: la-library-lean 1s both; }
@keyframes la-library-one {
  0%, 0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  17% { transform: translateY(-2px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  43%, 100% { transform: none; }
}
@keyframes la-library-two {
  0%, 10% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  27% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  53%, 100% { transform: none; }
}
@keyframes la-library-three {
  0%, 20% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  37% { transform: translateY(-4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  63%, 100% { transform: none; }
}
@keyframes la-library-lean {
  0%, 30% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 58% { transform: rotate(16deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  94%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-library .la-library__one, .la-library .la-library__two, .la-library .la-library__three, .la-library .la-library__lean { animation: none !important; } }
`

export function LibraryIcon({ size = 24, animate, className, ...props }: LibraryIconProps) {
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
      className={`la-library${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-library__lean" d="m16 6 4 14" />
      <path className="la-library__three" d="M12 6v14" />
      <path className="la-library__two" d="M8 8v12" />
      <path className="la-library__one" d="M4 4v16" />
    </svg>
  )
}

export default LibraryIcon
