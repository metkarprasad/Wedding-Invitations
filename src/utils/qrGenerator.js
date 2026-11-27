import QRCode from 'qrcode';

/**
 * Resolves the public base URL used for QR code destinations.
 * Priority:
 *  1. `VITE_PUBLIC_BASE_URL` environment variable (production HTTPS domain)
 *  2. Temporary LAN override (for local mobile QR testing on the same Wi-Fi)
 *  3. Current `window.location.origin`
 */
export function resolvePublicBaseUrl(lanOverride = '') {
  const envBase = (import.meta.env.VITE_PUBLIC_BASE_URL || '').trim().replace(/\/+$/, '');
  if (envBase) {
    return envBase;
  }

  const trimmedOverride = lanOverride.trim().replace(/\/+$/, '');
  if (trimmedOverride) {
    if (/^https?:\/\//i.test(trimmedOverride)) {
      return trimmedOverride;
    }
    return `http://${trimmedOverride}`;
  }

  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, '');
  }

  return '';
}

export function isEnvConfiguredProduction() {
  const envBase = (import.meta.env.VITE_PUBLIC_BASE_URL || '').trim();
  return /^https:\/\//i.test(envBase) && !isTemporaryHost(envBase);
}

export function isTemporaryHost(url) {
  if (!url) return true;
  return /localhost|127\.0\.0\.1|192\.168\.|10\.\d+\.|172\.(1[6-9]|2\d|3[0-1])\./i.test(url);
}

/**
 * Generates a crisp black-on-white QR code Data URL with high error correction (`H`)
 * and generous quiet zone (`margin: 4`).
 */
export async function generateQrDataUrl(targetUrl, width = 480) {
  return QRCode.toDataURL(targetUrl, {
    width,
    margin: 4,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#000000',
      light: '#FFFFFF',
    },
  });
}

/**
 * Generates a print-friendly high-resolution PNG card (`1200x1460`) containing:
 *  - Undistorted pure black-on-white QR code (`1020x1020`, errorCorrectionLevel: 'H')
 *  - Template name below the QR code
 *  - Short call-to-action ("Scan to view wedding invitation")
 */
export async function createPrintableQrPngDataUrl({
  targetUrl,
  title,
  cta = 'Scan to view wedding invitation',
}) {
  const qrDataUrl = await generateQrDataUrl(targetUrl, 1020);

  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1460;
  const ctx = canvas.getContext('2d');

  // Solid crisp white print background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle outer cut/card hairline far from the QR quiet zone
  ctx.strokeStyle = '#E5DFD5';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  await new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, 90, 80, 1020, 1020);
      resolve();
    };
    img.onerror = reject;
    img.src = qrDataUrl;
  });

  // Template title below QR
  ctx.fillStyle = '#111111';
  ctx.font = '600 48px Georgia, "Noto Serif Devanagari", serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, canvas.width / 2, 1215);

  // Call-to-action
  ctx.fillStyle = '#4A4A4A';
  ctx.font = '500 32px system-ui, -apple-system, sans-serif';
  ctx.fillText(cta, canvas.width / 2, 1285);

  // Subtle URL reference at bottom
  ctx.fillStyle = '#777777';
  ctx.font = '400 22px ui-monospace, Consolas, monospace';
  const maxText = targetUrl.length > 56 ? `${targetUrl.slice(0, 53)}...` : targetUrl;
  ctx.fillText(maxText, canvas.width / 2, 1365);

  return canvas.toDataURL('image/png');
}

export async function downloadQrPng({ targetUrl, title, filename }) {
  const pngUrl = await createPrintableQrPngDataUrl({ targetUrl, title });
  const link = document.createElement('a');
  link.href = pngUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
