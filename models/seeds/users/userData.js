import { db } from '../../client'

async function fetchUserData(userId) {
    const user = await db.users.findUnique({
        where: {
            id: userId,
        },
        select: {
            id: true,
            username: true,
            email: true,
            // Exclude sensitive fields like hashedPassword
        },
    })
    return user
}

export { fetchUserData }

async function updateUserData(userId, newData) {
    const updatedUser = await db.users.update({
        where: { id: userId },
        data: newData.remove('password', 'hashedPassword', 'id'), // Prevent updating sensitive fields
        select: {
            id: true,
            username: true,
            email: true,
        },
    })
    return updatedUser
}

export { updateUserData }