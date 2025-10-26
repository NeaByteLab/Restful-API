import type { DeserveRequest } from '@neabyte/deserve'

/**
 * Logger middleware to log the request method and URL
 * @param req - The request object
 * @returns The response object
 */
export default function Logger(req: Request | DeserveRequest): null | Response {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] [${req.method}] ${req.url}`)
  return null
}
