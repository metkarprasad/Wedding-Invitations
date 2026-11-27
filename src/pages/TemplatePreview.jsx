import { lazy, Suspense, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { destinationData } from '../data/destinationData';
import { heritageData } from '../data/heritageData';
import { weddingData } from '../data/weddingData';
import NotFound from './NotFound';

const RoyalTemplate = lazy(() => import('../templates/RoyalTemplate/RoyalTemplate'));
const MinimalTemplate = lazy(() => import('../templates/MinimalTemplate/MinimalTemplate'));
const RomanticTemplate = lazy(() => import('../templates/RomanticTemplate/RomanticTemplate'));
const HeritageTemplate = lazy(() => import('../templates/HeritageTemplate/HeritageTemplate'));
const DestinationTemplate = lazy(() => import('../templates/DestinationTemplate/DestinationTemplate'));

const TEMPLATE_META = {
  royal: {
    Component: RoyalTemplate,
    data: weddingData,
    title: 'शाही मराठमोळा विवाह — प्रिया व आदित्य',
    bgClass: 'bg-[#2B060D] text-[#F6DF9B]',
  },
  minimal: {
    Component: MinimalTemplate,
    data: weddingData,
    title: 'आधुनिक अभिजात निमंत्रण — प्रिया व आदित्य',
    bgClass: 'bg-[#FAF8F3] text-[#4F6352]',
  },
  romantic: {
    Component: RomanticTemplate,
    data: weddingData,
    title: 'रोमँटिक सिनेमॅटिक निमंत्रण — प्रिया व आदित्य',
    bgClass: 'bg-[#FDF4F5] text-[#9E4F59]',
  },
  heritage: {
    Component: HeritageTemplate,
    data: heritageData,
    title: 'मराठमोळा पेशवाई वारसा — प्रिया व आदित्य',
    bgClass: 'bg-[#2C050A] text-[#F6DF9B]',
  },
  destination: {
    Component: DestinationTemplate,
    data: destinationData,
    title: 'लक्झरी डेस्टिनेशन विवाह — अनन्या व रोहन',
    bgClass: 'bg-[#FCF9F4] text-[#C98C90]',
  },
};

function InvitationLoader({ bgClass }) {
  return (
    <div
      className={`min-h-[100svh] w-full flex flex-col items-center justify-center px-6 text-center ${bgClass}`}
    >
      <p className="font-marathi-serif text-lg sm:text-xl tracking-wider">
        ॥ श्री गणेशाय नमः ॥
      </p>
      <p className="mt-2 font-marathi-sans text-xs tracking-[0.25em] opacity-80">
        निमंत्रण पुस्तिका उघडत आहे...
      </p>
    </div>
  );
}

export default function TemplatePreview() {
  const { templateId } = useParams();
  const entry = TEMPLATE_META[templateId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (entry) {
      document.title = entry.title;
    }
    return () => {
      document.title = 'शुभमंगल — मराठी डिजिटल विवाह निमंत्रण';
    };
  }, [templateId, entry]);

  if (!entry) {
    return <NotFound />;
  }

  const SelectedTemplate = entry.Component;
  return (
    <Suspense fallback={<InvitationLoader bgClass={entry.bgClass} />}>
      <SelectedTemplate data={entry.data} />
    </Suspense>
  );
}
