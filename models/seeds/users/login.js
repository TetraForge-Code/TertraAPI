import { db } from '../../client.js'
import argon2 from 'argon2'
import { createSessionKey } from './session.js'

async function loginUserWithEmailAndPassword(email, password, ip) {
    const user = await db.users.findUnique({
        where: {
            email: email,
        },
    })

    if (user && await argon2.verify(user.hashedPassword, password)) {
        await createSessionKey(user.id, ip)
        return true
    }
    return false
}

async function loginUserWithUsernameAndPassword(username, password, ip) {
    const user = await db.users.findUnique({
        where: {
            username: username,
        },
    })

    if (user && await argon2.verify(user.hashedPassword, password)) {
        await createSessionKey(user.id, ip)
        return true
    }
    return false
}

export { loginUserWithEmailAndPassword, loginUserWithUsernameAndPassword } 