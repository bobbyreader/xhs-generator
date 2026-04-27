import { useState } from 'react';

export default function ResultCard({ text }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!text) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-3 flex items-center justify-between">
        <span className="text-white font-bold">📝 生成的文案</span>
        <button
          onClick={handleCopy}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            copied
              ? 'bg-white text-pink-600'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          {copied ? '✓ 已复制' : '复制文案'}
        </button>
      </div>
      <div className="p-5">
        <div className="prose prose-pink max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
          {text}
        </div>
      </div>
    </div>
  );
}
