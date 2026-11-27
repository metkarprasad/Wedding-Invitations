import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Printer,
  QrCode,
  Wifi,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { demoCatalog } from '../data/demoCatalog';
import {
  downloadQrPng,
  generateQrDataUrl,
  isEnvConfiguredProduction,
  isTemporaryHost,
  resolvePublicBaseUrl,
} from '../utils/qrGenerator';
import './qrGallery.css';

export default function QrMarketingGallery() {
  const [lanOverride, setLanOverride] = useState('');
  const [qrMap, setQrMap] = useState({});
  const [copiedId, setCopiedId] = useState(null);
  const [downloadingId, setDownloadingId] = useState(null);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [showA4Preview, setShowA4Preview] = useState(false);

  const envConfigured = isEnvConfiguredProduction();
  const baseUrl = useMemo(() => resolvePublicBaseUrl(lanOverride), [lanOverride]);
  const isTemp = isTemporaryHost(baseUrl);

  const itemsWithUrls = useMemo(
    () =>
      demoCatalog.map((item) => ({
        ...item,
        fullUrl: `${baseUrl}${item.demoPath}`,
      })),
    [baseUrl]
  );

  // Generate crisp QR data URLs whenever the base URL changes
  useEffect(() => {
    let cancelled = false;
    document.title = 'QR Marketing Gallery — शुभमंगल डिजिटल आमंत्रण';

    async function buildAllQrs() {
      const entries = await Promise.all(
        itemsWithUrls.map(async (item) => {
          const dataUrl = await generateQrDataUrl(item.fullUrl, 440);
          return [item.id, dataUrl];
        })
      );
      if (!cancelled) {
        setQrMap(Object.fromEntries(entries));
      }
    }

    buildAllQrs();
    return () => {
      cancelled = true;
    };
  }, [itemsWithUrls]);

  const handleCopy = async (id, url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Fallback for older clipboards
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  const handleDownloadOne = async (item) => {
    setDownloadingId(item.id);
    try {
      await downloadQrPng({
        targetUrl: item.fullUrl,
        title: `${item.englishName} • ${item.marathiName}`,
        filename: item.qrFilename,
      });
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadAll = async () => {
    setIsDownloadingAll(true);
    try {
      for (const item of itemsWithUrls) {
        await downloadQrPng({
          targetUrl: item.fullUrl,
          title: `${item.englishName} • ${item.marathiName}`,
          filename: item.qrFilename,
        });
        await new Promise((r) => setTimeout(r, 260));
      }
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handlePrintA4 = () => {
    window.print();
  };

  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#2C1D1A]">
      {/* =====================================================================
          SCREEN MARKETING GALLERY UI (Hidden automatically during A4 printing)
      ====================================================================== */}
      <div className="no-print mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Bar & Studio Branding */}
        <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-[#E5DAC8] pb-8">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-marathi-sans text-[#6B3A2E] hover:text-[#3A1614] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>निमंत्रण संग्रहावर परत जा</span>
            </Link>

            <div className="mt-3 flex items-center gap-2.5">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#3A1614] text-[#F6DF9B]">
                <QrCode className="h-5 w-5" />
              </span>
              <div>
                <h1 className="font-marathi-serif text-2xl sm:text-4xl font-bold text-[#3A1614]">
                  शुभमंगल स्टुडिओ — QR Marketing Gallery
                </h1>
                <p className="text-xs sm:text-sm font-marathi-sans text-[#5F4B45]">
                  पाच विवाह निमंत्रण नमुन्यांचे स्वतंत्र डेमो दुवे, प्रिंट-रेडी QR कोड आणि A4 मार्केटिंग शीट
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowA4Preview((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-[#B89B6A]/60 bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#3A1614] hover:bg-[#F4EBDD] transition-colors cursor-pointer"
            >
              <Eye className="h-4 w-4" />
              <span>{showA4Preview ? 'Hide A4 Preview' : 'Preview A4 Sheet'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadAll}
              disabled={isDownloadingAll}
              className="inline-flex items-center gap-2 rounded-full border border-[#3A1614] bg-white px-4 py-2.5 text-xs sm:text-sm font-medium text-[#3A1614] hover:bg-[#FAF0E6] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              <span>{isDownloadingAll ? 'Downloading...' : 'Download All 5 QRs'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrintA4}
              className="inline-flex items-center gap-2 rounded-full bg-[#3A1614] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FAF3E4] hover:bg-[#521D1A] transition-colors shadow-sm cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>Print A4 Sheet</span>
            </button>
          </div>
        </header>

        {/* Environment URL Mode Banner (`VITE_PUBLIC_BASE_URL`) */}
        <section
          aria-label="QR Domain Configuration Status"
          className={`mt-6 rounded-2xl border p-4 sm:p-5 ${
            envConfigured && !isTemp
              ? 'border-emerald-300 bg-emerald-50/70 text-emerald-950'
              : 'border-amber-300 bg-amber-50/80 text-amber-950'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-3">
              {envConfigured && !isTemp ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
              ) : (
                <AlertTriangle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
              )}
              <div>
                <p className="text-sm font-semibold">
                  {envConfigured && !isTemp
                    ? 'Production HTTPS Domain Active — Ready for Permanent Marketing Print'
                    : 'Local / Temporary Testing Mode — Do Not Print Permanent Flyers Yet'}
                </p>
                <p className="mt-1 text-xs opacity-90">
                  Active QR Base URL:{' '}
                  <code className="rounded bg-black/5 px-1.5 py-0.5 font-mono text-[11px]">
                    {baseUrl}
                  </code>
                  {!envConfigured &&
                    ' — Set VITE_PUBLIC_BASE_URL to your permanent HTTPS domain before generating final print QRs.'}
                </p>
              </div>
            </div>

            {!envConfigured && (
              <div className="flex items-center gap-2 shrink-0">
                <Wifi className="h-4 w-4 text-amber-700 shrink-0" />
                <input
                  type="text"
                  value={lanOverride}
                  onChange={(e) => setLanOverride(e.target.value)}
                  placeholder="Optional LAN test IP (e.g. 192.168.1.8:5174)"
                  aria-label="Temporary LAN IP override for local phone testing"
                  className="w-full sm:w-64 rounded-xl border border-amber-300 bg-white px-3 py-1.5 text-xs text-[#2C1D1A] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            )}
          </div>
        </section>

        {/* Optional On-Screen A4 Sheet Preview */}
        {showA4Preview && (
          <section className="mt-8 rounded-2xl border border-[#D8CBB8] bg-neutral-100 p-4 sm:p-8 overflow-x-auto">
            <div className="a4-sheet-preview rounded-xl border border-neutral-200 p-6 sm:p-8 shadow-md">
              <A4SheetContent items={itemsWithUrls} qrMap={qrMap} baseUrl={baseUrl} />
            </div>
          </section>
        )}

        {/* Five Marketing Template QR Cards */}
        <section
          aria-label="Template QR Cards"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {itemsWithUrls.map((item) => {
            const qrSrc = qrMap[item.id];
            const isCopied = copiedId === item.id;
            const isDownloading = downloadingId === item.id;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E5DAC8] bg-white p-5 shadow-[0_12px_36px_rgba(44,29,26,0.05)]"
              >
                <div>
                  {/* Template Preview Image */}
                  <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#EFE7DA]">
                    <img
                      src={item.previewImage}
                      alt={item.englishName}
                      className="h-full w-full object-cover object-[center_20%]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                      <p className="font-marathi-serif text-lg font-bold leading-snug">
                        {item.marathiName}
                      </p>
                      <p className="text-[11px] text-white/85">{item.englishName}</p>
                    </div>
                  </div>

                  {/* Description & Sample Couple */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-marathi-sans text-[#6B3A2E] font-medium">
                        {item.sampleCouple}
                      </span>
                      <div className="flex items-center gap-1">
                        {item.palette.map((hex) => (
                          <span
                            key={hex}
                            style={{ backgroundColor: hex }}
                            className="h-3 w-3 rounded-full border border-black/15"
                          />
                        ))}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5F4B45]">
                      {item.description}
                    </p>
                  </div>

                  {/* Crisp Black-on-White Scannable QR Preview Box */}
                  <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-4 text-center">
                    <div className="mx-auto w-44 h-44 bg-white flex items-center justify-center">
                      {qrSrc ? (
                        <img
                          src={qrSrc}
                          alt={`QR code for ${item.englishName}`}
                          className="h-44 w-44 object-contain"
                        />
                      ) : (
                        <span className="text-xs text-neutral-400">Generating QR...</span>
                      )}
                    </div>
                    <p className="mt-2 font-marathi-serif text-sm font-semibold text-neutral-900">
                      {item.englishName}
                    </p>
                    <p className="text-[11px] text-neutral-600">
                      Scan to view wedding invitation
                    </p>
                  </div>

                  {/* Exact Destination URL */}
                  <div className="mt-3 rounded-xl bg-[#FAF7F2] border border-[#EAE0D0] px-3 py-2">
                    <p className="text-[10px] uppercase tracking-wider text-[#7A6258]">
                      Demo Invitation URL
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs text-[#2C1D1A]" title={item.fullUrl}>
                      {item.fullUrl}
                    </p>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-4 space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.fullUrl)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D9CCB8] bg-[#FAF7F2] px-3 py-2.5 text-xs font-medium text-[#3A1614] hover:bg-[#F2E9DA] transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadOne(item)}
                      disabled={isDownloading}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D9CCB8] bg-[#FAF7F2] px-3 py-2.5 text-xs font-medium text-[#3A1614] hover:bg-[#F2E9DA] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{isDownloading ? 'Saving...' : 'Download PNG'}</span>
                    </button>
                  </div>

                  <Link
                    to={item.demoPath}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3A1614] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF3E4] hover:bg-[#521D1A] transition-colors"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </div>

      {/* =====================================================================
          PRINTABLE A4 MARKETING SHEET (Printed cleanly via @media print)
      ====================================================================== */}
      <div className="hidden print-only-sheet a4-sheet-preview">
        <A4SheetContent items={itemsWithUrls} qrMap={qrMap} baseUrl={baseUrl} />
      </div>
    </div>
  );
}

function A4SheetContent({ items, qrMap, baseUrl }) {
  return (
    <div className="bg-white text-black">
      {/* Studio Branding Header */}
      <div className="border-b-2 border-neutral-900 pb-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-600">
          SHUBHMANGAL DIGITAL INVITATIONS • MARATHI WEDDING STUDIO
        </p>
        <h2 className="mt-1 font-marathi-serif text-2xl font-bold text-black">
          शुभमंगल — डिजिटल विवाह निमंत्रण संग्रह
        </h2>
        <p className="mt-1 text-xs text-neutral-700">
          Scan any QR code with your smartphone camera to experience the live animated Marathi invitation
        </p>
      </div>

      {/* 5 High-Contrast QR Codes Grid (fits single A4 sheet cleanly) */}
      <div className="mt-6 grid grid-cols-3 gap-5">
        {items.slice(0, 3).map((item) => (
          <A4QrTile key={item.id} item={item} qrSrc={qrMap[item.id]} />
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-5 max-w-[68%] mx-auto">
        {items.slice(3).map((item) => (
          <A4QrTile key={item.id} item={item} qrSrc={qrMap[item.id]} />
        ))}
      </div>

      {/* Footer Branding */}
      <div className="mt-6 border-t border-neutral-300 pt-3 flex items-center justify-between text-[10px] text-neutral-600">
        <span>Personalized QR Code Marathi Wedding Invitations</span>
        <span className="font-mono">{baseUrl}</span>
      </div>
    </div>
  );
}

function A4QrTile({ item, qrSrc }) {
  return (
    <div className="rounded-xl border border-neutral-300 bg-white p-3.5 text-center break-inside-avoid">
      <div className="mx-auto w-36 h-36 bg-white flex items-center justify-center">
        {qrSrc && (
          <img
            src={qrSrc}
            alt={`QR for ${item.englishName}`}
            className="w-36 h-36 object-contain"
          />
        )}
      </div>
      <p className="mt-2 font-marathi-serif text-sm font-bold text-black">
        {item.marathiName}
      </p>
      <p className="text-[11px] font-semibold text-neutral-800">
        {item.englishName}
      </p>
      <p className="mt-1 text-[10px] font-medium text-neutral-600">
        Scan to view wedding invitation
      </p>
      <p className="mt-1 font-mono text-[9px] text-neutral-500 truncate">
        {item.demoPath}
      </p>
    </div>
  );
}
