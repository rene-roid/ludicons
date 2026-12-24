import { useId, type SVGProps } from 'react'

export interface ScaleIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// An apple for an apple: a big one drops into the left pan and tips the scale right over, then its twin drops into the
// other pan and brings the beam back until it hangs dead level; both are lifted off again. The apples fall in from
// above the frame, which is let show.
const css = `
.la-scale { overflow: visible; }
.la-scale .la-scale__beam { transform-box: view-box; transform-origin: 12px 5px; }
.la-scale .la-scale__fx-apple-1, .la-scale .la-scale__fx-apple-2 { opacity: 0; }
.la-scale:hover .la-scale__beam, .la-scale.la-on .la-scale__beam { animation: la-scale-beam 1.25s both; }
.la-scale:hover .la-scale__left, .la-scale.la-on .la-scale__left { animation: la-scale-left 1.25s both; }
.la-scale:hover .la-scale__right, .la-scale.la-on .la-scale__right { animation: la-scale-right 1.25s both; }
.la-scale:hover .la-scale__fx-apple-1, .la-scale.la-on .la-scale__fx-apple-1 { animation: la-scale-apple-1 1.25s both; }
.la-scale:hover .la-scale__fx-apple-2, .la-scale.la-on .la-scale__fx-apple-2 { animation: la-scale-apple-2 1.25s both; }
@keyframes la-scale-beam {
  0% { transform: none; animation-timing-function: linear; }
  16% { transform: none; animation-timing-function: linear; }
  18.8% { transform: rotate(-9deg); animation-timing-function: linear; }
  22% { transform: rotate(-14.5deg); animation-timing-function: linear; }
  25.6% { transform: rotate(-16.6deg); animation-timing-function: linear; }
  29.6% { transform: rotate(-17deg); animation-timing-function: linear; }
  44.8% { transform: rotate(-17deg); animation-timing-function: linear; }
  47.6% { transform: rotate(-12deg); animation-timing-function: linear; }
  51.2% { transform: rotate(-3deg); animation-timing-function: linear; }
  55.2% { transform: rotate(3.5deg); animation-timing-function: linear; }
  59.2% { transform: rotate(4.5deg); animation-timing-function: linear; }
  63.2% { transform: rotate(3deg); animation-timing-function: linear; }
  68% { transform: rotate(0.8deg); animation-timing-function: linear; }
  72%, 100% { transform: none; }
}
@keyframes la-scale-left {
  0% { transform: none; animation-timing-function: linear; }
  16% { transform: none; animation-timing-function: linear; }
  18.8% { transform: translate(0.56px, 1.06px); animation-timing-function: linear; }
  22% { transform: translate(0.97px, 1.66px); animation-timing-function: linear; }
  25.6% { transform: translate(1.15px, 1.87px); animation-timing-function: linear; }
  29.6% { transform: translate(1.18px, 1.92px); animation-timing-function: linear; }
  44.8% { transform: translate(1.18px, 1.92px); animation-timing-function: linear; }
  47.6% { transform: translate(0.78px, 1.39px); animation-timing-function: linear; }
  51.2% { transform: translate(0.17px, 0.36px); animation-timing-function: linear; }
  55.2% { transform: translate(-0.17px, -0.43px); animation-timing-function: linear; }
  59.2% { transform: translate(-0.21px, -0.56px); animation-timing-function: linear; }
  63.2% { transform: translate(-0.15px, -0.37px); animation-timing-function: linear; }
  68% { transform: translate(-0.04px, -0.1px); animation-timing-function: linear; }
  72%, 100% { transform: none; }
}
@keyframes la-scale-right {
  0% { transform: none; animation-timing-function: linear; }
  16% { transform: none; animation-timing-function: linear; }
  18.8% { transform: translate(0.38px, -1.13px); animation-timing-function: linear; }
  22% { transform: translate(0.53px, -1.85px); animation-timing-function: linear; }
  25.6% { transform: translate(0.57px, -2.12px); animation-timing-function: linear; }
  29.6% { transform: translate(0.57px, -2.18px); animation-timing-function: linear; }
  44.8% { transform: translate(0.57px, -2.18px); animation-timing-function: linear; }
  47.6% { transform: translate(0.47px, -1.52px); animation-timing-function: linear; }
  51.2% { transform: translate(0.15px, -0.37px); animation-timing-function: linear; }
  55.2% { transform: translate(-0.2px, 0.42px); animation-timing-function: linear; }
  59.2% { transform: translate(-0.26px, 0.54px); animation-timing-function: linear; }
  63.2% { transform: translate(-0.17px, 0.36px); animation-timing-function: linear; }
  68% { transform: translate(-0.04px, 0.1px); animation-timing-function: linear; }
  72%, 100% { transform: none; }
}
@keyframes la-scale-apple-1 {
  0% { opacity: 0; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  1.6% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  16%, 74.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  88.8% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  88.88%, 100% { opacity: 0; transform: translate(0px, -17px); }
}
@keyframes la-scale-apple-2 {
  0% { opacity: 0; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  30.4% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  44.8%, 74.4% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  88.8% { opacity: 1; transform: translate(0px, -17px); animation-timing-function: steps(1, end); }
  88.88%, 100% { opacity: 0; transform: translate(0px, -17px); }
}
@media (prefers-reduced-motion: reduce) { .la-scale .la-scale__beam, .la-scale .la-scale__left, .la-scale .la-scale__right, .la-scale .la-scale__fx-apple-1, .la-scale .la-scale__fx-apple-2 { animation: none !important; } }
`

