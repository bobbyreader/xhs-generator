import { useState } from 'react';

export default function ImagePreview({ imageData, topic }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    if (!imageData) return;

    const link = document.createElement('a');
    link.href = imageData;
    link.download = `小红书配图_${topic}_${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  if (!imageData) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
      <div className="bg-gradient-to-r from-purple-500 to-indigo-500 px-5 py-3 flex items-center justify-between">
        <span className="text-white font-bold">🖼️ 生成的配图</span>
        <button
          onClick={handleDownload}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            downloaded
              ? 'bg-white text-purple-600'
              : 'bg-white/20 text-white hover:bg-white/30'
          }`}
        >
          {downloaded ? '✓ 已下载' : '下载图片'}
        </button>
      </div>
      <div className="p-5 bg-gray-50">
        <img
          src={imageData}
          alt="生成的配图"
          className="max-w-full mx-auto rounded-xl shadow-md"
        />
      </div>
    </div>
  );
}
