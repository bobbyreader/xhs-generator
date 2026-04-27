import { SUGGESTED_TOPICS } from '../utils/constants';

export default function TopicInput({ value, onChange }) {
  return (
    <div className="space-y-3">
      <label className="block text-gray-700 font-medium">
        📝 输入话题
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="例如：春季穿搭、护肤心得、周末探店..."
        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-pink-400 focus:ring-2 focus:ring-pink-100 outline-none transition-all text-gray-700 placeholder-gray-400"
      />
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-500">快捷话题：</span>
        {SUGGESTED_TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => onChange(topic)}
            className="text-sm px-3 py-1 bg-gray-100 hover:bg-pink-100 hover:text-pink-600 rounded-full transition-colors text-gray-600"
          >
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}
