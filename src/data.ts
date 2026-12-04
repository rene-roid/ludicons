import data from './generated/icons.json'
import type { IconNode } from './BaseIcon'

export type Icon = { name: string; tags: string[]; categories: string[]; nodes: IconNode }
export type Category = { slug: string; title: string; icon: string }

export const icons = data.icons as Icon[]
export const categories = data.categories as Category[]
export const version = data.version
export const nodesOf = (name: string) => icons.find((i) => i.name === name)!.nodes
