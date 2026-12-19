// Cargador seguro de video: decodifica contenedores binarios ofuscados en memoria
// y revoca la URL blob en cuanto el navegador carga los datos del reproductor.

const _K = [110, 85, 118, 48, 95, 83, 116, 85, 100, 49, 48, 95, 50, 48, 50, 54, 33, 35, 115, 69, 99];
const _H = [78, 86, 83, 69, 67, 48, 49, 0]; // "NVSEC01\0"
const _blobCache = new Map();
const _pending = new Map();

function resolveMediaPath(token) {
  // Tokens en base64 invertida para no exponer rutas legibles en el código fuente
  const id = atob(token.split('').reverse().join(''));
  return `/media/${id}.bin`;
}

export async function loadProtectedBlob(token) {
  if (_blobCache.has(token)) return _blobCache.get(token);
  if (_pending.has(token)) return _pending.get(token);

  const task = (async () => {
    const res = await fetch(resolveMediaPath(token), {
      credentials: 'same-origin',
      headers: { 'X-Requested-With': 'nuvo-player' },
    });
    if (!res.ok) throw new Error('Media load failed');
    const buf = new Uint8Array(await res.arrayBuffer());
    const hLen = _H.length;
    if (buf.length <= hLen) throw new Error('Invalid media');
    for (let i = 0; i < hLen; i++) {
      if (buf[i] !== _H[i]) throw new Error('Invalid media signature');
    }
    const payload = new Uint8Array(buf.length - hLen);
    const kLen = _K.length;
    for (let i = 0; i < payload.length; i++) {
      payload[i] = buf[hLen + i] ^ _K[i % kLen] ^ ((i * 31) & 0xff);
    }
    const blob = new Blob([payload], { type: 'video/mp4' });
    _blobCache.set(token, blob);
    return blob;
  })().finally(() => {
    _pending.delete(token);
  });

  _pending.set(token, task);
  return task;
}

export function blockMediaEvent(e) {
  e.preventDefault();
  e.stopPropagation();
  return false;
}
