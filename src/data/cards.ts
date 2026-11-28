import { mediaUrl } from './payload';
import type { Project } from './payload';

/** Slim project shape passed to React islands, so rich text content isn't serialized into the page. */
export interface ProjectCard {
    id: string;
    slug: string;
    name: string;
    shortDescription: string | null;
    imageUrl: string | null;
}

export function toProjectCard(project: Project): ProjectCard {
    return {
        id: project.id,
        slug: project.slug ?? project.id,
        name: project.name,
        shortDescription: project.shortDescription ?? null,
        imageUrl: mediaUrl(project.panelImage, 'card')
    };
}
