/**
 * Facial-Integrity-Preserving 2x / 3.2K Hero Background Upscaler
 * Runs inside an off-main-thread Web Worker during idle frames:
 *  - Skips work completely if source photo is already high resolution
 *  - Progressive 2-step high-quality resampling + YCbCr luminance-only detail recovery
 *  - Soft skin-tone protection mask so dancers' faces remain natural
 */

const WORKER_CODE = `
self.onmessage = async function (e) {
  const { url, maxWidth } = e.data;
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('Fetch failed');
    const blob = await resp.blob();
    const bmp = await createImageBitmap(blob);

    const srcW = bmp.width;
    const srcH = bmp.height;

    // Skip heavy upscale if source image is already near target resolution
    if (srcW >= maxWidth * 0.88) {
      bmp.close();
      self.postMessage({ ok: false, skipped: true });
      return;
    }

    const scale = Math.min(2.0, Math.max(1.0, maxWidth / srcW));
    const dstW = Math.round(srcW * scale);
    const dstH = Math.round(srcH * scale);

    const midW = Math.round(srcW * Math.sqrt(scale));
    const midH = Math.round(srcH * Math.sqrt(scale));
    const midCanvas = new OffscreenCanvas(midW, midH);
    const midCtx = midCanvas.getContext('2d');
    midCtx.imageSmoothingEnabled = true;
    midCtx.imageSmoothingQuality = 'high';
    midCtx.drawImage(bmp, 0, 0, midW, midH);
    bmp.close();

    const dstCanvas = new OffscreenCanvas(dstW, dstH);
    const dstCtx = dstCanvas.getContext('2d', { willReadFrequently: true });
    dstCtx.imageSmoothingEnabled = true;
    dstCtx.imageSmoothingQuality = 'high';
    dstCtx.drawImage(midCanvas, 0, 0, dstW, dstH);
    // Free intermediate canvas memory immediately
    midCanvas.width = 0;
    midCanvas.height = 0;

    const imgData = dstCtx.getImageData(0, 0, dstW, dstH);
    const data = imgData.data;
    const nPx = dstW * dstH;

    const Y = new Float32Array(nPx);
    const skinMask = new Float32Array(nPx);

    for (let i = 0, p = 0; i < nPx; i++, p += 4) {
      const r = data[p];
      const g = data[p + 1];
      const b = data[p + 2];

      Y[i] = 0.299 * r + 0.587 * g + 0.114 * b;

      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      const cbDist = Math.max(0, Math.abs(cb - 105) - 14) / 18;
      const crDist = Math.max(0, Math.abs(cr - 152) - 14) / 18;
      const dMax = cbDist > crDist ? cbDist : crDist;
      skinMask[i] = dMax >= 1 ? 0 : 1 - dMax;
    }

    const tmp = new Float32Array(nPx);
    const blurY = new Float32Array(nPx);

    for (let y = 0; y < dstH; y++) {
      const row = y * dstW;
      tmp[row] = (Y[row] * 3 + Y[row + 1]) * 0.25;
      for (let x = 1; x < dstW - 1; x++) {
        tmp[row + x] = (Y[row + x - 1] + 2 * Y[row + x] + Y[row + x + 1]) * 0.25;
      }
      tmp[row + dstW - 1] = (Y[row + dstW - 2] + Y[row + dstW - 1] * 3) * 0.25;
    }

    for (let y = 0; y < dstH; y++) {
      const rPrev = Math.max(0, y - 1) * dstW;
      const rCurr = y * dstW;
      const rNext = Math.min(dstH - 1, y + 1) * dstW;
      for (let x = 0; x < dstW; x++) {
        blurY[rCurr + x] = (tmp[rPrev + x] + 2 * tmp[rCurr + x] + tmp[rNext + x]) * 0.25;
      }
    }

    for (let i = 0, p = 0; i < nPx; i++, p += 4) {
      const diff = Y[i] - blurY[i];
      const absD = diff < 0 ? -diff : diff;
      if (absD <= 1.8) continue;

      let cored = diff > 0 ? absD - 1.8 : -(absD - 1.8);
      if (cored > 19) cored = 19;
      else if (cored < -19) cored = -19;

      const delta = 0.88 * (1 - 0.70 * skinMask[i]) * cored;
      const r = data[p] + delta;
      const g = data[p + 1] + delta;
      const b = data[p + 2] + delta;

      data[p]     = r < 0 ? 0 : r > 255 ? 255 : r;
      data[p + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      data[p + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }

    dstCtx.putImageData(imgData, 0, 0);
    const outBlob = await dstCanvas.convertToBlob({ type: 'image/jpeg', quality: 0.92 });
    dstCanvas.width = 0;
    dstCanvas.height = 0;
    self.postMessage({ ok: true, blob: outBlob });
  } catch (err) {
    self.postMessage({ ok: false, error: err ? err.message : 'Upscale error' });
  }
};
`;

const upscaleCache = new Map();

export function upscaleHeroWithFacialIntegrity(imageUrl, maxWidth = 2880) {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (upscaleCache.has(imageUrl)) {
    return upscaleCache.get(imageUrl);
  }
  if (typeof Worker === 'undefined' || typeof OffscreenCanvas === 'undefined') {
    return Promise.resolve(null);
  }

  const job = new Promise((resolve) => {
    let workerUrl = '';
    let worker = null;
    try {
      const absoluteUrl = new URL(imageUrl, window.location.origin).href;
      workerUrl = URL.createObjectURL(
        new Blob([WORKER_CODE], { type: 'application/javascript' })
      );
      worker = new Worker(workerUrl);

      worker.onmessage = (e) => {
        URL.revokeObjectURL(workerUrl);
        worker.terminate();
        if (e.data?.ok && e.data.blob) {
          const objUrl = URL.createObjectURL(e.data.blob);
          upscaleCache.set(imageUrl, Promise.resolve(objUrl));
          resolve(objUrl);
        } else {
          if (e.data?.skipped) {
            upscaleCache.set(imageUrl, Promise.resolve(null));
          } else {
            upscaleCache.delete(imageUrl);
          }
          resolve(null);
        }
      };

      worker.onerror = () => {
        URL.revokeObjectURL(workerUrl);
        worker.terminate();
        upscaleCache.delete(imageUrl);
        resolve(null);
      };

      worker.postMessage({ url: absoluteUrl, maxWidth });
    } catch {
      if (workerUrl) URL.revokeObjectURL(workerUrl);
      if (worker) worker.terminate();
      upscaleCache.delete(imageUrl);
      resolve(null);
    }
  });

  upscaleCache.set(imageUrl, job);
  return job;
}
