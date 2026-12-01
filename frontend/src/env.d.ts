/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly GOOGLE_CLIENT_ID: string;
  readonly GOOGLE_CLIENT_SECRET: string;
  readonly BACKEND_URL: string;
  readonly APP_URL: string;
  /** URL Web App Google Apps Script penerima formulir pendaftaran */
  readonly PUBLIC_REGISTRATION_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
