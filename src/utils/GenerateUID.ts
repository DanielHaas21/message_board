/**
 * Generate a uid for each user session, its saved into localStorage
 * @returns uid string
 */
export function generateUID(): string {
  return "uid-" + Math.random().toString(16).slice(2, 10);
}
