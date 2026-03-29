import { db } from '../../client'

async function deleteUserById(userId) {
    await db.users.delete({
        where: {
            id: userId,
        },
    })
}

async function deleteUserByEmail(email) {
    await db.users.delete({
        where: {
            email: email,
        },
    })
}

async function deleteUserByUsername(username) {
    await db.users.delete({
        where: {
            username: username,
        },
    })
}

export { deleteUserById, deleteUserByEmail, deleteUserByUsername }