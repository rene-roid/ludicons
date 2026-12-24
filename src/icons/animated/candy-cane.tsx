import { useId, type SVGProps } from 'react'

export interface CandyCaneIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Gift wrapped: the peppermint stripes run down the cane like a barber pole, round the hook and down the stick, and as
// they come to a stop a big ribbon bow is tied onto it; it sits there a beat and is pulled undone.
const css = `
.la-candy-cane .la-candy-cane__fx-cane, .la-candy-cane .la-candy-cane__fx-bow { opacity: 0; }
.la-candy-cane .la-candy-cane__fx-bow, .la-candy-cane .la-candy-cane__fx-room { transform-box: view-box; transform-origin: 8.4px 12.4px; }
.la-candy-cane .la-candy-cane__fx-room { opacity: 0; }
.la-candy-cane .la-candy-cane__fx-cane-s1, .la-candy-cane .la-candy-cane__fx-cane-s2, .la-candy-cane .la-candy-cane__fx-cane-s3, .la-candy-cane .la-candy-cane__fx-cane-s4, .la-candy-cane .la-candy-cane__fx-cane-s5, .la-candy-cane .la-candy-cane__fx-cane-s6, .la-candy-cane .la-candy-cane__fx-cane-s7 { transform-box: view-box; transform-origin: 0 0; }
.la-candy-cane:hover .la-candy-cane__stripes, .la-candy-cane.la-on .la-candy-cane__stripes { animation: la-candy-cane-stripes 1.15s both; }
.la-candy-cane:hover .la-candy-cane__fx-cane, .la-candy-cane.la-on .la-candy-cane__fx-cane { animation: la-candy-cane-fx-cane 1.15s both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s1, .la-candy-cane.la-on .la-candy-cane__fx-cane-s1 { animation: la-candy-cane-s1 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s2, .la-candy-cane.la-on .la-candy-cane__fx-cane-s2 { animation: la-candy-cane-s2 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s3, .la-candy-cane.la-on .la-candy-cane__fx-cane-s3 { animation: la-candy-cane-s3 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s4, .la-candy-cane.la-on .la-candy-cane__fx-cane-s4 { animation: la-candy-cane-s4 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s5, .la-candy-cane.la-on .la-candy-cane__fx-cane-s5 { animation: la-candy-cane-s5 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s6, .la-candy-cane.la-on .la-candy-cane__fx-cane-s6 { animation: la-candy-cane-s6 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-cane-s7, .la-candy-cane.la-on .la-candy-cane__fx-cane-s7 { animation: la-candy-cane-s7 1.15s linear both; }
.la-candy-cane:hover .la-candy-cane__fx-bow, .la-candy-cane.la-on .la-candy-cane__fx-bow, .la-candy-cane:hover .la-candy-cane__fx-room, .la-candy-cane.la-on .la-candy-cane__fx-room { animation: la-candy-cane-bow 1.15s both; }
@keyframes la-candy-cane-stripes {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  3% { opacity: 0; animation-timing-function: steps(1, end); }
  66% { opacity: 1; animation-timing-function: steps(1, end); }
  100% { opacity: 1; }
}
@keyframes la-candy-cane-fx-cane {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  3% { opacity: 1; animation-timing-function: steps(1, end); }
  66% { opacity: 0; animation-timing-function: steps(1, end); }
  100% { opacity: 0; }
}
@keyframes la-candy-cane-s1 {
  0% { transform: translate(19.99px, 7.7px) rotate(9.7deg) scale(0); animation-timing-function: steps(1, end); }
  33% { transform: translate(19.99px, 7.7px) rotate(9.7deg) scale(0); animation-timing-function: steps(1, end); }
  36.3% { transform: translate(19.94px, 7.32px) rotate(13.3deg); }
  39.6% { transform: translate(19.64px, 6.33px) rotate(22.8deg); }
  42.9% { transform: translate(19.15px, 5.53px) rotate(31.4deg); }
  46.2% { transform: translate(18.57px, 4.94px) rotate(39.0deg); }
  49.5% { transform: translate(17.96px, 4.57px) rotate(45.6deg); }
  52.8% { transform: translate(17.37px, 4.48px) rotate(51.0deg); }
  56.1% { transform: translate(16.92px, 4.48px) rotate(55.3deg); }
  59.4% { transform: translate(16.61px, 4.51px) rotate(58.3deg); }
  62.7% { transform: translate(16.43px, 4.54px) rotate(60.1deg); }
  66%, 100% { transform: translate(16.38px, 4.55px) rotate(60.7deg); }
}
@keyframes la-candy-cane-s2 {
  0% { transform: translate(19.99px, 7.7px) rotate(9.7deg) scale(0); animation-timing-function: steps(1, end); }
  19.8% { transform: translate(19.99px, 7.7px) rotate(9.7deg) scale(0); animation-timing-function: steps(1, end); }
  23.1% { transform: translate(19.76px, 6.64px) rotate(19.7deg); }
  26.4% { transform: translate(19.17px, 5.56px) rotate(31.1deg); }
  29.7% { transform: translate(18.29px, 4.72px) rotate(42.3deg); }
  33% { transform: translate(17.16px, 4.47px) rotate(53.1deg); }
  36.3% { transform: translate(16.11px, 4.49px) rotate(60.8deg); }
  39.6% { transform: translate(15.11px, 4.45px) rotate(61.4deg); }
  42.9% { transform: translate(14.19px, 4.67px) rotate(61.8deg); }
  46.2% { transform: translate(13.42px, 5.07px) rotate(62.3deg); }
  49.5% { transform: translate(12.82px, 5.56px) rotate(62.6deg); }
  52.8% { transform: translate(12.4px, 6.06px) rotate(62.9deg); }
  56.1% { transform: translate(12.13px, 6.49px) rotate(63.1deg); }
  59.4% { transform: translate(11.96px, 6.83px) rotate(63.3deg); }
  62.7% { transform: translate(11.88px, 7.04px) rotate(63.4deg); }
  66%, 100% { transform: translate(11.86px, 7.11px) rotate(63.4deg); }
}
@keyframes la-candy-cane-s3 {
  0% { transform: translate(19.98px, 7.6px) rotate(10.7deg); }
  3.3% { transform: translate(19.93px, 7.27px) rotate(13.7deg); }
  6.6% { transform: translate(19.76px, 6.63px) rotate(19.8deg); }
  9.9% { transform: translate(19.37px, 5.85px) rotate(27.8deg); }
  13.2% { transform: translate(18.72px, 5.07px) rotate(37.2deg); }
  16.5% { transform: translate(17.75px, 4.53px) rotate(47.5deg); }
  19.8% { transform: translate(16.6px, 4.51px) rotate(58.5deg); }
  23.1% { transform: translate(15.43px, 4.44px) rotate(61.2deg); }
  26.4% { transform: translate(14.22px, 4.66px) rotate(61.8deg); }
  29.7% { transform: translate(13.11px, 5.3px) rotate(62.4deg); }
  33% { transform: translate(12.26px, 6.26px) rotate(63.0deg); }
  36.3% { transform: translate(11.7px, 7.36px) rotate(63.5deg); }
  39.6% { transform: translate(11.14px, 8.27px) rotate(64.0deg); }
  42.9% { transform: translate(10.64px, 9.1px) rotate(64.3deg); }
  46.2% { transform: translate(10.19px, 9.83px) rotate(64.6deg); }
  49.5% { transform: translate(9.8px, 10.47px) rotate(64.9deg); }
  52.8% { transform: translate(9.48px, 10.99px) rotate(65.1deg); }
  56.1% { transform: translate(9.23px, 11.4px) rotate(65.3deg); }
  59.4% { transform: translate(9.05px, 11.69px) rotate(65.5deg); }
  62.7% { transform: translate(8.94px, 11.86px) rotate(65.5deg); }
  66%, 100% { transform: translate(8.91px, 11.92px) rotate(65.6deg); }
}
@keyframes la-candy-cane-s4 {
  0% { transform: translate(16.38px, 4.55px) rotate(60.7deg); }
  3.3% { transform: translate(16.07px, 4.48px) rotate(60.9deg); }
  6.6% { transform: translate(15.43px, 4.44px) rotate(61.2deg); }
  9.9% { transform: translate(14.57px, 4.55px) rotate(61.6deg); }
  13.2% { transform: translate(13.6px, 4.96px) rotate(62.1deg); }
  16.5% { transform: translate(12.67px, 5.73px) rotate(62.7deg); }
  19.8% { transform: translate(11.96px, 6.85px) rotate(63.3deg); }
  23.1% { transform: translate(11.32px, 7.98px) rotate(63.8deg); }
  26.4% { transform: translate(10.65px, 9.07px) rotate(64.3deg); }
  29.7% { transform: translate(9.99px, 10.15px) rotate(64.8deg); }
  33% { transform: translate(9.36px, 11.18px) rotate(65.2deg); }
  36.3% { transform: translate(8.76px, 12.17px) rotate(65.4deg); }
  39.6% { transform: translate(8.19px, 13.09px) rotate(65.0deg); }
  42.9% { transform: translate(7.68px, 13.92px) rotate(64.7deg); }
  46.2% { transform: translate(7.22px, 14.66px) rotate(64.4deg); }
  49.5% { transform: translate(6.83px, 15.3px) rotate(64.1deg); }
  52.8% { transform: translate(6.51px, 15.83px) rotate(63.8deg); }
  56.1% { transform: translate(6.26px, 16.24px) rotate(63.7deg); }
  59.4% { transform: translate(6.08px, 16.53px) rotate(63.5deg); }
  62.7% { transform: translate(5.97px, 16.71px) rotate(63.5deg); }
  66%, 100% { transform: translate(5.93px, 16.77px) rotate(63.4deg); }
}
@keyframes la-candy-cane-s5 {
  0% { transform: translate(11.86px, 7.11px) rotate(63.4deg); }
  3.3% { transform: translate(11.68px, 7.4px) rotate(63.6deg); }
  6.6% { transform: translate(11.32px, 7.99px) rotate(63.8deg); }
  9.9% { transform: translate(10.85px, 8.75px) rotate(64.2deg); }
  13.2% { transform: translate(10.3px, 9.65px) rotate(64.6deg); }
  16.5% { transform: translate(9.69px, 10.65px) rotate(65.0deg); }
  19.8% { transform: translate(9.04px, 11.7px) rotate(65.5deg); }
  23.1% { transform: translate(8.37px, 12.79px) rotate(65.2deg); }
  26.4% { transform: translate(7.7px, 13.9px) rotate(64.7deg); }
  29.7% { transform: translate(7.03px, 14.98px) rotate(64.2deg); }
  33% { transform: translate(6.39px, 16.03px) rotate(63.8deg); }
  36.3% { transform: translate(5.74px, 17.09px) rotate(63.4deg); }
  39.6% { transform: translate(5.01px, 18.28px) rotate(63.4deg); }
  42.9% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
  66%, 100% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
}
@keyframes la-candy-cane-s6 {
  0% { transform: translate(8.91px, 11.92px) rotate(65.6deg); }
  3.3% { transform: translate(8.73px, 12.21px) rotate(65.4deg); }
  6.6% { transform: translate(8.37px, 12.8px) rotate(65.2deg); }
  9.9% { transform: translate(7.89px, 13.58px) rotate(64.8deg); }
  13.2% { transform: translate(7.33px, 14.48px) rotate(64.4deg); }
  16.5% { transform: translate(6.72px, 15.49px) rotate(64.0deg); }
  19.8% { transform: translate(6.07px, 16.55px) rotate(63.5deg); }
  23.1% { transform: translate(5.24px, 17.9px) rotate(63.4deg); }
  26.4% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
  66%, 100% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
}
@keyframes la-candy-cane-s7 {
  0% { transform: translate(5.93px, 16.77px) rotate(63.4deg); }
  3.3% { transform: translate(5.7px, 17.15px) rotate(63.4deg); }
  6.6% { transform: translate(5.23px, 17.91px) rotate(63.4deg); }
  9.9% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
  66%, 100% { transform: translate(4.78px, 18.65px) rotate(63.4deg) scale(0); animation-timing-function: steps(1, end); }
}
@keyframes la-candy-cane-bow {
  0% { opacity: 0; transform: scale(.15); animation-timing-function: steps(1, end); }
  50% { opacity: 1; transform: scale(.15); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  64%, 84% { opacity: 1; transform: scale(.8); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  95% { opacity: 1; transform: scale(.15); animation-timing-function: steps(1, end); }
  95.1%, 100% { opacity: 0; transform: scale(.15); }
}
@media (prefers-reduced-motion: reduce) { .la-candy-cane .la-candy-cane__stripes, .la-candy-cane .la-candy-cane__fx-cane, .la-candy-cane .la-candy-cane__fx-cane-s1, .la-candy-cane .la-candy-cane__fx-cane-s2, .la-candy-cane .la-candy-cane__fx-cane-s3, .la-candy-cane .la-candy-cane__fx-cane-s4, .la-candy-cane .la-candy-cane__fx-cane-s5, .la-candy-cane .la-candy-cane__fx-cane-s6, .la-candy-cane .la-candy-cane__fx-cane-s7, .la-candy-cane .la-candy-cane__fx-bow, .la-candy-cane .la-candy-cane__fx-room { animation: none !important; } }
`

