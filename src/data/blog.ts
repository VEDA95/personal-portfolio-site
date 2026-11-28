import { cmsFetch } from './payload';
import type { PaginatedDocs, Post } from './payload';

export const POST_CATEGORIES = {
    'general': 'General',
    'software-and-tech': 'Software / Tech',
    'after-hours': 'After Hours'
} as const satisfies Record<Post['category'], string>;

export type PostCategory = keyof typeof POST_CATEGORIES;

export const isPostCategory = (value: string | null | undefined): value is PostCategory =>
    value != null && Object.hasOwn(POST_CATEGORIES, value);

const published = { _status: { equals: 'published' } };

export async function fetchBlogPosts(): Promise<Array<Post>> {
    const result = await cmsFetch<PaginatedDocs<Post>>('/posts', {
        where: published,
        sort: '-createdAt',
        depth: 1,
        limit: 100
    });

    return result?.docs ?? [];
}

export async function fetchBlogPostsByCategory(category: PostCategory): Promise<Array<Post>> {
    const result = await cmsFetch<PaginatedDocs<Post>>('/posts', {
        where: { and: [published, { category: { equals: category } }] },
        sort: '-createdAt',
        depth: 1,
        limit: 100
    });

    return result?.docs ?? [];
}

/** Find a published post by slug, falling back to its legacy Directus ID (for old links). */
export async function fetchBlogPost(slugOrLegacyId: string): Promise<{ post: Post; matchedLegacyId: boolean } | null> {
    const result = await cmsFetch<PaginatedDocs<Post>>('/posts', {
        where: {
            and: [
                published,
                { or: [{ slug: { equals: slugOrLegacyId } }, { legacyId: { equals: slugOrLegacyId } }] }
            ]
        },
        depth: 1,
        limit: 1
    });
    const post: Post | undefined = result?.docs[0];
    if(post == null) return null;

    return { post, matchedLegacyId: post.slug !== slugOrLegacyId };
}
