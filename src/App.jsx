import { useState } from 'react';
import Header from './components/Header';
import APIKeyInput from './components/APIKeyInput';
import TopicInput from './components/TopicInput';
import StyleSelector from './components/StyleSelector';
import GenerateButton from './components/GenerateButton';
import ResultCard from './components/ResultCard';
import ImagePreview from './components/ImagePreview';
import { useGemini } from './hooks/useGemini';
import { CONTENT_STYLES } from './utils/constants';

function App() {
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('gemini_api_key') || '');
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState(CONTENT_STYLES[0]);
  const { loading, error, result, generate, reset } = useGemini();

  const handleApiKeyChange = (value) => {
    setApiKey(value);
    localStorage.setItem('gemini_api_key', value);
  };

  const handleGenerate = async () => {
    if (!apiKey.trim()) {
      alert('请先输入 Gemini API Key');
      return;
    }
    if (!topic.trim()) {
      alert('请输入话题');
      return;
    }
    if (!style) {
      alert('请选择风格');
      return;
    }

    try {
      await generate(apiKey, topic, style);
    } catch (err) {
      // Error is handled in the hook
    }
  };

  const handleReset = () => {
    setTopic('');
    setStyle(CONTENT_STYLES[0]);
    reset();
  };

  const canGenerate = apiKey.trim() && topic.trim() && style;

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* API Key Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <APIKeyInput value={apiKey} onChange={handleApiKeyChange} />
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
          <TopicInput value={topic} onChange={setTopic} />
          <StyleSelector selected={style} onChange={setStyle} />

          <div className="flex gap-3">
            <GenerateButton
              onClick={handleGenerate}
              disabled={!canGenerate}
              loading={loading}
            />
            {result && (
              <button
                onClick={handleReset}
                className="px-6 py-4 rounded-xl border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors font-medium"
              >
                重置
              </button>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-600">
            <strong>生成失败：</strong> {error}
          </div>
        )}

        {/* Results Section */}
        {result && (
          <div className="grid md:grid-cols-2 gap-6">
            <ResultCard text={result.text} />
            <ImagePreview imageData={result.imageData} topic={topic} />
          </div>
        )}

        {/* Tips Section */}
        {!result && !loading && (
          <div className="bg-pink-50 rounded-2xl p-6 border border-pink-100">
            <h3 className="font-bold text-pink-600 mb-3">💡 使用提示</h3>
            <ul className="text-pink-700 text-sm space-y-2">
              <li>• Gemini API 有免费额度限制，请关注用量</li>
              <li>• 生成的内容可以直接复制到小红书发布</li>
              <li>• 图片下载后可作为笔记封面或配图使用</li>
              <li>• 建议根据实际效果调整话题和风格</li>
            </ul>
          </div>
        )}
      </main>

      <footer className="text-center py-6 text-gray-400 text-sm">
        Made with ❤️ by Claude · 使用 Google Gemini AI
      </footer>
    </div>
  );
}

export default App;