export function CandyCaneIcon({ size = 24, animate, className, ...props }: CandyCaneIconProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const clipId = `la-candy-cane-clip-${uid}`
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
      className={`la-candy-cane${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <defs>
        <clipPath id={clipId}>
          <path d="M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2z" />
        </clipPath>
        <mask id={`la-candy-cane-behind-${uid}`} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <path fill="#fff" stroke="none" d="M0 0h24v24H0z" />
          <g className="la-candy-cane__fx-room" stroke="#000" strokeWidth={4.4}>
            <path fill="#000" strokeWidth={3.4} d="M8.4 12.4C6.7 9.3 3.2 7.8 2.2 9.4c-.8 1.3-.8 4.5 0 5.8 1 1.6 4.5.3 6.2-2.8zM8.4 12.4c1.7-3.1 5.2-4.6 6.2-3 .8 1.3.8 4.5 0 5.8-1 1.6-4.5.3-6.2-2.8z" />
            <path d="M8.4 12.4l-1.7 5.2M8.4 12.4l3.2 4.8" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#la-candy-cane-behind-${uid})`}>
      <g className="la-candy-cane__stripes">
        <path d="m10.8 5 2.111 4.223" />
        <path d="M17.75 7 15 2.1" />
        <path d="m4.874 14.647 2.12 4.24" />
        <path d="m7.906 9.712 2.005 4.411" />
      </g>
      <path d="M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2z" />
      {/* running stripes, clipped to the inside of the cane, under the bow */}
      <g className="la-candy-cane__fx-cane">
        <g clipPath={`url(#${clipId})`}>
          <path className="la-candy-cane__fx-cane-s1" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s2" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s3" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s4" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s5" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s6" d="M-2.8 0H2.8" />
          <path className="la-candy-cane__fx-cane-s7" d="M-2.8 0H2.8" />
        </g>
      </g>
      </g>
      <path className="la-candy-cane__fx-bow" fill="currentColor" strokeWidth={1} d="M8.4 12.4C6.7 9.3 3.2 7.8 2.2 9.4c-.8 1.3-.8 4.5 0 5.8 1 1.6 4.5.3 6.2-2.8zM8.4 12.4c1.7-3.1 5.2-4.6 6.2-3 .8 1.3.8 4.5 0 5.8-1 1.6-4.5.3-6.2-2.8z" />
      <path className="la-candy-cane__fx-bow" d="M8.4 12.4l-1.7 5.2M8.4 12.4l3.2 4.8" />
    </svg>
  )
}

export default CandyCaneIcon
