/// <reference types="astro/client" />

interface ImportMetaEnv {
    /** Payload CMS base URL, e.g. https://api.stefanscorner.dev */
    readonly PUBLIC_PAYLOAD_URL: string;
    readonly AKISMET_BLOG_URL: string;
    readonly AKISMET_API_KEY: string;
    readonly GMAIL_USER_NAME: string;
    readonly GMAIL_APP_PASSWORD: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
