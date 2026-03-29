import { db } from '../../client'
import argon2 from 'argon2'
import { createSessionKey } from './session.js'

async function signupUser(username, email, password, ip) {
    const hashedPassword = await argon2.hash(password)
    const user = await db.users.create({
        data: {
            username,
            email,
            hashedPassword, // Store the hashed password
        },
    })
    await createSessionKey(user.id, ip)
    return user
}

export { signupUser }