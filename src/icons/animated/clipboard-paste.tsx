import { useId, type SVGProps } from 'react'

export interface ClipboardPasteIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Pasted: a block of text drops from above and is slapped down on the board, which dips under it. Then the arrow
// fires and pushes the block out through the gap in the side.
const css = `
.la-clipboard-paste { overflow: visible; }
.la-clipboard-paste .la-clipboard-paste__fx-block { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-paste .la-clipboard-paste__fx-gap { opacity: 0; transform-box: view-box; transform-origin: 12px 14px; }
.la-clipboard-paste:hover .la-clipboard-paste__all, .la-clipboard-paste.la-on .la-clipboard-paste__all { animation: la-clipboard-paste-all 1.15s both; }
.la-clipboard-paste:hover .la-clipboard-paste__arrow, .la-clipboard-paste.la-on .la-clipboard-paste__arrow { animation: la-clipboard-paste-arrow 1.15s both; }
.la-clipboard-paste:hover .la-clipboard-paste__fx-block, .la-clipboard-paste.la-on .la-clipboard-paste__fx-block { animation: la-clipboard-paste-block 1.15s both; }
.la-clipboard-paste:hover .la-clipboard-paste__fx-gap, .la-clipboard-paste.la-on .la-clipboard-paste__fx-gap { animation: la-clipboard-paste-gap 1.15s both; }
@keyframes la-clipboard-paste-all {
  0%, 32% { transform: none; animation-timing-function: ease-out; }
  36%, 42% { transform: translateY(1px); animation-timing-function: ease-out; }
  50%, 100% { transform: none; }
}
@keyframes la-clipboard-paste-arrow {
  0% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  14%, 56% { transform: translateX(-5px); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  76%, 100% { transform: none; }
}
@keyframes la-clipboard-paste-block {
  0%, 9.9% { opacity: 0; transform: translate(7px, -9px) rotate(16deg); animation-timing-function: steps(1, end); }
  10%, 14% { opacity: 1; transform: translate(7px, -9px) rotate(16deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  34%, 54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  74% { opacity: 1; transform: translate(16px, 0); animation-timing-function: linear; }
  79%, 100% { opacity: 0; transform: translate(18px, 0); }
}
@keyframes la-clipboard-paste-gap {
  0%, 9.9% { opacity: 0; transform: translate(7px, -9px) rotate(16deg); animation-timing-function: steps(1, end); }
  10%, 14% { opacity: 1; transform: translate(7px, -9px) rotate(16deg); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  34%, 54% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .7, 1); }
  74% { opacity: 1; transform: translate(16px, 0); animation-timing-function: linear; }
  79%, 100% { opacity: 0; transform: translate(18px, 0); }
}
@media (prefers-reduced-motion: reduce) { .la-clipboard-paste .la-clipboard-paste__all, .la-clipboard-paste .la-clipboard-paste__arrow, .la-clipboard-paste .la-clipboard-paste__fx-block, .la-clipboard-paste .la-clipboard-paste__fx-gap { animation: none !important; } }
`

export function ClipboardPasteIcon({ size = 24, animate, className, ...props }: ClipboardPasteIconProps) {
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
      className={`la-clipboard-paste${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`la-clipboard-paste-behind-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <rect className="la-clipboard-paste__fx-gap" x="5.5" y="7" width="13" height="13.5" rx="2" fill="#000" stroke="none" />
        </mask>
        <mask id={`la-clipboard-paste-text-${id}`} maskUnits="userSpaceOnUse" x="-24" y="-24" width="72" height="72">
          <rect x="-24" y="-24" width="72" height="72" fill="#fff" stroke="none" />
          <path d="M9.6 10.8h4.8M9.6 13.5h4.8M9.6 16.2h2" stroke="#000" strokeWidth={1.3} />
        </mask>
      </defs>
      <g className="la-clipboard-paste__all">
        <g mask={`url(#la-clipboard-paste-behind-${id})`}>
          <g className="la-clipboard-paste__arrow">
            <path d="M12 14h8" />
            <path d="m17 17 3-3-3-3" />
          </g>
          <path d="M16 4h2a2 2 0 0 1 2 2v2.37" />
          <path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.37" />
          <rect x="8" y="2" width="8" height="4" rx="1" />
        </g>
        <rect className="la-clipboard-paste__fx-block" mask={`url(#la-clipboard-paste-text-${id})`} x="7" y="8" width="10" height="11" rx="1" fill="currentColor" stroke="none" />
      </g>
    </svg>
  )
}

export default ClipboardPasteIcon
