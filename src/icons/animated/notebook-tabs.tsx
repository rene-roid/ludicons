import type { SVGProps } from 'react'

export interface NotebookTabsIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Leafing through the index: the four tabs are pulled out solid one after another from top to bottom, and each has
// its own subject on the cover: home, music, love and a star.
const css = `
.la-notebook-tabs__fx-tab1, .la-notebook-tabs__fx-tab2, .la-notebook-tabs__fx-tab3, .la-notebook-tabs__fx-tab4, .la-notebook-tabs__fx-home, .la-notebook-tabs__fx-song, .la-notebook-tabs__fx-love, .la-notebook-tabs__fx-star { opacity: 0; }
.la-notebook-tabs:hover .la-notebook-tabs__dip, .la-notebook-tabs.la-on .la-notebook-tabs__dip { animation: la-notebook-tabs-dip 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-tab1, .la-notebook-tabs.la-on .la-notebook-tabs__fx-tab1 { animation: la-notebook-tabs-tab1 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-tab2, .la-notebook-tabs.la-on .la-notebook-tabs__fx-tab2 { animation: la-notebook-tabs-tab2 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-tab3, .la-notebook-tabs.la-on .la-notebook-tabs__fx-tab3 { animation: la-notebook-tabs-tab3 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-tab4, .la-notebook-tabs.la-on .la-notebook-tabs__fx-tab4 { animation: la-notebook-tabs-tab4 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-home, .la-notebook-tabs.la-on .la-notebook-tabs__fx-home { animation: la-notebook-tabs-home 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-song, .la-notebook-tabs.la-on .la-notebook-tabs__fx-song { animation: la-notebook-tabs-song 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-love, .la-notebook-tabs.la-on .la-notebook-tabs__fx-love { animation: la-notebook-tabs-love 1.1s both; }
.la-notebook-tabs:hover .la-notebook-tabs__fx-star, .la-notebook-tabs.la-on .la-notebook-tabs__fx-star { animation: la-notebook-tabs-star 1.1s both; }
@keyframes la-notebook-tabs-dip {
  0% { transform: none; animation-timing-function: steps(1, end); }
  4% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12% { transform: none; animation-timing-function: steps(1, end); }
  23% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  31% { transform: none; animation-timing-function: steps(1, end); }
  42% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  50% { transform: none; animation-timing-function: steps(1, end); }
  61% { transform: translateY(1px); animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  69% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-notebook-tabs-tab1 {
  0% { opacity: 0; transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  4% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  11% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  23% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-tabs-tab2 {
  0% { opacity: 0; transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  23% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  30% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  42% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-tabs-tab3 {
  0% { opacity: 0; transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  42% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  49% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  61% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-tabs-tab4 {
  0% { opacity: 0; transform: translate(-2px, 0px); animation-timing-function: steps(1, end); }
  61% { opacity: 1; transform: translate(-2px, 0px); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  68% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  80% { opacity: 0; transform: none; }
  100% { opacity: 0; transform: none; }
}
@keyframes la-notebook-tabs-home {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  6% { opacity: 1; animation-timing-function: steps(1, end); }
  23% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-notebook-tabs-song {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  25% { opacity: 1; animation-timing-function: steps(1, end); }
  42% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-notebook-tabs-love {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  44% { opacity: 1; animation-timing-function: steps(1, end); }
  61% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-notebook-tabs-star {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  63% { opacity: 1; animation-timing-function: steps(1, end); }
  84% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@media (prefers-reduced-motion: reduce) { .la-notebook-tabs .la-notebook-tabs__dip, .la-notebook-tabs .la-notebook-tabs__fx-tab1, .la-notebook-tabs .la-notebook-tabs__fx-tab2, .la-notebook-tabs .la-notebook-tabs__fx-tab3, .la-notebook-tabs .la-notebook-tabs__fx-tab4, .la-notebook-tabs .la-notebook-tabs__fx-home, .la-notebook-tabs .la-notebook-tabs__fx-song, .la-notebook-tabs .la-notebook-tabs__fx-love, .la-notebook-tabs .la-notebook-tabs__fx-star { animation: none !important; } }
`

export function NotebookTabsIcon({ size = 24, animate, className, ...props }: NotebookTabsIconProps) {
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
      className={`la-notebook-tabs${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-notebook-tabs__dip">
        <path d="M2 6h4" />
        <path d="M2 10h4" />
        <path d="M2 14h4" />
        <path d="M2 18h4" />
        <rect width="16" height="20" x="4" y="2" rx="2" />
        <path d="M15 2v20" />
        <path d="M15 7h5" />
        <path d="M15 12h5" />
        <path d="M15 17h5" />
        <path className="la-notebook-tabs__fx-tab1" fill="currentColor" d="M15 2h5.5a2 2 0 0 1 2 2v3H15z" />
        <path className="la-notebook-tabs__fx-tab2" fill="currentColor" d="M15 7h7.5v5H15z" />
        <path className="la-notebook-tabs__fx-tab3" fill="currentColor" d="M15 12h7.5v5H15z" />
        <path className="la-notebook-tabs__fx-tab4" fill="currentColor" d="M15 17h7.5v3a2 2 0 0 1-2 2H15z" />
        <path className="la-notebook-tabs__fx-home" fill="currentColor" strokeWidth={1} d="M8.6 12v2.6h4.2V12h.7l-2.8-2.9L7.9 12z" />
        <path className="la-notebook-tabs__fx-song" strokeWidth={1.5} d="M8.8 14.2a.7 .7 0 1 0 1.4 0a.7 .7 0 1 0-1.4 0M10.2 14.2V8.8c.3 1.6 2.6 1.6 2.6 3.6" />
        <path className="la-notebook-tabs__fx-love" fill="currentColor" strokeWidth={1} d="M10.7 14.6 8.4 12.2a1.5 1.5 0 0 1 2.3-2 1.5 1.5 0 0 1 2.3 2z" />
        <path className="la-notebook-tabs__fx-star" fill="currentColor" strokeWidth={1} d="M10.70 9.20L11.49 11.01L13.46 11.20L11.98 12.52L12.40 14.45L10.70 13.45L9.00 14.45L9.42 12.52L7.94 11.20L9.91 11.01z" />
      </g>
    </svg>
  )
}

export default NotebookTabsIcon
