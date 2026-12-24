import { useId, type SVGProps } from 'react'

export interface FileTextIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// A quick read: a flick and the text runs up the page until a picture comes by, the sun over the hills in solid ink; you stop to look
// at it, then another flick and the next page of text rolls in.
// What comes in last is the same three lines, so the scroll can start again. All of it is clipped to the inside of the page.
const css = `
.la-file-text__fx-more { opacity: 0; }
.la-file-text:hover .la-file-text__scroll, .la-file-text.la-on .la-file-text__scroll { animation: la-file-text-scroll 1.25s both; }
.la-file-text:hover .la-file-text__fx-more, .la-file-text.la-on .la-file-text__fx-more { animation: la-file-text-show 1.25s both; }
@keyframes la-file-text-show {
  0%, 0.5% { opacity: 0; }
  0.6%, 97% { opacity: 1; }
  97.1%, 100% { opacity: 0; }
}
@keyframes la-file-text-scroll {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .1, 1); }
  36%, 56% { transform: translateY(-15px); animation-timing-function: cubic-bezier(.4, 0, .15, 1); }
  97% { transform: translateY(-30px); animation-timing-function: steps(1, end); }
  97.1%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-file-text .la-file-text__scroll, .la-file-text .la-file-text__fx-more { animation: none !important; } }
`

export function FileTextIcon({ size = 24, animate, className, ...props }: FileTextIconProps) {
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
      className={`la-file-text${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`la-file-text-page-${id}`}><path d="M5 3h7.6v6.4H19V21H5z" /></clipPath>
        <mask id={`la-file-text-view-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="60">
          <rect width="24" height="60" fill="#fff" stroke="none" />
          <circle cx="10.2" cy="28.6" r="1.4" fill="#000" stroke="none" />
          <path d="m6 34.2 3.4-3 2 1.6 3.4-4 4.6 5" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
      <path d="M14 2v5a1 1 0 0 0 1 1h5" />
      <g clipPath={`url(#la-file-text-page-${id})`}>
        <g className="la-file-text__scroll">
          <path d="M10 9H8" />
          <path d="M16 13H8" />
          <path d="M16 17H8" />
          <g className="la-file-text__fx-more">
            <path className="la-file-text__fx-more-text" d="M12 21H8M10 39H8M16 43H8M16 47H8" />
            <rect className="la-file-text__fx-more-view" x="7" y="25.2" width="10" height="8.4" rx="1" fill="currentColor" stroke="none" mask={`url(#la-file-text-view-${id})`} />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default FileTextIcon
