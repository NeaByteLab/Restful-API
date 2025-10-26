import { Send } from '@neabyte/deserve'
import db from '@core/db.ts'

/**
 * GET /users - List all users
 * @returns The response object
 */
export function GET(): Response {
  const users = db.get()
  return Send.json({
    total: users.length,
    users
  })
}

/**
 * POST /users - Create a new user
 * @param req - The request object
 * @returns The response object
 */
export async function POST(req: Request): Promise<Response> {
  try {
    const user = await req.json()
    if (!user.name || !user.email) {
      return Send.json(
        {
          error: 'Missing required fields: name and email'
        },
        { status: 400 }
      )
    }
    const newUser = {
      ...user,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    db.insert(newUser)
    return Send.json(
      {
        message: 'User created successfully',
        user: newUser
      },
      { status: 201 }
    )
  } catch (error) {
    return Send.json(
      {
        error: 'Invalid JSON in request body',
        stack: (error as Error).stack
      },
      { status: 400 }
    )
  }
}
