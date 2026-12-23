import type { SVGProps } from 'react'

export interface MailboxIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// You've got mail: the box is thumped down by the post landing in it and its flag swings up to stand on the
// roof; it holds, then the flag swings back down.
const css = `
.la-mailbox__flag { transform-box: view-box; transform-origin: 15px 9px; }
.la-mailbox:hover .la-mailbox__box, .la-mailbox.la-on .la-mailbox__box { animation: la-mailbox-thump 1.1s both; }
.la-mailbox:hover .la-mailbox__flag, .la-mailbox.la-on .la-mailbox__flag { animation: la-mailbox-flag 1.1s both; }
@keyframes la-mailbox-thump {
  0%, 8% { transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  20% { transform: translateY(3px); animation-timing-function: linear; }
  26% { transform: translateY(3px); animation-timing-function: cubic-bezier(.45, 0, .3, 1); }
  46%, 100% { transform: none; }
}
@keyframes la-mailbox-flag {
  0%, 16% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  42%, 66% { transform: translateY(-3.6px) rotate(-90deg) scale(1.25); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  86%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mailbox .la-mailbox__box, .la-mailbox .la-mailbox__flag { animation: none !important; } }
`

export function MailboxIcon({ size = 24, animate, className, ...props }: MailboxIconProps) {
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
      className={`la-mailbox${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-mailbox__box">
        <path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4z" />
        <path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2" />
        <line x1="6" x2="7" y1="10" y2="10" />
        <polyline className="la-mailbox__flag" points="15,9 18,9 18,11" />
      </g>
    </svg>
  )
}

export default MailboxIcon
