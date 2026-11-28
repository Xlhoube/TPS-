/**
 * TPS Video Storage Engine (IndexedDB)
 * Permite guardar, recuperar e reproduzir ficheiros de vídeo carregados
 * localmente a partir do computador sem restrições de quota do localStorage.
 */
(function(window) {
  'use strict';

  const DB_NAME = 'tps_videos_db';
  const DB_VERSION = 1;
  const STORE_NAME = 'videos';

  let dbPromise = null;
  const activeBlobs = new Map();

  function getDB() {
    if (!dbPromise) {
      dbPromise = new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          console.warn('[TPS VideoStorage] IndexedDB não suportado neste ambiente.');
          return resolve(null);
        }
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => {
          console.warn('[TPS VideoStorage] Erro ao abrir IndexedDB:', req.error);
          resolve(null);
        };
      });
    }
    return dbPromise;
  }

  const TpsVideoStorage = {
    /**
     * Guarda um ficheiro de vídeo associado a um ID de slot ou máquina
     * @param {string} id - Identificador do slot ou máquina
     * @param {File|Blob} file - Ficheiro binário de vídeo
     * @returns {Promise<{id: string, url: string, name: string, size: number}>}
     */
    async saveVideo(id, file) {
      const db = await getDB();
      if (!db || !file) {
        throw new Error('Base de dados ou ficheiro indisponível.');
      }
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const fileName = file.name || `video_${Date.now()}.mp4`;
        const record = {
          id: id,
          name: fileName,
          type: file.type || 'video/mp4',
          size: file.size || 0,
          blob: file,
          updatedAt: Date.now()
        };
        const req = store.put(record);
        req.onsuccess = () => {
          // Cria ou atualiza ObjectURL em memória para reprodução instantânea
          if (activeBlobs.has(id)) {
            try { URL.revokeObjectURL(activeBlobs.get(id).url); } catch (e) {}
          }
          const blobUrl = URL.createObjectURL(file);
          const meta = { url: blobUrl, name: fileName, size: file.size };
          activeBlobs.set(id, meta);
          resolve({ id, url: 'indexeddb:' + id, blobUrl, name: fileName, size: file.size });
        };
        req.onerror = () => reject(req.error);
      });
    },

    /**
     * Recupera os dados e ObjectURL de um vídeo pelo seu ID
     */
    async getVideo(id) {
      if (activeBlobs.has(id)) {
        return activeBlobs.get(id);
      }
      const db = await getDB();
      if (!db) return null;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(id);
        req.onsuccess = () => {
          const res = req.result;
          if (res && res.blob) {
            const blobUrl = URL.createObjectURL(res.blob);
            const meta = { url: blobUrl, name: res.name, size: res.size };
            activeBlobs.set(id, meta);
            resolve(meta);
          } else {
            resolve(null);
          }
        };
        req.onerror = () => resolve(null);
      });
    },

    /**
     * Remove um vídeo gravado do IndexedDB
     */
    async removeVideo(id) {
      if (activeBlobs.has(id)) {
        try { URL.revokeObjectURL(activeBlobs.get(id).url); } catch (e) {}
        activeBlobs.delete(id);
      }
      const db = await getDB();
      if (!db) return false;
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        const req = store.delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = () => resolve(false);
      });
    },

    /**
     * Retorna a URL de reprodução síncrona em cache ou o próprio link se não for indexeddb
     */
    resolveUrlSync(urlOrIndexedId) {
      if (!urlOrIndexedId || typeof urlOrIndexedId !== 'string') return urlOrIndexedId || '';
      if (urlOrIndexedId.startsWith('indexeddb:')) {
        const id = urlOrIndexedId.replace('indexeddb:', '').trim();
        const cached = activeBlobs.get(id);
        return cached ? cached.url : urlOrIndexedId;
      }
      return urlOrIndexedId;
    },

    /**
     * Retorna os metadados do ficheiro local em cache (nome, tamanho)
     */
    getMetaSync(idOrUrl) {
      if (!idOrUrl) return null;
      const cleanId = idOrUrl.startsWith('indexeddb:') ? idOrUrl.replace('indexeddb:', '').trim() : idOrUrl;
      return activeBlobs.get(cleanId) || null;
    },

    /**
     * Formata tamanho de ficheiro em KB / MB
     */
    formatFileSize(bytes) {
      if (!bytes || bytes <= 0) return '0 B';
      const k = 1024;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    },

    /**
     * Pré-carrega todos os vídeos para a memória ao arrancar
     */
    async preloadAll() {
      const db = await getDB();
      if (!db) return;
      return new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const store = tx.objectStore(STORE_NAME);
          const req = store.getAll();
          req.onsuccess = () => {
            (req.result || []).forEach(rec => {
              if (rec && rec.blob && !activeBlobs.has(rec.id)) {
                try {
                  const blobUrl = URL.createObjectURL(rec.blob);
                  activeBlobs.set(rec.id, {
                    url: blobUrl,
                    name: rec.name,
                    size: rec.size
                  });
                } catch (e) {
                  console.warn('[TPS VideoStorage] Erro ao criar ObjectURL para', rec.id, e);
                }
              }
            });
            // Notifica ouvintes se o DOM já estiver carregado
            window.dispatchEvent(new CustomEvent('tps_videos_loaded'));
            resolve();
          };
          req.onerror = () => resolve();
        } catch (err) {
          resolve();
        }
      });
    }
  };

  window.TpsVideoStorage = TpsVideoStorage;

  // Arranca o pré-carregamento de imediato
  if (typeof indexedDB !== 'undefined') {
    TpsVideoStorage.preloadAll();
  }
})(typeof window !== 'undefined' ? window : global);
