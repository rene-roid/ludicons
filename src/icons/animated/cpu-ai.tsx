import type { SVGProps } from 'react'

export interface CpuAiIconProps extends Omit<SVGProps<SVGSVGElement>, 'ref'> {
  size?: number
  /** Force the animation to play (e.g. while a parent card is hovered). Hovering the icon itself always works. */
  animate?: boolean
}

// Thinking: every other pin fires in turn as data goes in and out, and in the middle the letters AI turn into the AI
// sparkle, a big star that flares with a small one beside it, before the letters are back.
const css = `
.la-cpu-ai .la-cpu-ai__fx-star, .la-cpu-ai .la-cpu-ai__fx-mini { opacity: 0; }
.la-cpu-ai .la-cpu-ai__fx-star { transform-box: view-box; transform-origin: 11.2px 12.8px; }
.la-cpu-ai .la-cpu-ai__fx-mini { transform-box: view-box; transform-origin: 16.4px 7.8px; }
.la-cpu-ai:hover .la-cpu-ai__pins-a, .la-cpu-ai.la-on .la-cpu-ai__pins-a { animation: la-cpu-ai-run-pins-a 1.2s both; }
.la-cpu-ai:hover .la-cpu-ai__pins-b, .la-cpu-ai.la-on .la-cpu-ai__pins-b { animation: la-cpu-ai-run-pins-b 1.2s both; }
.la-cpu-ai:hover .la-cpu-ai__ai, .la-cpu-ai.la-on .la-cpu-ai__ai { animation: la-cpu-ai-run-ai 1.2s both; }
.la-cpu-ai:hover .la-cpu-ai__fx-star, .la-cpu-ai.la-on .la-cpu-ai__fx-star { animation: la-cpu-ai-star 1.2s both; }
.la-cpu-ai:hover .la-cpu-ai__fx-mini, .la-cpu-ai.la-on .la-cpu-ai__fx-mini { animation: la-cpu-ai-mini 1.2s both; }
@keyframes la-cpu-ai-run-pins-a {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  6% { opacity:0; animation-timing-function: steps(1, end); }
  22% { opacity:1; animation-timing-function: steps(1, end); }
  38% { opacity:0; animation-timing-function: steps(1, end); }
  54%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-cpu-ai-run-pins-b {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  22% { opacity:0; animation-timing-function: steps(1, end); }
  38% { opacity:1; animation-timing-function: steps(1, end); }
  54% { opacity:0; animation-timing-function: steps(1, end); }
  70%, 100% { opacity:1; animation-timing-function: steps(1, end); }
}
@keyframes la-cpu-ai-run-ai {
  0% { opacity:1; animation-timing-function: steps(1, end); }
  14% { opacity:0; animation-timing-function: steps(1, end); }
  84%, 100% { opacity:1; }
}
@keyframes la-cpu-ai-star {
  0% { opacity:0; transform:scale(.4) rotate(-45deg); animation-timing-function: steps(1, end); }
  14% { opacity:1; transform:scale(.4) rotate(-45deg); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  34%, 46% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  56% { opacity:1; transform:scale(.72); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  66%, 74% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  83.9% { opacity:1; transform:scale(.4) rotate(45deg); animation-timing-function: steps(1, end); }
  84% { opacity:0; transform:scale(.4) rotate(45deg); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:scale(.4) rotate(45deg); }
}
@keyframes la-cpu-ai-mini {
  0% { opacity:0; transform:scale(.3); animation-timing-function: steps(1, end); }
  40% { opacity:1; transform:scale(.3); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  52%, 58% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.4, 0, .2, 1); }
  66% { opacity:1; transform:scale(.6); animation-timing-function: cubic-bezier(.2, .9, .3, 1); }
  74% { opacity:1; transform:none; animation-timing-function: cubic-bezier(.6, 0, 1, .6); }
  81.9% { opacity:1; transform:scale(.3); animation-timing-function: steps(1, end); }
  82% { opacity:0; transform:scale(.3); animation-timing-function: steps(1, end); }
  100% { opacity:0; transform:scale(.3); }
}
@media (prefers-reduced-motion: reduce) { .la-cpu-ai .la-cpu-ai__pins-a, .la-cpu-ai .la-cpu-ai__pins-b, .la-cpu-ai .la-cpu-ai__ai, .la-cpu-ai .la-cpu-ai__fx-star, .la-cpu-ai .la-cpu-ai__fx-mini { animation: none !important; } }
`

export function CpuAiIcon({ size = 24, animate, className, ...props }: CpuAiIconProps) {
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
      className={`la-cpu-ai${animate ? ' la-on' : ''}${className ? ` ${className}` : ''}`}
      {...props}
    >
      <style>{css}</style>
      <g className="la-cpu-ai__pins-a">
        <path d="M12 20v2" />
        <path d="M2 7h2" />
        <path d="M17 2v2" />
        <path d="M20 12h2" />
        <path d="M2 17h2" />
        <path d="M7 2v2" />
      </g>
      <g className="la-cpu-ai__pins-b">
        <path d="M12 2v2" />
        <path d="M17 20v2" />
        <path d="M2 12h2" />
        <path d="M20 7h2" />
        <path d="M7 20v2" />
        <path d="M20 17h2" />
      </g>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <g className="la-cpu-ai__ai">
        <path d="M16 9v6" />
        <path d="M8 13h4" />
        <path d="M8 15v-4a2 2 0 0 1 4 0v4" />
      </g>
      {/* the sparkle */}
      <path className="la-cpu-ai__fx-star" fill="currentColor" strokeWidth={1} d="M11.2 7.4C11.9 11 13 12.1 16.6 12.8C13 13.5 11.9 14.6 11.2 18.2C10.5 14.6 9.4 13.5 5.8 12.8C9.4 12.1 10.5 11 11.2 7.4z" />
      <path className="la-cpu-ai__fx-mini" fill="currentColor" strokeWidth={1} d="M16.4 6.1C16.7 7.4 16.8 7.5 18.1 7.8C16.8 8.1 16.7 8.2 16.4 9.5C16.1 8.2 16 8.1 14.7 7.8C16 7.5 16.1 7.4 16.4 6.1z" />
    </svg>
  )
}

export default CpuAiIcon
