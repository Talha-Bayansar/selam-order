import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Parses PostgreSQL array format (e.g., '{"1","2","5"}') to JavaScript array
 * Handles both string format and already-parsed arrays
 */
export function parsePostgresArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
  }

  if (typeof value !== 'string') {
    return []
  }

  // Handle PostgreSQL array format: {"1","2","5"}
  if (value.startsWith('{') && value.endsWith('}')) {
    const content = value.slice(1, -1)
    if (!content) {
      return []
    }
    // Split by comma, but handle quoted strings properly
    const matches = content.match(/"([^"]*)"/g)
    if (matches) {
      return matches.map((match) => match.slice(1, -1))
    }
    // Fallback: split by comma if no quotes
    return content.split(',').map((s) => s.trim())
  }

  // If it's already a JSON string, try parsing it
  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed.map(String) : [String(parsed)]
  } catch {
    // If parsing fails, return as single-item array
    return [value]
  }
}
