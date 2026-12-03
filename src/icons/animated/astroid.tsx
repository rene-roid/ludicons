import { type SVGProps } from 'react'

export interface AstroidIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Boomerang throwing star: it winds back, is flung spinning away, curves round and comes whirling back from the other side, thunks into its spot and quivers still.
const css = `
.la-astroid__star { transform-box: view-box; transform-origin: 12px 12px; }
.la-astroid:hover .la-astroid__star, .la-astroid.la-on .la-astroid__star { animation: la-astroid-throw 1.25s both; }
@keyframes la-astroid-throw {
  0% { transform: translate(0px, 0px) rotate(0deg) scale(1); animation-timing-function: ease-in-out; }
  16% { transform: translate(-.6px, .6px) rotate(-35deg) scale(.88); animation-timing-function: cubic-bezier(.15, .7, .4, 1); }
  34% { transform: translate(4px, -4px) rotate(300deg) scale(.45); animation-timing-function: ease-in-out; }
  44% { transform: translate(-4px, -3px) rotate(500deg) scale(.5); animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  58% { transform: translate(0px, 0px) rotate(745deg) scale(1.06); animation-timing-function: ease-out; }
  65% { transform: translate(0px, 0px) rotate(711deg) scale(.94); animation-timing-function: ease-in-out; }
  72% { transform: translate(0px, 0px) rotate(726deg) scale(1.02); animation-timing-function: ease-in-out; }
  79% { transform: translate(0px, 0px) rotate(717deg) scale(.995); animation-timing-function: ease-in-out; }
  86% { transform: translate(0px, 0px) rotate(720deg) scale(1); animation-timing-function: steps(1, end); }
  87%, 100% { transform: none; }
}
@media (prefers-reduced-motion: reduce) { .la-astroid .la-astroid__star { animation: none !important; } }
`

export function AstroidIcon({ size = 24, animate, className, ...props }: AstroidIconProps) {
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
      className={`la-astroid${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <path className="la-astroid__star" d="M12.983 21.186a1 1 0 0 1-1.966 0 10 10 0 0 0-8.203-8.203 1 1 0 0 1 0-1.966 10 10 0 0 0 8.203-8.203 1 1 0 0 1 1.966 0 10 10 0 0 0 8.203 8.203 1 1 0 0 1 0 1.966 10 10 0 0 0-8.203 8.203" />
    </svg>
  )
}

export default AstroidIcon
