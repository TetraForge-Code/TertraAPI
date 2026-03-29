import { db } from '../../client'

async function createProject(name, description, ownerId) {
    const project = await db.project.create({
        data: {
            name,
            description,
            ownerId,
        },
    })
    return project
}

export { createProject }