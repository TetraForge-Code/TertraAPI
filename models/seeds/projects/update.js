import { db } from "../../client";

async function updateProject(projectId, name, description) {
    const updatedProject = await db.project.update({
        where: { id: projectId },
        data: {
            name,
            description,
        },
    });
    return updatedProject;
}

export { updateProject };
