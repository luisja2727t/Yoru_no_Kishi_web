/**
 * Capa genérica y reutilizable de persistencia local (localStorage).
 * Incluye prefijo de namespace, serialización segura y manejo de errores
 * para facilitar la migración futura a un backend/API sin alterar componentes.
 */

const STORAGE_PREFIX = 'ynk_store_v1_';

function isStorageAvailable(): boolean {
  try {
    const testKey = `${STORAGE_PREFIX}__test__`;
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function getStorageItem<T>(key: string, fallback: T): T {
  if (!isStorageAvailable()) return fallback;
  try {
    const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${key}`);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`[Storage] Error leyendo clave "${key}":`, error);
    return fallback;
  }
}

export function setStorageItem<T>(key: string, value: T): boolean {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[Storage] Error guardando clave "${key}":`, error);
    return false;
  }
}

export function updateStorageItem<T>(
  key: string,
  fallback: T,
  updater: (current: T) => T
): T {
  const current = getStorageItem<T>(key, fallback);
  const next = updater(current);
  setStorageItem<T>(key, next);
  return next;
}

export function removeStorageItem(key: string): boolean {
  if (!isStorageAvailable()) return false;
  try {
    window.localStorage.removeItem(`${STORAGE_PREFIX}${key}`);
    return true;
  } catch (error) {
    console.warn(`[Storage] Error eliminando clave "${key}":`, error);
    return false;
  }
}

export function clearAllStoreData(): void {
  if (!isStorageAvailable()) return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX)) {
        keysToRemove.push(k);
      }
    }
    keysToRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch (error) {
    console.warn('[Storage] Error limpiando almacenamiento:', error);
  }
}
