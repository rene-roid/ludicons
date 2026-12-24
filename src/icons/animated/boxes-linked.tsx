import { useId } from 'react'
import type { SVGProps } from 'react'

export interface BoxesLinkedIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Linked: the box that holds the data is solid. The top one fills up and sends a packet down its link: a bead runs
// down the wire, round the bend and across the gap as the box empties, and the bottom box is nudged and fills up in
// its turn; then it answers with a packet up its own link, and the top box fills up again.
const css = `
.la-boxes-linked .la-boxes-linked__fx-data-a, .la-boxes-linked .la-boxes-linked__fx-data-b { opacity: 0; }
.la-boxes-linked .la-boxes-linked__fx-packet-a, .la-boxes-linked .la-boxes-linked__fx-packet-b { transform: scale(0); }
.la-boxes-linked .la-boxes-linked__fx-packet-a, .la-boxes-linked .la-boxes-linked__fx-packet-b { transform-box: fill-box; transform-origin: center; }
.la-boxes-linked:hover .la-boxes-linked__level-a, .la-boxes-linked.la-on .la-boxes-linked__level-a { animation: la-boxes-linked-level-a 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__level-b, .la-boxes-linked.la-on .la-boxes-linked__level-b { animation: la-boxes-linked-level-b 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__fx-data-a, .la-boxes-linked.la-on .la-boxes-linked__fx-data-a { animation: la-boxes-linked-data-a 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__fx-data-b, .la-boxes-linked.la-on .la-boxes-linked__fx-data-b { animation: la-boxes-linked-data-b 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__fx-packet-a, .la-boxes-linked.la-on .la-boxes-linked__fx-packet-a { animation: la-boxes-linked-packet-a 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__fx-packet-b, .la-boxes-linked.la-on .la-boxes-linked__fx-packet-b { animation: la-boxes-linked-packet-b 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__box-b, .la-boxes-linked.la-on .la-boxes-linked__box-b { animation: la-boxes-linked-box-b 1.2s both; }
.la-boxes-linked:hover .la-boxes-linked__box-a, .la-boxes-linked.la-on .la-boxes-linked__box-a { animation: la-boxes-linked-box-a 1.2s both; }
@keyframes la-boxes-linked-level-a {
  0%, 1.25% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  9.17%, 11.67% { transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  23.33% { transform: none; animation-timing-function: steps(1, end); }
  69.17% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  77.5%, 81.67% { transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-boxes-linked-level-b {
  0%, 31.25% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  39.58%, 43.33% { transform: translateY(-10.5px); animation-timing-function: cubic-bezier(.45, 0, .25, 1); }
  55.83%, 100% { transform: none; }
}
@keyframes la-boxes-linked-data-a {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  1.25% { opacity: 1; animation-timing-function: steps(1, end); }
  23.75% { opacity: 0; animation-timing-function: steps(1, end); }
  69.17% { opacity: 1; animation-timing-function: steps(1, end); }
  97.92%, 100% { opacity: 0; }
}
@keyframes la-boxes-linked-data-b {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  31.25% { opacity: 1; animation-timing-function: steps(1, end); }
  56.25%, 100% { opacity: 0; }
}
@keyframes la-boxes-linked-packet-a {
  0%, 0% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  8.33% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  17.33% { transform: translate(0px, 5.4px); animation-timing-function: linear; }
  20% { transform: translate(0.586px, 6.814px); animation-timing-function: linear; }
  22.67% { transform: translate(2px, 7.4px); animation-timing-function: linear; }
  26.17% { transform: translate(4px, 7.4px); animation-timing-function: linear; }
  31% { transform: translate(6px, 7.4px); animation-timing-function: linear; }
  32.67%, 100% { transform: translate(6px, 7.4px) scale(0); }
}
@keyframes la-boxes-linked-packet-b {
  0%, 38% { transform: scale(0); animation-timing-function: cubic-bezier(.2, .8, .3, 1); }
  46.33% { transform: translate(0px, 0px); animation-timing-function: cubic-bezier(.5, 0, 1, 1); }
  54.5% { transform: translate(0px, -2.4px); animation-timing-function: linear; }
  57.33% { transform: translate(-0.586px, -3.814px); animation-timing-function: linear; }
  60.17% { transform: translate(-2px, -4.4px); animation-timing-function: linear; }
  63.83% { transform: translate(-4px, -4.4px); animation-timing-function: linear; }
  69% { transform: translate(-5.8px, -4.4px); animation-timing-function: linear; }
  70.67%, 100% { transform: translate(-5.8px, -4.4px) scale(0); }
}
@keyframes la-boxes-linked-box-b {
  0%, 31.5% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  35.83% { transform: translate(0.8px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50%, 100% { transform: none; }
}
@keyframes la-boxes-linked-box-a {
  0%, 69.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  73.67% { transform: translate(-0.7px, 0px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  88.33%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-boxes-linked .la-boxes-linked__level-a, .la-boxes-linked .la-boxes-linked__level-b, .la-boxes-linked .la-boxes-linked__fx-data-a, .la-boxes-linked .la-boxes-linked__fx-data-b, .la-boxes-linked .la-boxes-linked__fx-packet-a, .la-boxes-linked .la-boxes-linked__fx-packet-b, .la-boxes-linked .la-boxes-linked__box-b, .la-boxes-linked .la-boxes-linked__box-a { animation: none !important; } }
`

