import type { ReactNode } from 'react'

// A tiny highlighter for the code panel: comments, strings, tags, keywords, attributes, numbers.
const TOKEN = new RegExp(
  [
    /(?<comment>\/\/[^\n]*|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->)/,
    /(?<string>`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')/,
    /(?<tag><\/?[A-Za-z][\w.:-]*|\/?>)/,
    /(?<keyword>\b(?:import|from|export|default|function|return|const|let|interface|extends|type|true|false|null|undefined|npx|pnpm|bunx|dlx|yarn)\b)/,
    /(?<attr>\b[a-zA-Z_:][\w:-]*(?==))/,
    /(?<number>\b\d+(?:\.\d+)?\b)/,
  ]
    .map((r) => r.source)
    .join('|'),
  'g',
)

export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of code.matchAll(TOKEN)) {
    const kind = Object.entries(m.groups!).find(([, v]) => v !== undefined)![0]
    if (m.index > last) out.push(code.slice(last, m.index))
    out.push(
      <span key={m.index} className={`tok-${kind}`}>
        {m[0]}
      </span>,
    )
    last = m.index + m[0].length
  }
  out.push(code.slice(last))
  return out
}
