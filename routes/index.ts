import { Send } from '@neabyte/deserve'

/**
 * API root endpoint
 * Provides API information and available endpoints
 * @returns The response object
 */
export function GET(): Response {
  return Send.json({
    name: 'RESTful API',
    version: '1.0.0',
    endpoints: {
      users: {
        list: 'GET /users',
        create: 'POST /users',
        get: 'GET /users/:id',
        update: 'PUT /users/:id',
        delete: 'DELETE /users/:id'
      }
    }
  })
}
