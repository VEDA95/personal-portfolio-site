import { cmsFetch } from './payload';
import type { PaginatedDocs, Skill } from './payload';

export async function fetchSkills(): Promise<Array<Skill>> {
    const result = await cmsFetch<PaginatedDocs<Skill>>('/skills', {
        sort: 'createdAt',
        depth: 0,
        limit: 100
    });

    return result?.docs ?? [];
}
