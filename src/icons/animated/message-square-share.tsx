import { type SVGProps, useId } from 'react'

export interface MessageSquareShareIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Passed on: the arrow is drawn back into the bubble and folds into a paper plane, which hangs a moment, then takes off through the
// open corner and is gone; a new arrow shoots out after it.
// The plane leaves the frame on purpose.
const css = `
.la-message-square-share { overflow: visible; }
.la-message-square-share .la-message-square-share__arrow { transform-box: view-box; transform-origin: 16px 9px; }
.la-message-square-share .la-message-square-share__fx-plane { opacity: 0; transform-box: view-box; transform-origin: 11.5px 11.5px; }
.la-message-square-share:hover .la-message-square-share__kick, .la-message-square-share.la-on .la-message-square-share__kick { animation: la-message-square-share-kick 1.15s both; }
.la-message-square-share:hover .la-message-square-share__arrow, .la-message-square-share.la-on .la-message-square-share__arrow { animation: la-message-square-share-arrow 1.15s both; }
.la-message-square-share:hover .la-message-square-share__fx-plane, .la-message-square-share.la-on .la-message-square-share__fx-plane { animation: la-message-square-share-plane 1.15s both; }
@keyframes la-message-square-share-kick {
  0%, 34.7% { transform: none; animation-timing-function: steps(1, end); }
  34.78% { transform: translate(-1px, 1px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.43%, 100% { transform: none; }
}
@keyframes la-message-square-share-arrow {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  13.04% { opacity: 1; transform: translate(-4px, 4px) scale(.5); animation-timing-function: steps(1, end); }
  13.13% { opacity: 0; transform: translate(-6px, 6px) scale(.3); animation-timing-function: steps(1, end); }
  64.35% { opacity: 1; transform: translate(-5px, 5px) scale(.3); animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  86.96%, 100% { opacity: 1; transform: none; }
}
@keyframes la-message-square-share-plane {
  0% { opacity: 0; transform: scale(.4); animation-timing-function: steps(1, end); }
  13.04% { opacity: 1; transform: scale(.4); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.35% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  33.04% { opacity: 1; transform: translate(-1.5px, 1.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  52.17% { opacity: 1; transform: translate(15px, -15px); animation-timing-function: linear; }
  57.39% { opacity: 1; transform: translate(19px, -19px); animation-timing-function: steps(1, end); }
  57.48%, 100% { opacity: 0; transform: translate(19px, -19px); }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-share .la-message-square-share__kick, .la-message-square-share .la-message-square-share__arrow, .la-message-square-share .la-message-square-share__fx-plane { animation: none !important; } }
`

export function MessageSquareShareIcon({ size = 24, animate, className, ...props }: MessageSquareShareIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const foldId = `la-message-square-share-fold-${uid}`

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
      className={`la-message-square-share${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={foldId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="white" strokeWidth={4} />
          <path d="M19.4 4.6 10.9 13.1" stroke="black" strokeWidth={2.4} />
        </mask>
      </defs>
      <g className="la-message-square-share__kick">
        <path d="M12 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4" />
      </g>
      <g className="la-message-square-share__arrow">
        <path d="M16 3h6v6" />
        <path d="m16 9 6-6" />
      </g>
      <g className="la-message-square-share__fx-plane">
        <g mask={`url(#${foldId})`} transform="translate(5 4.6) scale(.56)" strokeWidth={2.6}>
          <path className="la-message-square-share__fx-plane-body" fill="currentColor" d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
        </g>
      </g>
    </svg>
  )
}

export default MessageSquareShareIcon
