import { db } from "../../client";

async function getProjectById(projectId) {
    const project = await db.project.findUnique({
        where: {
            id: projectId,
        },
    });
    return project;
}

async function getProjectsByOwnerId(ownerId) {
    const projects = await db.project.findMany({
        where: {
            ownerId: ownerId,
        },
    });
    return projects;
}

export { getProjectById, getProjectsByOwnerId };
