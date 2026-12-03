import { createElement, type SVGProps } from 'react'

export type IconNode = [tag: string, attrs: Record<string, string>][]

const camel = (s: string) => s.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())

export function BaseIcon({
  nodes,
  size = 24,
  ...props
}: { nodes: IconNode; size?: number } & Omit<SVGProps<SVGSVGElement>, 'ref'>) {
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
      {...props}
    >
      {nodes.map(([tag, attrs], i) =>
        createElement(
          tag,
          Object.fromEntries([['key', i], ...Object.entries(attrs).map(([k, v]) => [camel(k), v])]),
        ),
      )}
    </svg>
  )
}
