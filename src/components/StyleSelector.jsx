import { CONTENT_STYLES } from '../utils/constants';

export default function StyleSelector({ selected, onChange }) {
  return (
    <div className="space-y-3">
      <label className="block text-gray-700 font-medium">
        🎨 选择风格
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {CONTENT_STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => onChange(style)}
            className={`p-4 rounded-xl border-2 transition-all text-center ${
              selected?.id === style.id
                ? 'border-pink-500 bg-pink-50 shadow-sm'
                : 'border-gray-200 bg-white hover:border-pink-300 hover:bg-pink-50'
            }`}
          >
            <div className="text-2xl mb-1">{style.emoji}</div>
            <div className="font-medium text-gray-800 text-sm">{style.name}</div>
            <div className="text-xs text-gray-500 mt-1">{style.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
