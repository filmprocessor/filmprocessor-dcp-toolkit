import type { BlobChunkOptions } from './range-reader.js';
export interface HashProgress {
  loadedBytes: number;
  totalBytes: number;
}
export interface HashOptions extends BlobChunkOptions {
  onProgress?: (progress: HashProgress) => void;
}
export function sha1Base64ForBlob(blob: Blob | File, options?: HashOptions): Promise<string>;
export function bytesToBase64(bytes: Iterable<number>): string;
