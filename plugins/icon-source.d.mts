import type { Plugin } from 'vite'

export function toJsx(tsx: string, file: string): Promise<string>
export function iconSource(): Plugin
export const ICON_FILE: RegExp
export function iconBlock(id: string): string | null
