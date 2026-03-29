import { db } from '../../client.js'
import crypto from 'crypto'

async function createSessionKey(userId, ip) {
    // Generate a secure random session key
    const sessionKey = crypto.randomBytes(32).toString('hex')

    // Set session expiration 48 hours from now
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 48)

    // Create session in database
    const session = await db.session.create({
        data: {
            userId: userId,
            sessionKey: sessionKey,
            expiresAt: expiresAt,
            ip: ip, // Store IP for security monitoring
        },
    })

    return sessionKey
}

async function validateSessionKey(sessionKey) {
    const session = await db.session.findUnique({
        where: {
            sessionKey: sessionKey,
        },
        include: {
            user: true, // Include user data if needed
        },
    })

    if (!session) {
        return null
    }

    // Check if session has expired
    if (new Date() > session.expiresAt) {
        // Clean up expired session
        await db.session.delete({
            where: {
                id: session.id,
            },
        })
        return null
    }

    return session
}

async function deleteSessionKey(sessionKey) {
    await db.session.deleteMany({
        where: {
            sessionKey: sessionKey,
        },
    })
}

export { createSessionKey, validateSessionKey, deleteSessionKey } 