export interface DesignStandard {
  id: string;
  name: string;
  summary: string;
  source: string;
  version: string;
  status: 'draft' | 'published' | 'deprecated';
  path: string;
  url: string;
  preview: { path: string; url: string; sha256: string };
}