export function ScaleIcon({ size = 24, animate, className, ...props }: ScaleIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const pansId = `la-scale-pans-${uid}`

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
      className={`la-scale${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <mask id={pansId} maskUnits="userSpaceOnUse" x="-6" y="-14" width="36" height="42">
          <rect x="-6" y="-14" width="36" height="42" fill="#fff" stroke="none" />
          <g className="la-scale__left">
            <path className="la-scale__fx-apple-1" fill="#000" stroke="#000" strokeWidth={1.4} d="M5 10.2C4 9.3 1.5 9.6 1.5 12.4C1.5 14.3 2.8 15.4 3.8 15.4C4.4 15.4 4.5 15.1 5 15.1C5.5 15.1 5.6 15.4 6.2 15.4C7.2 15.4 8.5 14.3 8.5 12.4C8.5 9.6 6 9.3 5 10.2zM5 9.2C5 7.5 6.2 6.5 7.7 6.5C7.7 8.1 6.6 9.2 5 9.2z" />
          </g>
          <g className="la-scale__right">
            <path className="la-scale__fx-apple-2" fill="#000" stroke="#000" strokeWidth={1.4} d="M19 10.2C18 9.3 15.5 9.6 15.5 12.4C15.5 14.3 16.8 15.4 17.8 15.4C18.4 15.4 18.5 15.1 19 15.1C19.5 15.1 19.6 15.4 20.2 15.4C21.2 15.4 22.5 14.3 22.5 12.4C22.5 9.6 20 9.3 19 10.2zM19 9.2C19 7.5 20.2 6.5 21.7 6.5C21.7 8.1 20.6 9.2 19 9.2z" />
          </g>
        </mask>
      </defs>
      <path d="M12 3v18" />
      <path d="M7 21h10" />
      <g mask={`url(#${pansId})`}>
        <path className="la-scale__beam" d="M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" />
        <path className="la-scale__right" d="m19 8 3 8a5 5 0 0 1-6 0zV7" />
        <path className="la-scale__left" d="m5 8 3 8a5 5 0 0 1-6 0zV7" />
      </g>
      <g className="la-scale__left">
        <path className="la-scale__fx-apple-1" fill="currentColor" stroke="none" d="M5 10.2C4 9.3 1.5 9.6 1.5 12.4C1.5 14.3 2.8 15.4 3.8 15.4C4.4 15.4 4.5 15.1 5 15.1C5.5 15.1 5.6 15.4 6.2 15.4C7.2 15.4 8.5 14.3 8.5 12.4C8.5 9.6 6 9.3 5 10.2zM5 9.2C5 7.5 6.2 6.5 7.7 6.5C7.7 8.1 6.6 9.2 5 9.2z" />
      </g>
      <g className="la-scale__right">
        <path className="la-scale__fx-apple-2" fill="currentColor" stroke="none" d="M19 10.2C18 9.3 15.5 9.6 15.5 12.4C15.5 14.3 16.8 15.4 17.8 15.4C18.4 15.4 18.5 15.1 19 15.1C19.5 15.1 19.6 15.4 20.2 15.4C21.2 15.4 22.5 14.3 22.5 12.4C22.5 9.6 20 9.3 19 10.2zM19 9.2C19 7.5 20.2 6.5 21.7 6.5C21.7 8.1 20.6 9.2 19 9.2z" />
      </g>
    </svg>
  )
}

export default ScaleIcon