export function BoxesLinkedIcon({ size = 24, animate, className, ...props }: BoxesLinkedIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const openaId = `la-boxes-linked-opena-${uid}`
  const openbId = `la-boxes-linked-openb-${uid}`
  const edgesId = `la-boxes-linked-edges-${uid}`
  const fullaId = `la-boxes-linked-fulla-${uid}`
  const fullbId = `la-boxes-linked-fullb-${uid}`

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
      className={`la-boxes-linked${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={fullaId}>
          <path className="la-boxes-linked__level-a" d="M0 12h12v11H0z" />
        </clipPath>
        <clipPath id={fullbId}>
          <path className="la-boxes-linked__level-b" d="M12 23h12v11H12z" />
        </clipPath>
        <mask id={openaId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#${fullaId})`}>
            <path className="la-boxes-linked__fx-data-a" fill="#000" stroke="none" d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.052z" />
          </g>
        </mask>
        <mask id={openbId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g clipPath={`url(#${fullbId})`}>
            <path className="la-boxes-linked__fx-data-b" fill="#000" stroke="none" d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.051z" />
          </g>
        </mask>
        <mask id={edgesId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <path stroke="#000" strokeWidth={1.5} d="M3.6 5 6 6.4 8.4 5M6 6.4v2.8M15.6 16l2.4 1.4 2.4-1.4M18 17.4v2.8" />
        </mask>
      </defs>
      <g className="la-boxes-linked__box-b">
        <g mask={`url(#${openbId})`}>
          <path d="M14 6h2a2 2 0 0 1 2 2v5" />
          <path d="M14.21 15.202 18 17.4V22" />
          <path d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.051z" />
          <path d="m18 17.4 3.79-2.198" />
        </g>
        <g mask={`url(#${edgesId})`}>
          <g clipPath={`url(#${fullbId})`}>
            <path className="la-boxes-linked__fx-data-b" fill="currentColor" stroke="none" d="M14.796 14.611A1.6 1.6 0 0 0 14 15.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 22 19.008v-3.013a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.051z" />
          </g>
        </g>
      </g>
      <g className="la-boxes-linked__box-a">
        <g mask={`url(#${openaId})`}>
          <path d="M2.21 4.202 6 6.4V16a2 2 0 0 0 2 2h2" />
          <path d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.052z" />
          <path d="m6 6.4 3.79-2.198" />
        </g>
        <g mask={`url(#${edgesId})`}>
          <g clipPath={`url(#${fullaId})`}>
            <path className="la-boxes-linked__fx-data-a" fill="currentColor" stroke="none" d="M2.796 3.611A1.6 1.6 0 0 0 2 4.995v3.013a1.6 1.6 0 0 0 .797 1.384l2.4 1.392a1.6 1.6 0 0 0 1.606 0l2.4-1.392A1.6 1.6 0 0 0 10 8.008V4.995a1.6 1.6 0 0 0-.796-1.384l-2.4-1.394a1.6 1.6 0 0 0-1.514-.052z" />
          </g>
        </g>
      </g>
      <path className="la-boxes-linked__fx-packet-a" strokeWidth={4.6} d="M6 10.6h.01" />
      <path className="la-boxes-linked__fx-packet-b" strokeWidth={4.6} d="M18 10.4h.01" />
    </svg>
  )
}

export default BoxesLinkedIcon
