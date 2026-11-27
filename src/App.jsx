import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import TemplatePreview from './pages/TemplatePreview';

const QrMarketingGallery = lazy(() => import('./pages/QrMarketingGallery'));

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/template/:templateId" element={<TemplatePreview />} />
          <Route path="/demo/:templateId" element={<TemplatePreview />} />
          <Route
            path="/marketing/qr-gallery"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] text-[#3A1614] font-marathi-sans text-sm">
                    QR गॅलरी लोड होत आहे...
                  </div>
                }
              >
                <QrMarketingGallery />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
