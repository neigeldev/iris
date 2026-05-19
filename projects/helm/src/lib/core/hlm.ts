import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Iris class composer. Wraps `clsx` (conditional class joining) with
 * `tailwind-merge` (Tailwind-aware conflict resolution).
 *
 * @example
 * hlm('px-2 py-1', condition && 'bg-primary', userClass)
 */
export function hlm(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
