export interface AssetMapChunk {
  path: string;
  volumeIndex: number | null;
  offset: number | null;
  length: number | null;
}
export interface AssetMapAsset {
  id: string;
  packingList: boolean;
  chunks: AssetMapChunk[];
}
export interface AssetMap {
  path: string;
  id: string;
  annotationText: string;
  creator: string;
  issuer: string;
  issueDate: string;
  volumeCount: number | null;
  assets: AssetMapAsset[];
}
export interface VolumeIndex {
  path: string;
  index: number | null;
}
export interface PackingListAsset {
  id: string;
  annotationText: string;
  hash: string;
  hashAlgorithm: string;
  hasHashElement: boolean;
  size: number | null;
  type: string;
  originalFileName: string;
}
export interface PackingList {
  path: string;
  id: string;
  annotationText: string;
  creator: string;
  issuer: string;
  issueDate: string;
  signed: boolean;
  assets: PackingListAsset[];
}
export type CompositionAssetKind =
  'MainPicture' | 'MainStereoscopicPicture' | 'MainSound' | 'MainSubtitle' | 'AuxData';
export interface CompositionAsset {
  kind: CompositionAssetKind;
  stereoscopic: boolean;
  id: string;
  editRate: string;
  intrinsicDuration: number | null;
  entryPoint: number | null;
  duration: number | null;
  hash: string;
  frameRate: string;
  keyId: string;
}
export interface CompositionReel {
  id: string;
  assets: CompositionAsset[];
}
export interface CompositionPlaylist {
  path: string;
  id: string;
  annotationText: string;
  contentTitleText: string;
  contentKind: string;
  creator: string;
  issuer: string;
  issueDate: string;
  signed: boolean;
  reels: CompositionReel[];
}
export function parseAssetMap(text: string, path?: string): AssetMap;
export function parseVolumeIndex(text: string, path?: string): VolumeIndex;
export function parsePackingList(text: string, path?: string): PackingList;
export function parseCompositionPlaylist(text: string, path?: string): CompositionPlaylist;
