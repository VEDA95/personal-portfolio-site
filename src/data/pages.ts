import { cmsFetch } from './payload';
import type { About, Contact, Landing, ProjectsPage, SkillsPage } from './payload';

/** Directus singletons are Payload globals. */
export type ContentPage = About | Contact | ProjectsPage | SkillsPage;

type PageSlug = 'about' | 'contact' | 'projectsPage' | 'skillsPage';

export async function fetchPage(slug: PageSlug): Promise<ContentPage | null> {
    return await cmsFetch<ContentPage>(`/globals/${slug}`, { depth: 1 });
}

export async function fetchLandingPageData(): Promise<Landing | null> {
    return await cmsFetch<Landing>('/globals/landing', { depth: 2 });
}
