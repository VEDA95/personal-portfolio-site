import { cmsFetch } from './payload';
import type { PaginatedDocs, Project } from './payload';

export async function fetchProjects(): Promise<Array<Project>> {
    const result = await cmsFetch<PaginatedDocs<Project>>('/projects', {
        sort: 'createdAt',
        depth: 1,
        limit: 100
    });

    return result?.docs ?? [];
}

/** Find a project by slug, falling back to its legacy Directus ID (for old links). */
export async function fetchProject(slugOrLegacyId: string): Promise<{ project: Project; matchedLegacyId: boolean } | null> {
    const result = await cmsFetch<PaginatedDocs<Project>>('/projects', {
        where: { or: [{ slug: { equals: slugOrLegacyId } }, { legacyId: { equals: slugOrLegacyId } }] },
        depth: 1,
        limit: 1
    });
    const project: Project | undefined = result?.docs[0];
    if(project == null) return null;

    return { project, matchedLegacyId: project.slug !== slugOrLegacyId };
}
