import { useId, type SVGProps } from 'react'

export interface LinkHorizontalBrokenIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Page not found: the two links clunk together, the page loads across them like a progress bar, and all that turns up is
// a solid 404; then the link cracks down the middle and is two loose halves again.
const css = `
.la-link-horizontal-broken { overflow: visible; }
.la-link-horizontal-broken .la-link-horizontal-broken__fx-loose, .la-link-horizontal-broken .la-link-horizontal-broken__fx-page, .la-link-horizontal-broken .la-link-horizontal-broken__fx-404, .la-link-horizontal-broken .la-link-horizontal-broken__fx-crack { opacity: 0; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__whole, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__whole { animation: la-link-horizontal-broken-whole 1.2s steps(1, end) both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-loose, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-loose { animation: la-link-horizontal-broken-fx-loose 1.2s steps(1, end) both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-page, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-page { animation: la-link-horizontal-broken-fx-page 1.2s steps(1, end) both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-crack, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-crack { animation: la-link-horizontal-broken-fx-crack 1.2s steps(1, end) both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__l, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__l, .la-link-horizontal-broken:hover .la-link-horizontal-broken__cl, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__cl { animation: la-link-horizontal-broken-l 1.2s both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__r, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__r, .la-link-horizontal-broken:hover .la-link-horizontal-broken__cr, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__cr { animation: la-link-horizontal-broken-r 1.2s both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__load, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__load { animation: la-link-horizontal-broken-load 1.2s both; }
.la-link-horizontal-broken:hover .la-link-horizontal-broken__fx-404, .la-link-horizontal-broken.la-on .la-link-horizontal-broken__fx-404 { animation: la-link-horizontal-broken-fx-404 1.2s steps(1, end) both; }
@keyframes la-link-horizontal-broken-whole {
  0% { opacity: 1; }
  0.08% { opacity: 0; }
  97.92%, 100% { opacity: 1; }
}
@keyframes la-link-horizontal-broken-fx-loose {
  0% { opacity: 0; }
  0.08% { opacity: 1; }
  97.92%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-broken-fx-page {
  0% { opacity: 0; }
  15.83% { opacity: 1; }
  73.33%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-broken-fx-crack {
  0% { opacity: 0; }
  73.33% { opacity: 1; }
  89.17%, 100% { opacity: 0; }
}
@keyframes la-link-horizontal-broken-l {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: translateX(-1.2px); animation-timing-function: steps(1, end); }
  9.17% { transform: translateX(-1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: none; animation-timing-function: steps(1, end); }
  73.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.33% { transform: translateX(-1.4px); animation-timing-function: steps(1, end); }
  85% { transform: translateX(-1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-link-horizontal-broken-r {
  0% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  6.67% { transform: translateX(1.2px); animation-timing-function: steps(1, end); }
  9.17% { transform: translateX(1.2px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  15.83% { transform: none; animation-timing-function: steps(1, end); }
  73.33% { transform: none; animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  78.33% { transform: translateX(1.4px); animation-timing-function: steps(1, end); }
  85% { transform: translateX(1.4px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  97.5%, 100% { transform: none; }
}
@keyframes la-link-horizontal-broken-load {
  0% { transform: translateX(-23px); animation-timing-function: steps(1, end); }
  15.83% { transform: translateX(-23px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  27.5% { transform: translateX(-9.5px); animation-timing-function: linear; }
  34.17% { transform: translateX(-8.5px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  39.17%, 100% { transform: none; }
}
@keyframes la-link-horizontal-broken-fx-404 {
  0% { opacity: 0; }
  40% { opacity: 1; }
  91.67%, 100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-link-horizontal-broken .la-link-horizontal-broken__whole, .la-link-horizontal-broken .la-link-horizontal-broken__fx-loose, .la-link-horizontal-broken .la-link-horizontal-broken__fx-page, .la-link-horizontal-broken .la-link-horizontal-broken__fx-crack, .la-link-horizontal-broken .la-link-horizontal-broken__l, .la-link-horizontal-broken .la-link-horizontal-broken__cl, .la-link-horizontal-broken .la-link-horizontal-broken__r, .la-link-horizontal-broken .la-link-horizontal-broken__cr, .la-link-horizontal-broken .la-link-horizontal-broken__load, .la-link-horizontal-broken .la-link-horizontal-broken__fx-404 { animation: none !important; } }
`

export function LinkHorizontalBrokenIcon({ size = 24, animate, className, ...props }: LinkHorizontalBrokenIconProps) {
  const id = `la-link-horizontal-broken-${useId().replace(/\W/g, '')}`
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
      className={`la-link-horizontal-broken${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-text`} maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">
          <path fill="#fff" stroke="none" d="M-12-12h48v48h-48z" />
          <path className="la-link-horizontal-broken__fx-404" stroke="#000" strokeWidth={1.6} d="M7.3 14.9V9.1l-2.7 3.7h4M12 9.1a1.6 1.6 0 0 1 1.6 1.6v2.6a1.6 1.6 0 0 1-3.2 0v-2.6A1.6 1.6 0 0 1 12 9.1M18.1 14.9V9.1l-2.7 3.7h4" />
        </mask>
        <clipPath id={`${id}-loaded`}>
          <rect className="la-link-horizontal-broken__load" x="0" y="4" width="24" height="16" />
        </clipPath>
        <clipPath id={`${id}-left`}><path d="M-4 0h16.6l-1.6 9 2 4-1.8 9H-4z" /></clipPath>
        <clipPath id={`${id}-right`}><path d="M28 0H12.6l-1.6 9 2 4-1.8 9H28z" /></clipPath>
      </defs>
      <path className="la-link-horizontal-broken__whole" d="M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2" />
      <g className="la-link-horizontal-broken__fx-loose">
        <g className="la-link-horizontal-broken__l"><path className="la-link-horizontal-broken__fx-loose-art" d="M9 17H7A5 5 0 0 1 7 7h2" /></g>
        <g className="la-link-horizontal-broken__r"><path className="la-link-horizontal-broken__fx-loose-art" d="M15 7h2a5 5 0 0 1 0 10h-2" /></g>
      </g>
      <g className="la-link-horizontal-broken__fx-page" fill="currentColor" stroke="none">
        <path className="la-link-horizontal-broken__fx-page-art" d="M8 6h8v2H8zM8 16h8v2H8z" />
        <g mask={`url(#${id}-text)`}>
          <path className="la-link-horizontal-broken__fx-page-art" clipPath={`url(#${id}-loaded)`} d="M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z" />
        </g>
      </g>
      <g className="la-link-horizontal-broken__fx-crack" fill="currentColor" stroke="none">
        <g className="la-link-horizontal-broken__cl"><g mask={`url(#${id}-text)`}><path className="la-link-horizontal-broken__fx-crack-art" clipPath={`url(#${id}-left)`} d="M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z" /></g></g>
        <g className="la-link-horizontal-broken__cr"><g mask={`url(#${id}-text)`}><path className="la-link-horizontal-broken__fx-crack-art" clipPath={`url(#${id}-right)`} d="M7 6h10a6 6 0 0 1 0 12H7A6 6 0 0 1 7 6z" /></g></g>
      </g>
    </svg>
  )
}

export default LinkHorizontalBrokenIcon
