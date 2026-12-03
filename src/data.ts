import data from './generated/icons.json'
import type { IconNode } from './BaseIcon'

export const icons = data.icons as { name: string; tags: string[]; nodes: IconNode }[]
export const version = data.version
export const nodesOf = (name: string) => icons.find((i) => i.name === name)!.nodes
