import { type SVGProps } from 'react'

export interface PersonIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Here I am: the figure dips at the knees, straightens up and throws both arms out and overhead, then lowers them wide back to its sides.
// Each arm is a stand-in turning at the shoulder, drawn once hanging and once raised, with the cut as it passes level; the
// legs bend through two drawn poses.
const css = `
.la-person .la-person__fx-limbs, .la-person .la-person__fx-half, .la-person .la-person__fx-dip, .la-person .la-person__fx-up, .la-person .la-person__fx-down { opacity: 0; }
.la-person .la-person__fx-down { transform-box: view-box; transform-origin: 12px 8px; }
.la-person .la-person__fx-up { transform-box: view-box; transform-origin: 12px 8px; }
.la-person:hover .la-person__top, .la-person.la-on .la-person__top { animation: la-person-top 0.96s both; }
.la-person:hover .la-person__legs, .la-person.la-on .la-person__legs { animation: la-person-legs 0.96s both; }
.la-person:hover .la-person__fx-half, .la-person.la-on .la-person__fx-half { animation: la-person-half 0.96s both; }
.la-person:hover .la-person__fx-dip, .la-person.la-on .la-person__fx-dip { animation: la-person-dip 0.96s both; }
.la-person:hover .la-person__arms, .la-person.la-on .la-person__arms { animation: la-person-arms 0.96s both; }
.la-person:hover .la-person__fx-limbs, .la-person.la-on .la-person__fx-limbs { animation: la-person-limbs 0.96s both; }
.la-person:hover .la-person__fx-down, .la-person.la-on .la-person__fx-down { animation: la-person-down 0.96s both; }
.la-person:hover .la-person__fx-up, .la-person.la-on .la-person__fx-up { animation: la-person-up 0.96s both; }
@keyframes la-person-top {
  0% { transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  12.5%, 20.83% { transform: translateY(1.7px); animation-timing-function: cubic-bezier(.3, 0, .1, 1); }
  34.38%, 100% { transform: none; }
}
@keyframes la-person-legs {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  4.69% { opacity: 0; animation-timing-function: steps(1, end); }
  27.08%, 100% { opacity: 1; }
}
@keyframes la-person-half {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  4.69% { opacity: 1; animation-timing-function: steps(1, end); }
  9.9% { opacity: 0; animation-timing-function: steps(1, end); }
  22.4% { opacity: 1; animation-timing-function: steps(1, end); }
  27.08%, 100% { opacity: 0; }
}
@keyframes la-person-dip {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  9.9% { opacity: 1; animation-timing-function: steps(1, end); }
  22.4%, 100% { opacity: 0; }
}
@keyframes la-person-arms {
  0% { opacity: 1; animation-timing-function: steps(1, end); }
  0.52% { opacity: 0; animation-timing-function: steps(1, end); }
  97.92%, 100% { opacity: 1; }
}
@keyframes la-person-limbs {
  0% { opacity: 0; animation-timing-function: steps(1, end); }
  0.52% { opacity: 1; animation-timing-function: steps(1, end); }
  97.92%, 100% { opacity: 0; }
}
@keyframes la-person-down {
  0% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  20.83% { opacity: 1; transform: rotate(-8deg); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  30.21% { opacity: 1; transform: rotate(48deg); animation-timing-function: steps(1, end); }
  30.42% { opacity: 0; transform: rotate(48deg); animation-timing-function: steps(1, end); }
  72.92% { opacity: 1; transform: rotate(48deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  96.88%, 100% { opacity: 1; transform: none; }
}
@keyframes la-person-up {
  0% { opacity: 0; transform: rotate(-46deg); animation-timing-function: steps(1, end); }
  30.21% { opacity: 1; transform: rotate(-46deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  44.79%, 59.38% { opacity: 1; transform: none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  72.92% { opacity: 1; transform: rotate(-46deg); animation-timing-function: steps(1, end); }
  73.13%, 100% { opacity: 0; transform: rotate(-46deg); }
}
@media (prefers-reduced-motion: reduce) { .la-person .la-person__top, .la-person .la-person__legs, .la-person .la-person__fx-half, .la-person .la-person__fx-dip, .la-person .la-person__arms, .la-person .la-person__fx-limbs, .la-person .la-person__fx-down, .la-person .la-person__fx-up { animation: none !important; } }
`

export function PersonIcon({ size = 24, animate, className, ...props }: PersonIconProps) {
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
      className={`la-person${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-person__top">
        <circle cx="12" cy="4" r="1" fill="currentColor" />
        <path d="M12 8v6" />
        <path className="la-person__arms" d="M7 13s2.415-5 5-5 5 5 5 5" />
        <g className="la-person__fx-limbs">
          <path className="la-person__fx-limbs-s la-person__fx-down" d="M12 8C9.415 8 7 13 7 13" />
          <path className="la-person__fx-up" d="M12 8C7.8 8 6.4 2.6 6.4 2.6" />
        </g>
        <g className="la-person__fx-limbs" transform="matrix(-1 0 0 1 24 0)">
          <path className="la-person__fx-limbs-s la-person__fx-down" d="M12 8C9.415 8 7 13 7 13" />
          <path className="la-person__fx-up" d="M12 8C7.8 8 6.4 2.6 6.4 2.6" />
        </g>
      </g>
      <path className="la-person__legs" d="m15 21-.578-1.734A26.6 26.6 0 0 0 12 14a26.6 26.6 0 0 0-2.422 5.266L9 21" />
      <path className="la-person__fx-half" d="M15 21L15.18 18.9A16.92 16.92 0 0 0 12 14.88A16.92 16.92 0 0 0 8.82 18.9L9 21" />
      <path className="la-person__fx-dip" d="M15 21L15.8 18.6A9 9 0 0 0 12 15.6A9 9 0 0 0 8.2 18.6L9 21" />
    </svg>
  )
}

export default PersonIcon
