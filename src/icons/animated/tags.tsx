import { useId, type SVGProps } from 'react'

export interface TagsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Dyed in one go: colour pours out of the hole of the front tag until it is solid, spills over onto the one behind, and
// then washes out again from the hole outwards.
const css = `
.la-tags .la-tags__fx-dye { opacity: 0; }
.la-tags .la-tags__pour, .la-tags .la-tags__wash { transform-box: view-box; transform-origin: 10.5px 6.5px; }
.la-tags .la-tags__pour2, .la-tags .la-tags__wash2 { transform-box: view-box; transform-origin: 2px 6px; }
.la-tags:hover .la-tags__hole, .la-tags.la-on .la-tags__hole { animation: la-tags-hide 1.2s both; }
.la-tags:hover .la-tags__fx-dye, .la-tags.la-on .la-tags__fx-dye { animation: la-tags-dye 1.2s both; }
.la-tags:hover .la-tags__pour, .la-tags.la-on .la-tags__pour { animation: la-tags-pour 1.2s both; }
.la-tags:hover .la-tags__wash, .la-tags.la-on .la-tags__wash { animation: la-tags-wash 1.2s both; }
.la-tags:hover .la-tags__pour2, .la-tags.la-on .la-tags__pour2 { animation: la-tags-pour2 1.2s both; }
.la-tags:hover .la-tags__wash2, .la-tags.la-on .la-tags__wash2 { animation: la-tags-wash2 1.2s both; }
@keyframes la-tags-hide {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9% { opacity: 0; animation-timing-function: steps(1, end); }
  65%, 100% { opacity: 1; }
}
@keyframes la-tags-dye {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  99%, 100% { opacity: 0; }
}
@keyframes la-tags-pour {
  0%, 3% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  28%, 100% { transform: none; }
}
@keyframes la-tags-wash {
  0%, 58% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  82%, 100% { transform: none; }
}
@keyframes la-tags-pour2 {
  0%, 24% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-tags-wash2 {
  0%, 72% { transform: scale(0); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  95%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-tags .la-tags__hole, .la-tags .la-tags__fx-dye, .la-tags .la-tags__pour, .la-tags .la-tags__wash, .la-tags .la-tags__pour2, .la-tags .la-tags__wash2 { animation: none !important; } }
`

export function TagsIcon({ size = 24, animate, className, ...props }: TagsIconProps) {
  const id = `la-tags-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-tags${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-front`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-tags__pour" cx="10.5" cy="6.5" r="14" fill="#fff" stroke="none" />
          <circle cx="10.5" cy="6.5" r="1.4" fill="#000" stroke="none" />
          <circle className="la-tags__wash" cx="10.5" cy="6.5" r="14" fill="#000" stroke="none" />
        </mask>
        {/* the tag behind keeps a gap of paper to the one in front */}
        <mask id={`${id}-back`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <circle className="la-tags__pour2" cx="2" cy="6" r="22" fill="#fff" stroke="none" />
          <path fill="#000" stroke="#000" strokeWidth={5} d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
          <path fill="#000" stroke="none" d="m9 23.6 9-9V24H9z" />
          <circle className="la-tags__wash2" cx="2" cy="6" r="22" fill="#000" stroke="none" />
        </mask>
      </defs>
      <path d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
      <path d="M2 7v6.172a2 2 0 0 0 .586 1.414l6.71 6.71a2.4 2.4 0 0 0 3.191.193" />
      <circle className="la-tags__hole" cx="10.5" cy="6.5" r=".5" fill="currentColor" />
      <g fill="currentColor" stroke="none">
        <g mask={`url(#${id}-front)`}>
          <path className="la-tags__fx-dye" d="M13.172 2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 6 9.172V3a1 1 0 0 1 1-1z" />
        </g>
        <g mask={`url(#${id}-back)`}>
          <path className="la-tags__fx-dye" d="M2 6.2h7.172v-.2a2 2 0 0 1 1.414.586l6.71 6.71a2.4 2.4 0 0 1 0 3.408l-4.592 4.592a2.4 2.4 0 0 1-3.408 0l-6.71-6.71A2 2 0 0 1 2 13.172z" />
        </g>
      </g>
    </svg>
  )
}

export default TagsIcon
