import type { HashOptions } from './hash.js';
export interface AssetMapChunkReference {
  path: string;
  volumeIndex?: number | null;
  offset?: number | null;
  length?: number | null;
}
export interface AssetMapReference {
  assets: Iterable<{
    id: string;
    chunks?: readonly AssetMapChunkReference[] | null;
  }>;
}
export interface PackingListReference {
  assets: Iterable<{
    id: string;
    size?: number | null;
    hash?: string | null;
    hashAlgorithm?: string | null;
  }>;
}
export interface CompositionReferenceSource<K extends string = string> {
  reels: readonly {
    id: string;
    assets: readonly {
      id: string;
      kind: K;
    }[];
  }[];
}
export interface CompositionReference<K extends string = string> {
  reelId: string;
  id: string;
  kind: K;
  presentInAssetMap: boolean;
}
export interface PackingListComparison {
  id: string;
  presentInAssetMap: boolean;
  missingPaths: string[];
  declaredSize: number | null | undefined;
  actualSize: number | null;
  sizeMatches: boolean | null;
  declaredHash: string | null;
  computedHash: string | null;
  hashMatches: boolean | null;
}
export function normalizeAssetPath(path: string): string;
export function inspectCompositionReferences<K extends string>(
  cpl: CompositionReferenceSource<K>,
  assetMap: {
    assets: Iterable<{
      id: string;
    }>;
  },
): CompositionReference<K>[];
export function verifyPackingList(
  packingList: PackingListReference,
  assetMap: AssetMapReference,
  files: Iterable<readonly [string, Blob | File]>,
  options?: HashOptions,
): Promise<PackingListComparison[]>;
