import { type SVGProps, useId } from 'react'

export interface MessageSquareDotIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// They keep coming: the dot swells into a solid badge that counts the unread messages, one, two, three, and every new one knocks
// the bubble; then they are read and it is only a dot again.
// The badge, drawn bigger in a mask, keeps a clear edge round it.
const css = `
.la-message-square-dot .la-message-square-dot__fx-badge { opacity: 0; transform-box: view-box; transform-origin: 18.3px 6px; }
.la-message-square-dot .la-message-square-dot__fx-n1, .la-message-square-dot .la-message-square-dot__fx-n2, .la-message-square-dot .la-message-square-dot__fx-n3 { opacity: 0; }
.la-message-square-dot:hover .la-message-square-dot__jolt, .la-message-square-dot.la-on .la-message-square-dot__jolt { animation: la-message-square-dot-jolt 1.2s both; }
.la-message-square-dot:hover .la-message-square-dot__dot, .la-message-square-dot.la-on .la-message-square-dot__dot { animation: la-message-square-dot-dot 1.2s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-badge, .la-message-square-dot.la-on .la-message-square-dot__fx-badge { animation: la-message-square-dot-badge 1.2s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-n1, .la-message-square-dot.la-on .la-message-square-dot__fx-n1 { animation: la-message-square-dot-n1 1.2s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-n2, .la-message-square-dot.la-on .la-message-square-dot__fx-n2 { animation: la-message-square-dot-n2 1.2s both; }
.la-message-square-dot:hover .la-message-square-dot__fx-n3, .la-message-square-dot.la-on .la-message-square-dot__fx-n3 { animation: la-message-square-dot-n3 1.2s both; }
@keyframes la-message-square-dot-jolt {
  0%, 10.75% { transform: none; animation-timing-function: steps(1, end); }
  10.83% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  23.33%, 32.42% { transform: none; animation-timing-function: steps(1, end); }
  32.5% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45%, 54.08% { transform: none; animation-timing-function: steps(1, end); }
  54.17% { transform: translateY(1.2px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66.67%, 100% { transform: none; }
}
@keyframes la-message-square-dot-dot {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  9.17% { opacity: 0; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 1; }
}
@keyframes la-message-square-dot-badge {
  0% { opacity: 0; transform: scale(.68); animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; transform: scale(.68); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.17%, 32.42% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  41.67%, 54.08% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  54.17% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  63.33%, 80% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  90% { opacity: 1; transform: translate(.7px, 0) scale(.68); animation-timing-function: steps(1, end); }
  90.08%, 100% { opacity: 0; transform: translate(.7px, 0) scale(.68); }
}
@keyframes la-message-square-dot-n1 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.17% { opacity: 1; animation-timing-function: steps(1, end); }
  32.5%, 100% { opacity: 0; }
}
@keyframes la-message-square-dot-n2 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  32.5% { opacity: 1; animation-timing-function: steps(1, end); }
  54.17%, 100% { opacity: 0; }
}
@keyframes la-message-square-dot-n3 {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  54.17% { opacity: 1; animation-timing-function: steps(1, end); }
  90%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-message-square-dot .la-message-square-dot__jolt, .la-message-square-dot .la-message-square-dot__dot, .la-message-square-dot .la-message-square-dot__fx-badge, .la-message-square-dot .la-message-square-dot__fx-n1, .la-message-square-dot .la-message-square-dot__fx-n2, .la-message-square-dot .la-message-square-dot__fx-n3 { animation: none !important; } }
`

export function MessageSquareDotIcon({ size = 24, animate, className, ...props }: MessageSquareDotIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const haloId = `la-message-square-dot-halo-${uid}`
  const numberId = `la-message-square-dot-number-${uid}`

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
      className={`la-message-square-dot${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={haloId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <circle className="la-message-square-dot__fx-badge" cx="18.3" cy="6" r="7" fill="black" stroke="none" />
        </mask>
        <mask id={numberId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="white" stroke="none" />
          <g transform="translate(18.2 6)" stroke="black" strokeWidth={1.7}>
            <path className="la-message-square-dot__fx-n1" d="M-1.6-1.7.4-3.2V3.2" />
            <path className="la-message-square-dot__fx-n2" d="M-2.1-1.6C-2.1-4.2 2.1-4.1 2.1-1.3 2.1.5-2.1 1.6-2.1 3.1H2.3" />
            <path className="la-message-square-dot__fx-n3" d="M-1.9-2.5C-.9-3.8 2-3.5 2-1.6 2-.4.8-.1-.2-.1.9-.1 2.3.4 2.3 1.6 2.3 3.8-1.1 3.8-2.1 2.4" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${haloId})`}>
        <g className="la-message-square-dot__jolt">
          <path d="M12.7 3H4a2 2 0 0 0-2 2v16.286a.71.71 0 0 0 1.212.502l2.202-2.202A2 2 0 0 1 6.828 19H20a2 2 0 0 0 2-2v-4.7" />
        </g>
      </g>
      <circle className="la-message-square-dot__dot" cx="19" cy="6" r="3" />
      <g className="la-message-square-dot__fx-badge">
        <circle className="la-message-square-dot__fx-badge-disc" cx="18.3" cy="6" r="5.6" fill="currentColor" stroke="none" mask={`url(#${numberId})`} />
      </g>
    </svg>
  )
}

export default MessageSquareDotIcon
