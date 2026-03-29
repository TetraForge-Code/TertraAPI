import { db } from '../../client'

async function deleteProjectById(projectId) {
    await db.project.delete({
        where: {
            id: projectId,
        },
    })
}

async function deleteProjectByOwnerId(ownerId) {
    await db.project.delete({
        where: {
            ownerId: ownerId,
        },
    })
}

export { deleteProjectById, deleteProjectByOwnerId };