import type { SVGProps } from 'react'

export interface ShelvingUnitIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Restocking: the last two boxes are taken off, then the shelves are packed solid, a jar, a parcel and a ball on top, a house plant,
// a milk carton and a stack of books below, the unit giving under each full shelf. The shoppers clear them one by one, and two
// boxes are left.
const css = `
.la-shelving-unit .la-shelving-unit__fx-jar { opacity: 0; transform-box: view-box; transform-origin: 7.6px 11px; }
.la-shelving-unit .la-shelving-unit__fx-parcel { opacity: 0; transform-box: view-box; transform-origin: 12px 11px; }
.la-shelving-unit .la-shelving-unit__fx-ball { opacity: 0; transform-box: view-box; transform-origin: 16.4px 11px; }
.la-shelving-unit .la-shelving-unit__fx-plant { opacity: 0; transform-box: view-box; transform-origin: 7.8px 19px; }
.la-shelving-unit .la-shelving-unit__fx-carton { opacity: 0; transform-box: view-box; transform-origin: 12.4px 19px; }
.la-shelving-unit .la-shelving-unit__fx-books { opacity: 0; transform-box: view-box; transform-origin: 16.6px 19px; }
.la-shelving-unit:hover .la-shelving-unit__unit, .la-shelving-unit.la-on .la-shelving-unit__unit { animation: la-shelving-unit-unit 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__crate-1, .la-shelving-unit.la-on .la-shelving-unit__crate-1 { animation: la-shelving-unit-crate-1 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__crate-2, .la-shelving-unit.la-on .la-shelving-unit__crate-2 { animation: la-shelving-unit-crate-2 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-jar, .la-shelving-unit.la-on .la-shelving-unit__fx-jar { animation: la-shelving-unit-fx-jar 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-parcel, .la-shelving-unit.la-on .la-shelving-unit__fx-parcel { animation: la-shelving-unit-fx-parcel 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-ball, .la-shelving-unit.la-on .la-shelving-unit__fx-ball { animation: la-shelving-unit-fx-ball 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-plant, .la-shelving-unit.la-on .la-shelving-unit__fx-plant { animation: la-shelving-unit-fx-plant 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-carton, .la-shelving-unit.la-on .la-shelving-unit__fx-carton { animation: la-shelving-unit-fx-carton 1.35s both; }
.la-shelving-unit:hover .la-shelving-unit__fx-books, .la-shelving-unit.la-on .la-shelving-unit__fx-books { animation: la-shelving-unit-fx-books 1.35s both; }
@keyframes la-shelving-unit-unit {
  0% { transform: none; animation-timing-function: steps(1, end); }
  29.63% { transform: none; animation-timing-function: ease-out; }
  33.33% { transform: translateY(.9px); animation-timing-function: linear; }
  35.56% { transform: translateY(.9px); animation-timing-function: ease-in-out; }
  42.22% { transform: none; animation-timing-function: steps(1, end); }
  50.74% { transform: none; animation-timing-function: ease-out; }
  54.44% { transform: translateY(.9px); animation-timing-function: linear; }
  56.67% { transform: translateY(.9px); animation-timing-function: ease-in-out; }
  63.33% { transform: none; animation-timing-function: steps(1, end); }
  100% { transform: none; }
}
@keyframes la-shelving-unit-crate-1 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  0% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  5.93% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: steps(1, end); }
  6% { opacity: 0; transform: translateY(-1.6px); animation-timing-function: steps(1, end); }
  84.44% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  91.11% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-shelving-unit-crate-2 {
  0% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  4.44% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  10.37% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: steps(1, end); }
  10.44% { opacity: 0; transform: translateY(-1.6px); animation-timing-function: steps(1, end); }
  89.63% { opacity: 1; transform: translateY(-1.6px); animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  96.3% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 1; transform: none; }
}
@keyframes la-shelving-unit-fx-jar {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  11.11% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  17.78% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  63.7% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  69.63% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  69.7% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shelving-unit-fx-parcel {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  18.15% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  24.81% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  68.15% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  74.07% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  74.15% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shelving-unit-fx-ball {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  25.19% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  31.85% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  72.59% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  78.52% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  78.59% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shelving-unit-fx-plant {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  32.22% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  38.89% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  65.93% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  71.85% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  71.93% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shelving-unit-fx-carton {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  39.26% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  45.93% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  70.37% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  76.3% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  76.37% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@keyframes la-shelving-unit-fx-books {
  0% { opacity: 0; transform: scale(.3); animation-timing-function: steps(1, end); }
  46.3% { opacity: 1; transform: scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52.96% { opacity: 1; transform: none; animation-timing-function: steps(1, end); }
  74.81% { opacity: 1; transform: none; animation-timing-function: ease-out; }
  80.74% { opacity: 1; transform: translateY(-1.4px) scale(.9); animation-timing-function: steps(1, end); }
  80.81% { opacity: 0; transform: none; animation-timing-function: steps(1, end); }
  100% { opacity: 0; transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-shelving-unit .la-shelving-unit__unit, .la-shelving-unit .la-shelving-unit__crate-1, .la-shelving-unit .la-shelving-unit__crate-2, .la-shelving-unit .la-shelving-unit__fx-jar, .la-shelving-unit .la-shelving-unit__fx-parcel, .la-shelving-unit .la-shelving-unit__fx-ball, .la-shelving-unit .la-shelving-unit__fx-plant, .la-shelving-unit .la-shelving-unit__fx-carton, .la-shelving-unit .la-shelving-unit__fx-books { animation: none !important; } }
`

export function ShelvingUnitIcon({ size = 24, animate, className, ...props }: ShelvingUnitIconProps) {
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
      className={`la-shelving-unit${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-shelving-unit__unit">
        <path className="la-shelving-unit__crate-1" d="M12 12V9a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" />
        <path className="la-shelving-unit__crate-2" d="M16 20v-3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" />
        {/* the stock */}
        <path className="la-shelving-unit__fx-jar" fill="currentColor" stroke="none" d="M6.3 6h2.8v1.3c.7.4 1 1 1 1.7v2.5H5.3V9c0-.7.3-1.3 1-1.7z" />
        <path className="la-shelving-unit__fx-parcel" fill="currentColor" stroke="none" d="M10.4 8.4h3.4v3.1h-3.4zM11.9 8.2 10.2 7.8 10.4 6.2zM12.3 8.2 14 7.8 13.8 6.2z" />
        <circle className="la-shelving-unit__fx-ball" cx="16.8" cy="8.9" r="2.3" fill="currentColor" stroke="none" />
        <path className="la-shelving-unit__fx-plant" fill="currentColor" stroke="none" d="M7.2 16.7C5.7 16.7 5 15.6 5 14c1.4 0 2.3.5 2.7 1.5C8.1 14.5 9 14 10.4 14c0 1.6-.7 2.7-2.2 2.7h1.6L9.3 19.5H6.1L5.6 16.7z" />
        <path className="la-shelving-unit__fx-carton" fill="currentColor" stroke="none" d="M11.3 13.8h2l1 1.8v3.9h-4v-3.9z" />
        <path className="la-shelving-unit__fx-books" fill="currentColor" stroke="none" d="M15.2 14.2h1.5v5.3h-1.5zM17.3 15h1.6v4.5h-1.6z" />
        <path d="M20 22V2" />
        <path d="M4 12h16" />
        <path d="M4 20h16" />
        <path d="M4 2v20" />
        <path d="M4 4h16" />
      </g>
    </svg>
  )
}

export default ShelvingUnitIcon
