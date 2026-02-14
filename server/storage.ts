// Local file storage for self-hosted deployment
// Saves files to /opt/help-education-cms/uploads/ and serves via Express static

import path from 'path';
import fs from 'fs';

const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');

// Ensure upload directory exists
function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

export async function storagePut(
  relKey: string,
  data: Buffer | Uint8Array | string,
  contentType = 'application/octet-stream'
): Promise<{ key: string; url: string }> {
  const key = relKey.replace(/^\/+/, '');
  const filePath = path.join(UPLOAD_DIR, key);
  const dir = path.dirname(filePath);
  
  ensureDir(dir);

  const buffer = typeof data === 'string' ? Buffer.from(data) : Buffer.from(data);
  fs.writeFileSync(filePath, buffer);

  // Return URL path that will be served by Express static middleware
  const url = `/uploads/${key}`;
  return { key, url };
}

export async function storageGet(relKey: string): Promise<{ key: string; url: string }> {
  const key = relKey.replace(/^\/+/, '');
  return {
    key,
    url: `/uploads/${key}`,
  };
}
