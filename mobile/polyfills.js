// Hermes throws on bare SharedArrayBuffer identifier; use `in` check only.
if (typeof globalThis !== 'undefined' && !('SharedArrayBuffer' in globalThis)) {
  globalThis.SharedArrayBuffer = ArrayBuffer;
}
if (typeof globalThis !== 'undefined' && !('Atomics' in globalThis)) {
  globalThis.Atomics = {};
}
