import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { useAppSettings } from "../context/AppSettingsContext";

export function NotFound() {
  const { t, isRTL } = useAppSettings();

  return (
    <div className="min-h-screen bg-[#FBF7F1] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-6xl mb-4">🌿</p>
        <h1 className="text-gray-800 text-4xl mb-2">404</h1>
        <p className="text-gray-500 mb-6">
          {isRTL 
            ? "عذراً! يبدو أن هذه الصفحة قد تاهت في البرية." 
            : "Oops! This page has wandered off into the wilderness."}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-[#C4622D] text-white px-6 py-3 rounded-xl hover:bg-[#9A4A20] transition-colors"
        >
          <ArrowLeft size={16} className="rtl-flip" /> 
          {isRTL ? "العودة للرئيسية" : "Back to Home"}
        </Link>
      </div>
    </div>
  );
}
