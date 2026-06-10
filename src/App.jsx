import { useState, useEffect } from 'react';
import ResultPanel from './components/ResultPanel';
import { generateHomeroomDocs, SECTIONS } from './lib/gemini';
import { Eye, EyeOff } from 'lucide-react';

export default function App() {
  const [data, setData] = useState({
    apiKey: '',
    model: 'gemini-3.5-flash',
    grade: 'Lớp 8/5',
    school: 'Hệ thống giáo dục Skyline Đà Nẵng',
    size: '42',
    characteristics: 'Lớp năng động, nhiều cá nhân có năng khiếu.',
    goals: 'Xây dựng tập thể đoàn kết, học tập sáng tạo.',
    selectedSections: ['plan', 'first_meeting', 'rules', 'parent_meeting']
  });

  const [result, setResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  useEffect(() => {
    const savedKey = localStorage.getItem('gvcn_api_key');
    if (savedKey) {
      setData(prev => ({ ...prev, apiKey: savedKey }));
    }
  }, []);

  const handleKeyChange = (e) => {
    const val = e.target.value;
    setData(prev => ({ ...prev, apiKey: val }));
    localStorage.setItem('gvcn_api_key', val);
  };

  const handleTextChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const toggleSection = (id) => {
    setData(prev => {
      const selected = prev.selectedSections;
      if (selected.includes(id)) {
        return { ...prev, selectedSections: selected.filter(s => s !== id) };
      } else {
        return { ...prev, selectedSections: [...selected, id] };
      }
    });
  };

  const selectAll = (e) => {
    e.preventDefault();
    setData(prev => ({ ...prev, selectedSections: SECTIONS.map(s => s.id) }));
  };

  const handleSubmit = async () => {
    if (!data.apiKey) {
      setError('Vui lòng nhập API Key.');
      return;
    }
    
    setIsGenerating(true);
    setError('');
    
    try {
      const res = await generateHomeroomDocs(data.apiKey, data.model, data, data.selectedSections);
      setResult(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-screen bg-[#f0f9f6] flex flex-col font-sans overflow-hidden text-slate-800">
      <nav className="h-16 bg-white/80 backdrop-blur-md border-b border-emerald-100 px-4 md:px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold text-emerald-900 leading-none">Trợ Lý GVCN AI</h1>
            <p className="text-[10px] md:text-xs text-emerald-600 font-medium tracking-wide uppercase">Chuyên gia Giáo dục</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-semibold text-emerald-700 uppercase">{data.model}</span>
          </div>
        </div>
      </nav>

      {error && (
        <div className="mx-6 mt-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium shrink-0">
          {error}
        </div>
      )}

      <main className="flex-1 flex flex-col lg:flex-row gap-6 p-4 md:p-6 h-full overflow-y-auto lg:overflow-hidden">
        {/* Form Panel */}
        <section className="w-full lg:w-[360px] flex-shrink-0 flex flex-col gap-4 lg:overflow-y-auto lg:pr-2 custom-scrollbar lg:h-full">
          {/* API Configuration */}
          <div className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm shadow-emerald-900/5 flex flex-col gap-3">
            <label className="text-[11px] font-bold text-slate-500 uppercase block">Cấu hình hệ thống</label>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">API Key</label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  value={data.apiKey}
                  onChange={handleKeyChange}
                  placeholder="Nhập Gemini API Key..."
                  className="w-full pl-3 pr-10 py-1.5 border border-slate-200 bg-slate-50 rounded-md text-sm focus:ring-1 focus:ring-emerald-400 outline-none transition-all text-slate-800 m-0"
                />
                <button
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3 top-2 text-slate-400 hover:text-slate-600"
                >
                  {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              {!data.apiKey && <p className="text-[10px] text-amber-500 mt-1">Vui lòng nhập API key</p>}
            </div>
            
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Mô hình AI</label>
              <select
                name="model"
                value={data.model}
                onChange={handleTextChange}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 m-0"
              >
                <option value="gemini-3.5-flash">gemini-3.5-flash (Mới)</option>
                <option value="gemini-3-flash">gemini-3-flash</option>
                <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite</option>
                <option value="gemini-2.5-flash">gemini-2.5-flash</option>
                <option value="gemini-2.5-pro">gemini-2.5-pro</option>
              </select>
            </div>
          </div>

          {/* Class Information */}
          <div className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm shadow-emerald-900/5 flex flex-col gap-3">
            <label className="text-[11px] font-bold text-slate-500 uppercase block">Thông tin Lớp học</label>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Khối lớp / Tên lớp</label>
                <input
                  type="text"
                  name="grade"
                  value={data.grade}
                  onChange={handleTextChange}
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 m-0"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 block mb-1">Sĩ số</label>
                <input
                  type="number"
                  name="size"
                  value={data.size}
                  onChange={handleTextChange}
                  placeholder="VD: 35"
                  className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 m-0"
                />
              </div>
            </div>
            
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Trường/Đơn vị</label>
              <input
                type="text"
                name="school"
                value={data.school}
                onChange={handleTextChange}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 m-0"
              />
            </div>
            
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Mục tiêu của lớp</label>
              <textarea
                name="goals"
                value={data.goals}
                onChange={handleTextChange}
                rows={2}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm h-16 resize-none outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 custom-scrollbar m-0"
                placeholder="VD: Xây dựng tập thể đoàn kết..."
              />
            </div>
            
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Đặc điểm nổi bật</label>
              <textarea
                name="characteristics"
                value={data.characteristics}
                onChange={handleTextChange}
                rows={2}
                className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-800 rounded-md text-sm h-16 resize-none outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 custom-scrollbar m-0"
                placeholder="VD: Nhiều học sinh cá tính, năng động..."
              />
            </div>
          </div>

          {/* Content Selection */}
          <div className="bg-white border border-emerald-100 rounded-xl p-4 shadow-sm shadow-emerald-900/5 flex flex-col gap-2">
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-bold text-slate-500 uppercase block">Hạng mục hồ sơ</label>
              <button 
                type="button" 
                onClick={selectAll} 
                className="text-[10px] text-emerald-600 font-semibold hover:text-emerald-800 transition-colors"
              >
                Chọn tất cả
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              {SECTIONS.map(s => {
                const isSelected = data.selectedSections.includes(s.id);
                return (
                  <label 
                    key={s.id} 
                    className={`flex items-center gap-2 text-xs p-2 rounded cursor-pointer border transition-colors m-0 ${
                      isSelected ? 'bg-emerald-50 border-emerald-200 text-emerald-800 font-medium' : 'bg-slate-50 border-transparent text-slate-600 hover:border-emerald-200'
                    }`}
                  >
                    <input 
                      type="checkbox" 
                      className="accent-emerald-600 h-3 w-3 m-0 p-0"
                      checked={isSelected}
                      onChange={() => toggleSection(s.id)}
                    />
                    <span className="truncate">{s.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={handleSubmit}
            disabled={isGenerating || data.selectedSections.length === 0 || !data.apiKey}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2 transition-transform active:translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed mt-2 shrink-0 mb-4 lg:mb-0"
          >
            {isGenerating ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Đang phân tích dữ liệu...
              </div>
            ) : (
              <>
                <span>🚀</span>
                Khởi tạo Hồ sơ Chủ nhiệm
              </>
            )}
          </button>
        </section>

        <ResultPanel result={result} />
      </main>

      <footer className="h-8 bg-emerald-900 text-emerald-300 px-6 hidden md:flex items-center justify-between text-[10px] font-medium shrink-0">
        <div className="flex items-center gap-4">
          <span>Sẵn sàng: {data.school} / {data.grade}</span>
        </div>
        <div className="opacity-80">
          Bản quyền © 2024 Hệ thống Trợ lý Giáo viên AI
        </div>
      </footer>
    </div>
  );
}

