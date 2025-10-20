import { openDB } from 'idb';

const DATABASE_NAME = 'wso_idb';
const TABLE_NAME = 'webshoporders';

export function getDB() {
  return openDB(DATABASE_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(TABLE_NAME)) {
        db.createObjectStore(TABLE_NAME, { keyPath: 'id' });
      }
    },
  });
}

export async function getFromCache(key: string) {
  const db = await getDB();
  const result = await db.get(TABLE_NAME, key);
  return result?.data || null;
}

export async function saveToCache(key: string, data: unknown) {
  const db = await getDB();
  await db.put(TABLE_NAME, { id: key, data });
}

export async function deleteFromCache(key: string) {
  const db = await getDB();
  await db.delete(TABLE_NAME, key);
}
