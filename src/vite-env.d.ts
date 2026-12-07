/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LEAD_FORM_ENDPOINT?: string;
  readonly VITE_LEAD_FORM_ACCESS_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
