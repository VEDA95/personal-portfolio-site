/**
 * Minimal Lexical (Payload rich text) types and helpers for rendering in Astro.
 */

export interface LexicalNode {
    type: string;
    version?: number;
    children?: Array<LexicalNode>;
    [key: string]: unknown;
}

export interface LexicalDocument {
    root: LexicalNode & { children: Array<LexicalNode> };
    [key: string]: unknown;
}

/** Lexical text format bit flags. */
export const TEXT_FORMAT = {
    bold: 1,
    italic: 1 << 1,
    strikethrough: 1 << 2,
    underline: 1 << 3,
    code: 1 << 4,
    subscript: 1 << 5,
    superscript: 1 << 6
} as const;

export function isLexicalDocument(value: unknown): value is LexicalDocument {
    return typeof value === 'object' && value != null
        && Array.isArray((value as LexicalDocument).root?.children);
}

/** Concatenated text content of a node and its descendants. */
export function plainText(node: LexicalNode | null | undefined): string {
    if(node == null) return '';
    if(node.type === 'text' && typeof node.text === 'string') return node.text;
    if(node.type === 'linebreak') return '\n';

    return (node.children ?? []).map(plainText).join('');
}

/** Text of the first `paragraph` node, used for blog card excerpts. */
export function firstParagraphText(doc: unknown): string | null {
    if(!isLexicalDocument(doc)) return null;
    const paragraph: LexicalNode | undefined = doc.root.children.find((node) => node.type === 'paragraph' && plainText(node).trim() !== '');

    return paragraph != null ? plainText(paragraph) : null;
}

/**
 * Splits off the first H1, so a section can render it as its own heading.
 * Returns the H1 text and the remaining document.
 */
export function splitLeadingHeading(doc: unknown): { heading: string | null; body: LexicalDocument | null } {
    if(!isLexicalDocument(doc)) return { heading: null, body: null };

    const index: number = doc.root.children.findIndex((node) => node.type === 'heading' && node.tag === 'h1');
    if(index === -1) return { heading: null, body: doc };

    const children: Array<LexicalNode> = doc.root.children.filter((_, position) => position !== index);

    return {
        heading: plainText(doc.root.children[index]),
        body: { ...doc, root: { ...doc.root, children } }
    };
}
