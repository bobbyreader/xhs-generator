export default function Header() {
  return (
    <header className="bg-white border-b border-gray-100 py-4 px-6">
      <div className="max-w-4xl mx-auto flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-400 rounded-xl flex items-center justify-center">
          <span className="text-white text-xl">📕</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800">小红书内容生成器</h1>
          <p className="text-sm text-gray-500">AI 帮你写文案 · 生成配图</p>
        </div>
      </div>
    </header>
  );
}
