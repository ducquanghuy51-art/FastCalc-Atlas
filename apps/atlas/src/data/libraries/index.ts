import type { JsApiItem, JsGroup, JsLibrary, JsMajorGroup } from '../../types/atlas';
import { fastcalcLibrary } from './fastcalc';

const stubLibraries: JsLibrary[] = [
  fastcalcLibrary,
];

export const JS_LIBRARIES: JsLibrary[] = stubLibraries;

export const DEFAULT_LIBRARY_ID = fastcalcLibrary.id;

const loadedLibrariesMap = new Map<string, JsLibrary>([[fastcalcLibrary.id, fastcalcLibrary]]);

const libraryLoaders: Record<string, () => Promise<JsLibrary>> = {
  fastcalc: async () => fastcalcLibrary,
};

export function getLibraryById(libraryId: string): JsLibrary {
  return (
    loadedLibrariesMap.get(libraryId) ??
    stubLibraries.find((l) => l.id === libraryId) ??
    fastcalcLibrary
  );
}

export function getLoadedLibraryById(libraryId: string): JsLibrary | undefined {
  return loadedLibrariesMap.get(libraryId);
}

export async function loadLibraryById(libraryId: string): Promise<JsLibrary> {
  const existing = loadedLibrariesMap.get(libraryId);
  if (existing) return existing;
  const loader = libraryLoaders[libraryId];
  if (!loader) return fastcalcLibrary;
  const loaded = await loader();
  loadedLibrariesMap.set(libraryId, loaded);
  return loaded;
}

export function countMajorGroupItems(majorGroup: JsMajorGroup): number {
  return majorGroup.groups.reduce((sum, g) => sum + g.items.length, 0);
}

export function countLibraryItems(library: JsLibrary): number {
  if (typeof library.itemCount === 'number' && library.itemCount > 0) {
    return library.itemCount;
  }
  return library.majorGroups.reduce((sum, mg) => sum + countMajorGroupItems(mg), 0);
}

export function countLibraryGroups(library: JsLibrary): number {
  if (typeof library.groupCount === 'number' && library.groupCount > 0) {
    return library.groupCount;
  }
  return library.majorGroups.reduce((sum, mg) => sum + mg.groups.length, 0);
}

export function resolveItemInLibrary(
  library: JsLibrary,
  itemId: string | null
): {
  majorGroup: JsMajorGroup | undefined;
  group: JsGroup | undefined;
  item: JsApiItem | undefined;
} {
  if (!itemId) {
    return { majorGroup: undefined, group: undefined, item: undefined };
  }
  for (const majorGroup of library.majorGroups) {
    for (const group of majorGroup.groups) {
      const found = group.items.find((it) => it.id === itemId);
      if (found) {
        return { majorGroup, group, item: found };
      }
    }
  }
  return { majorGroup: undefined, group: undefined, item: undefined };
}

export function findGroupLocationInLibrary(
  library: JsLibrary,
  groupId: string
): { majorGroupId: string; groupId: string } | undefined {
  for (const majorGroup of library.majorGroups) {
    if (majorGroup.groups.some((g) => g.id === groupId)) {
      return { majorGroupId: majorGroup.id, groupId };
    }
  }
  return undefined;
}
