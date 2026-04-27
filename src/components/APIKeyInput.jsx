export default function APIKeyInput({ value, onChange }) {
  return (
    <div className="space-y-3">
      <label className="block text-gray-700 font-medium">
        🔑 Gemini API Key
      </label>
      <input
        type="password"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="输入你的 Gemini API Key"
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-gray-700 placeholder-gray-400"
      />
      <p className="text-sm text-gray-500">
        需要 Google AI API Key？{' '}
        <a
          href="https://aistudio.google.com/app/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-500 hover:underline"
        >
          点击获取
        </a>
        （有免费额度）
      </p>
    </div>
  );
}
