import Jsonary from '@neabyte/jsonary'

/**
 * Create a new Jsonary instance
 * @param path - The path to the database file
 * @returns A new Jsonary instance
 */
export default new Jsonary({ path: `${Deno.cwd()}/db.json` })
