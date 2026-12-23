import { useId, type SVGProps } from 'react'

export interface MailSearchIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Searched: the flap swings open and the lens travels in, looks along the inside of the envelope and comes back
// out as the flap is slapped shut.
const css = `
.la-mail-search__flap, .la-mail-search__fx-raised { transform-box: view-box; transform-origin: 12px 7px; }
.la-mail-search__fx-raised, .la-mail-search__fx-mouth { opacity: 0; }
.la-mail-search__lens { transform-box: view-box; transform-origin: 18px 18px; }
.la-mail-search:hover .la-mail-search__envelope, .la-mail-search.la-on .la-mail-search__envelope { animation: la-mail-search-jolt 1.2s both; }
.la-mail-search:hover .la-mail-search__flap, .la-mail-search.la-on .la-mail-search__flap { animation: la-mail-search-flap 1.2s both; }
.la-mail-search:hover .la-mail-search__fx-raised, .la-mail-search.la-on .la-mail-search__fx-raised { animation: la-mail-search-raised 1.2s both; }
.la-mail-search:hover .la-mail-search__fx-mouth, .la-mail-search.la-on .la-mail-search__fx-mouth { animation: la-mail-search-mouth 1.2s both; }
.la-mail-search:hover .la-mail-search__lens, .la-mail-search.la-on .la-mail-search__lens { animation: la-mail-search-look 1.2s both; }
@keyframes la-mail-search-flap {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .7); }
  13% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69% { opacity: 1; transform: scaleY(.3); animation-timing-function: linear; }
  73%, 100% { opacity: 1; transform: none; }
}
@keyframes la-mail-search-raised {
  0% { opacity: 0; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; transform: scaleY(.3); animation-timing-function: cubic-bezier(.1, .5, .3, 1); }
  24%, 62% { opacity: 1; transform: scaleY(.95); animation-timing-function: cubic-bezier(.6, 0, .9, .6); }
  68.9% { opacity: 1; transform: scaleY(.3); animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; transform: scaleY(.3); }
}
@keyframes la-mail-search-mouth {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  13.1% { opacity: 1; animation-timing-function: steps(1, end); }
  69%, 100% { opacity: 0; }
}
@keyframes la-mail-search-jolt {
  0%, 72% { transform: none; animation-timing-function: ease-out; }
  76% { transform: translateY(1.5px); animation-timing-function: cubic-bezier(.3, 0, .3, 1); }
  92%, 100% { transform: none; }
}
@keyframes la-mail-search-look {
  0%, 4% { transform: none; animation-timing-function: cubic-bezier(.45, 0, .5, 1); }
  28% { transform: translate(-9px, -5px); animation-timing-function: ease-in-out; }
  54% { transform: translate(-4px, -7.5px); animation-timing-function: cubic-bezier(.5, 0, .4, 1); }
  76%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-mail-search .la-mail-search__envelope, .la-mail-search .la-mail-search__flap, .la-mail-search .la-mail-search__fx-raised, .la-mail-search .la-mail-search__fx-mouth, .la-mail-search .la-mail-search__lens { animation: none !important; } }
`

export function MailSearchIcon({ size = 24, animate, className, ...props }: MailSearchIconProps) {
  const id = `la-mail-search-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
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
      className={`la-mail-search${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={`${id}-mouth`} maskUnits="userSpaceOnUse" x="-6" y="-6" width="36" height="36">
          <rect x="-6" y="-6" width="36" height="36" fill="#fff" stroke="none" />
          <rect className="la-mail-search__fx-mouth" x="-6" y="-6" width="36" height="13" fill="#000" stroke="none" />
        </mask>
      </defs>
      <g className="la-mail-search__envelope">
        <g mask={`url(#${id}-mouth)`}>
          <path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" />
        </g>
        <path className="la-mail-search__flap" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        <path className="la-mail-search__fx-raised" d="m22 7-8.991-5.727a2 2 0 0 0-2.009 0L2 7" />
      </g>
      <g className="la-mail-search__lens">
        <path d="M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
        <circle cx="18" cy="18" r="3" />
        <path d="m22 22-1.5-1.5" />
      </g>
    </svg>
  )
}

export default MailSearchIcon
