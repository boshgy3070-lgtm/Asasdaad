import { ExternalLink, X } from 'lucide-react';
import { PDF_TEXTBOOK_URL } from '../data/stages';

interface PdfViewerModalProps {
  open: boolean;
  pageLabel?: string;
  onClose: () => void;
}

export function PdfViewerModal({ open, pageLabel, onClose }: PdfViewerModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="مرجع الكتاب المدرسي"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-5xl h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-base text-slate-900">
              ملف الأسئلة المرفق (اختبر نفسك)
            </h3>
            {pageLabel && (
              <>
                <span className="text-slate-300">·</span>
                <span className="text-xs text-slate-500">{pageLabel}</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={PDF_TEXTBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              فتح في نافذة
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="flex-1 bg-slate-100">
          <iframe
            src={PDF_TEXTBOOK_URL}
            title="ملف المهارات الرقمية اختبر نفسك"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
