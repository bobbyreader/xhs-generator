export const CONTENT_STYLES = [
  { id: 'zhongcao', name: '种草安利', emoji: '🛍️', desc: '好物推荐、必买清单' },
  { id: 'jiaocheng', name: '干货教程', emoji: '📚', desc: '知识分享、技巧教学' },
  { id: 'daka', name: '日常打卡', emoji: '📸', desc: '生活记录、探店打卡' },
  { id: 'qinggan', name: '情感共鸣', emoji: '💭', desc: '故事叙述、情感分享' },
  { id: 'huanda', name: '混搭风格', emoji: '✨', desc: '根据话题自动匹配' },
];

export const TEXT_PROMPT_TEMPLATE = `你是一个专业的小红书内容创作者。请为以下话题生成一篇吸引人的小红书文案：
话题：{topic}
风格：{style}

要求：
- 语言活泼、有感染力，像跟朋友聊天一样
- 使用合适的 emoji 增加趣味性
- 添加 3-5 个相关话题标签（用 # 开头）
- 标题要吸引人，有悬念或共鸣
- 正文控制在 300-500 字
- 适合小红书平台风格
- 可以使用一些网络流行语
- 结尾可以添加互动引导（如"你们觉得呢？"、"评论区告诉我~"等）`;

export const IMAGE_PROMPT_TEMPLATE = `为小红书帖子生成一张吸引人的配图：
话题：{topic}
风格：{style}

要求：
- 图片风格明快清新，色彩明亮
- 适合小红书平台的高质量图片
- 不要包含文字
- 画面要吸引人、有美感
- 尺寸建议 3:4（竖版）`;

export const SUGGESTED_TOPICS = [
  '春季穿搭',
  '职场穿搭',
  '护肤心得',
  '租房改造',
  '早餐食谱',
  '周末探店',
  '健身打卡',
  '读书分享',
  '母婴好物',
  '旅行攻略',
];
