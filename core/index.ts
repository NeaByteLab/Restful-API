import { Router } from '@neabyte/deserve'
import { Logger } from '@core/mware/index.ts'

/**
 * Create a new router instance
 * @param prefix - The prefix of the routes
 * @param extension - The extension of the routes
 * @returns A new router instance
 */
const router = new Router({
  prefix: `${Deno.cwd()}/routes`,
  extension: '.ts'
})

/**
 * Apply the logger middleware to the router
 * @param router - The router instance
 * @returns The router instance
 */
router.use(Logger)

/**
 * Start the server
 * @param port - The port to start the server on
 * @returns The server instance
 */
router.serve(8000)
