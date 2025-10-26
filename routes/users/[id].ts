import { type DeserveRequest, Send } from '@neabyte/deserve'
import db from '@core/db.ts'

/**
 * GET /users/:id - Get a specific user by ID
 * @param _req - The request object
 * @param params - The parameters object
 * @returns The response object
 */
export function GET(_req: DeserveRequest, params: Record<string, string>): Response {
  const { id } = params
  const query = `id = "${id}"`
  const user = db.where(query).first()
  if (!user) {
    return Send.json(
      {
        error: 'User not found',
        id
      },
      { status: 404 }
    )
  }
  return Send.json({ user })
}

/**
 * PUT /users/:id - Update a specific user by ID
 * @param req - The request object
 * @param params - The parameters object
 * @returns The response object
 */
export async function PUT(req: DeserveRequest, params: Record<string, string>): Promise<Response> {
  const { id } = params
  const query = `id = "${id}"`
  const user = db.where(query).first()
  if (!user) {
    return Send.json(
      {
        error: 'User not found',
        id
      },
      { status: 404 }
    )
  }
  try {
    const updateData = await req.json()
    const updatePayload: Record<string, unknown> = {
      updatedAt: new Date().toISOString()
    }
    Object.assign(updatePayload, updateData)
    db.updateWhere(query, updatePayload)
    const updatedUser = db.where(query).first()
    return Send.json({
      message: 'User updated successfully',
      user: updatedUser
    })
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

/**
 * DELETE /users/:id - Delete a specific user by ID
 * @param _req - The request object
 * @param params - The parameters object
 * @returns The response object
 */
export function DELETE(_req: DeserveRequest, params: Record<string, string>): Response {
  const { id } = params
  const query = `id = "${id}"`
  const user = db.where(query).first()
  if (!user) {
    return Send.json(
      {
        error: 'User not found',
        id
      },
      { status: 404 }
    )
  }
  const deletedCount = db.deleteWhere(query)
  return Send.json({
    message: 'User deleted successfully',
    deleted: deletedCount,
    id
  })
}
