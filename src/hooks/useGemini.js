import { useState } from 'react';
import { TEXT_PROMPT_TEMPLATE, IMAGE_PROMPT_TEMPLATE } from '../utils/constants';

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export function useGemini() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const generateText = async (apiKey, topic, styleName) => {
    const prompt = TEXT_PROMPT_TEMPLATE
      .replace('{topic}', topic)
      .replace('{style}', styleName);

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.9,
          maxOutputTokens: 1024,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`API 请求失败: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  };

  const generateImage = async (apiKey, topic, styleName) => {
    const prompt = IMAGE_PROMPT_TEMPLATE
      .replace('{topic}', topic)
      .replace('{style}', styleName);

    // 使用 gemini-pro-model 生成图片
    const imageModelUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent';

    const response = await fetch(`${imageModelUrl}?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 2048,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`图片 API 请求失败: ${response.status}`);
    }

    const data = await response.json();

    // 从响应中提取图片 base64 数据
    const imageParts = data.candidates?.[0]?.content?.parts?.filter(
      part => part.inlineData?.mimeType?.startsWith('image/')
    );

    if (imageParts && imageParts.length > 0) {
      const base64Data = imageParts[0].inlineData.data;
      const mimeType = imageParts[0].inlineData.mimeType;
      return `data:${mimeType};base64,${base64Data}`;
    }

    return null;
  };

  const generate = async (apiKey, topic, style) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // 并行生成文案和图片
      const [text, imageData] = await Promise.all([
        generateText(apiKey, topic, style.name),
        generateImage(apiKey, topic, style.name),
      ]);

      setResult({ text, imageData });
      return { text, imageData };
    } catch (err) {
      const errorMessage = err.message || '生成失败，请稍后重试';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setLoading(false);
    setError(null);
    setResult(null);
  };

  return {
    loading,
    error,
    result,
    generate,
    reset,
  };
}
