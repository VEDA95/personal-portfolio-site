import { stringify } from 'qs-esm';
import type { Media } from './types/payload-types';

export type {
    About,
    Contact,
    Landing,
    Media,
    Post,
    Project,
    ProjectsPage,
    Skill,
    SkillsPage
} from './types/payload-types';

export const PAYLOAD_URL: string = (import.meta.env.PUBLIC_PAYLOAD_URL ?? 'http://localhost:3001').replace(/\/+$/, '');

/** Shape of Payload's REST list responses. */
export interface PaginatedDocs<T> {
    docs: Array<T>;
    totalDocs: number;
    limit: number;
    page: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export class CmsError extends Error {
    constructor(public readonly status: number, path: string) {
        super(`Payload request failed: ${status} ${path}`);
    }
}

/**
 * GET a Payload REST endpoint. `query` is serialized with qs (Payload's `where` syntax).
 * Returns null on 404 so pages can render a not-found page instead of crashing.
 */
export async function cmsFetch<T>(path: string, query: Record<string, unknown> = {}): Promise<T | null> {
    const queryString: string = stringify(query, { addQueryPrefix: true });
    const response: Response = await fetch(`${PAYLOAD_URL}/api${path}${queryString}`, {
        headers: { Accept: 'application/json' }
    });

    if(response.status === 404) return null;
    if(!response.ok) throw new CmsError(response.status, path);

    return await response.json() as T;
}

/** Narrows a relationship/upload field (an ID or populated document) to the document. */
export function populated<T extends { id: string }>(value: T | string | null | undefined): T | null {
    return value != null && typeof value === 'object' ? value : null;
}

/** Absolute URL for a media document, optionally for one of its generated sizes. */
export function mediaUrl(media: Media | string | null | undefined, size?: 'card' | 'hero'): string | null {
    const doc: Media | null = populated(media);
    if(doc == null) return null;

    const url: string | null | undefined = (size != null ? doc.sizes?.[size]?.url : null) ?? doc.url;
    if(url == null) return null;

    return /^https?:\/\//.test(url) ? url : `${PAYLOAD_URL}${url}`;
}
