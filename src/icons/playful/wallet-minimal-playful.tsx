import { useId, type SVGProps } from 'react'

export interface WalletMinimalPlayfulIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Nothing left in it: a moth flutters up out of the empty wallet, loops round, settles on the front of it, opens and
// closes its wings, and flies back up and in at the top.
const css = `
.la-wallet-minimal-playful { overflow: visible; }
.la-wallet-minimal-playful .la-wallet-minimal-playful__fx-top, .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-free { opacity: 0; }
.la-wallet-minimal-playful .la-wallet-minimal-playful__fx-moth, .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-wings { transform-box: view-box; transform-origin: 0px 0px; opacity: 0; }
.la-wallet-minimal-playful:hover .la-wallet-minimal-playful__fx-top, .la-wallet-minimal-playful.la-on .la-wallet-minimal-playful__fx-top { animation: la-wallet-minimal-playful-fx-top 1.35s steps(1, end) both; }
.la-wallet-minimal-playful:hover .la-wallet-minimal-playful__fx-free, .la-wallet-minimal-playful.la-on .la-wallet-minimal-playful__fx-free { animation: la-wallet-minimal-playful-fx-free 1.35s steps(1, end) both; }
.la-wallet-minimal-playful:hover .la-wallet-minimal-playful__fx-moth, .la-wallet-minimal-playful.la-on .la-wallet-minimal-playful__fx-moth { animation: la-wallet-minimal-playful-fx-moth 1.35s both; }
.la-wallet-minimal-playful:hover .la-wallet-minimal-playful__fx-wings, .la-wallet-minimal-playful.la-on .la-wallet-minimal-playful__fx-wings { animation: la-wallet-minimal-playful-fx-wings 1.35s both; }
@keyframes la-wallet-minimal-playful-fx-top {
  0% { opacity: 0; }
  8.89% { opacity: 1; }
  19.26% { opacity: 0; }
  82.22% { opacity: 1; }
  91.11%, 100% { opacity: 0; }
}
@keyframes la-wallet-minimal-playful-fx-free {
  0% { opacity: 0; }
  19.26% { opacity: 1; }
  82.22%, 100% { opacity: 0; }
}
@keyframes la-wallet-minimal-playful-fx-moth {
  0% { opacity: 1; transform: translate(9px, 7px); animation-timing-function: steps(1, end); }
  8.89% { opacity: 1; transform: translate(9px, 7px) rotate(0deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  19.26% { opacity: 1; transform: translate(8px, -3.2px) rotate(-14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.41% { opacity: 1; transform: translate(14px, -5.4px) rotate(14deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.81% { opacity: 1; transform: translate(19px, -1.2px) rotate(22deg); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.96% { opacity: 1; transform: translate(13.5px, 4px) rotate(-16deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  50.37% { opacity: 1; transform: translate(10.6px, 13.6px) rotate(0deg); animation-timing-function: steps(1, end); }
  66.67% { opacity: 1; transform: translate(10.6px, 13.6px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  74.81% { opacity: 1; transform: translate(14.6px, 3.5px) rotate(16deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  82.22% { opacity: 1; transform: translate(12px, -3.6px) rotate(0deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.11%, 100% { opacity: 1; transform: translate(12px, 7px) rotate(0deg); }
}
@keyframes la-wallet-minimal-playful-fx-wings {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  8.89% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  12.59% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  16.3% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  20% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  23.7% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  27.41% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  31.11% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  34.81% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  38.52% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  42.22% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  45.93% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  49.63% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  53.33% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  61.48% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  69.63% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  73.33% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  77.04% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  80.74% { opacity: 1; transform: scaleX(.42); animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  84.44% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.45, 0, .55, 1); }
  88.15%, 100% { opacity: 1; transform: scaleX(.42); }
}
@media (prefers-reduced-motion: reduce) { .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-top, .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-free, .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-moth, .la-wallet-minimal-playful .la-wallet-minimal-playful__fx-wings { animation: none !important; } }
`

export function WalletMinimalPlayfulIcon({ size = 24, animate, className, ...props }: WalletMinimalPlayfulIconProps) {
  const id = `la-wallet-minimal-playful-${useId().replace(/\W/g, '')}`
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
      className={`la-wallet-minimal-playful${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={`${id}-over`}><path d="M-20-30h64V1h-64z" /></clipPath>
        <mask id={`${id}-gap`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <g className="la-wallet-minimal-playful__fx-free"><g className="la-wallet-minimal-playful__fx-moth"><g className="la-wallet-minimal-playful__fx-wings"><path fill="#000" stroke="#000" strokeWidth={2.6} d="M0-2.4C2-3 4.6-3.6 6.2-3c.8.3.7 1 .3 1.7C5.7 0 4.6 1.3 3.5 1.9 3.7 3 3.1 3.9 2.2 3.9 1.3 3.9.5 3.2 0 2.2zM0-2.4C-2-3-4.6-3.6-6.2-3c-.8.3-.7 1-.3 1.7C-5.7 0-4.6 1.3-3.5 1.9-3.7 3-3.1 3.9-2.2 3.9-1.3 3.9-.5 3.2 0 2.2z" /></g></g></g>
        </mask>
      </defs>
      <g mask={`url(#${id}-gap)`}>
        <path d="M17 14h.01" />
        <path d="M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" />
      </g>
      <g>
        <g className="la-wallet-minimal-playful__fx-top" clipPath={`url(#${id}-over)`}><g className="la-wallet-minimal-playful__fx-moth"><g className="la-wallet-minimal-playful__fx-wings"><path className="la-wallet-minimal-playful__fx-wings-art" fill="currentColor" stroke="none" d="M0-2.4C2-3 4.6-3.6 6.2-3c.8.3.7 1 .3 1.7C5.7 0 4.6 1.3 3.5 1.9 3.7 3 3.1 3.9 2.2 3.9 1.3 3.9.5 3.2 0 2.2zM0-2.4C-2-3-4.6-3.6-6.2-3c-.8.3-.7 1-.3 1.7C-5.7 0-4.6 1.3-3.5 1.9-3.7 3-3.1 3.9-2.2 3.9-1.3 3.9-.5 3.2 0 2.2z" /></g></g></g>
        <g className="la-wallet-minimal-playful__fx-free">
          <g className="la-wallet-minimal-playful__fx-moth">
            <g className="la-wallet-minimal-playful__fx-wings"><path className="la-wallet-minimal-playful__fx-wings-art" fill="currentColor" stroke="none" d="M0-2.4C2-3 4.6-3.6 6.2-3c.8.3.7 1 .3 1.7C5.7 0 4.6 1.3 3.5 1.9 3.7 3 3.1 3.9 2.2 3.9 1.3 3.9.5 3.2 0 2.2zM0-2.4C-2-3-4.6-3.6-6.2-3c-.8.3-.7 1-.3 1.7C-5.7 0-4.6 1.3-3.5 1.9-3.7 3-3.1 3.9-2.2 3.9-1.3 3.9-.5 3.2 0 2.2z" /></g>
            <path className="la-wallet-minimal-playful__fx-moth-art" strokeWidth={1.1} d="M-.3-3-2-5.6M.3-3 2-5.6" /><path className="la-wallet-minimal-playful__fx-moth-art" strokeWidth={1.9} d="M0-2.2v5.8" />
          </g>
        </g>
      </g>
    </svg>
  )
}

export default WalletMinimalPlayfulIcon
