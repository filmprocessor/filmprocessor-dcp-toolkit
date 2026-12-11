export interface BlobChunkOptions {
  chunkBytes?: number;
  signal?: AbortSignal;
  shouldAbort?: () => boolean;
}
export interface BlobChunk {
  chunk: Uint8Array;
  offset: number;
  loadedBytes: number;
  totalBytes: number;
}
export function iterateBlobChunks(
  blob: Blob | File,
  options?: BlobChunkOptions,
): AsyncGenerator<BlobChunk, void, undefined>;
