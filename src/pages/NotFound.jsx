import { ArrowLeft, QrCode } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full bg-[#FAF7F2] text-[#2C1D1A] flex items-center justify-center px-5 py-16 text-center">
      <div className="max-w-md w-full rounded-3xl border border-[#E5DAC8] bg-white p-8 sm:p-10 shadow-sm">
        <p className="font-marathi-sans text-xs tracking-[0.22em] text-[#8B1D2C]">
          ४०४ • पृष्ठ उपलब्ध नाही
        </p>
        <h1 className="mt-3 font-marathi-serif text-3xl font-bold text-[#3A1614]">
          निमंत्रण सापडले नाही
        </h1>
        <p className="mt-3 font-marathi-sans text-sm leading-relaxed text-[#5F4B45]">
          तुम्ही शोधत असलेला विवाह निमंत्रण दुवा उपलब्ध नाही किंवा बदलला आहे. कृपया मुख्य संग्रह किंवा QR गॅलरी पहा.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#3A1614] px-5 py-2.5 text-sm font-marathi-sans text-[#FAF3E4] hover:bg-[#521D1A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>मुख्य पृष्ठ</span>
          </Link>
          <Link
            to="/marketing/qr-gallery"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#B89B6A]/60 bg-[#FAF7F2] px-5 py-2.5 text-sm font-marathi-sans text-[#3A1614] hover:bg-[#F3E9D8] transition-colors"
          >
            <QrCode className="h-4 w-4" />
            <span>QR गॅलरी</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
