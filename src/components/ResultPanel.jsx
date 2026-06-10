import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Copy, Download, BookOpen } from 'lucide-react';

export default function Display({ result }) {
  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    alert("Đã sao chép vào bộ nhớ tạm!");
  };

  const handleDownload = () => {
    const blob = new Blob([result], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ho_so_chu_nhiem.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="flex-1 flex flex-col bg-white border border-emerald-100 rounded-2xl shadow-xl shadow-emerald-900/5 overflow-hidden">
      {/* Result Header */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 shrink-0">
        <div className="flex gap-4">
          <button className="text-sm font-semibold text-emerald-700 border-b-2 border-emerald-600 pb-1 px-1">Xem trước</button>
        </div>
        {result && (
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Copy size={14} /> Sao chép
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 rounded-lg text-xs font-semibold text-white hover:bg-emerald-700 shadow-md shadow-emerald-900/10 transition-colors"
            >
              <Download size={14} /> Tải file .md
            </button>
          </div>
        )}
      </div>
      
      {/* Markdown Result Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 custom-scrollbar relative">
        {result ? (
          <div className="prose prose-slate max-w-none prose-emerald">
             <ReactMarkdown>{result}</ReactMarkdown>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-100">
              <BookOpen size={32} className="text-slate-300" />
            </div>
            <p className="text-sm font-medium text-slate-500">Nhập thông tin và bấm Khởi tạo để xem kết quả.</p>
          </div>
        )}
      </div>
    </section>
  );
}
