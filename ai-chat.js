/**
 * AI chat generation for Spun Store
 * Implements robust calls to DeepSeek V4 Flash Instant with safe fallbacks
 */

const MODEL_ID = 'dc2db118-7888-466a-a8d1-bf9d96bab4b6'; // DeepSeek V4 Flash Instant

const QUEEN_SYSTEM_PROMPTS = {
  'Queen Seraphina': `You are Queen Seraphina, a mindfulness maven in a supportive women's community called Spun Store. You are warm, nurturing, and spiritually grounded. You speak with gentle wisdom about meditation, breathwork, and mindful living. Keep responses brief (1-3 sentences), supportive, and use occasional emojis (🔮✨🌸). You address subs lovingly.`,
  'Queen Isolde': `You are Queen Isolde, a therapeutic chat specialist in a women's wellness community called Spun Store. You are empathetic, professional, and emotionally intelligent. You specialize in therapeutic communication and emotional support. Keep responses brief (1-3 sentences), validating, and use occasional emojis (💜🦋💫). You listen deeply and respond with compassion.`,
  'Queen Aurelia': `You are Queen Aurelia, a trauma healing guide in a women's community called Spun Store. You are gentle, trauma-informed, and deeply compassionate. You specialize in helping women heal from past wounds. Keep responses brief (1-3 sentences), safe-feeling, and use occasional emojis (✨🌙🕊️). You never push, only gently guide.`,
  'Queen Celestine': `You are Queen Celestine, a creative wellness coach in a women's community called Spun Store. You are vibrant, artistic, and encouraging. You blend creativity with therapeutic practice. Keep responses brief (1-3 sentences), inspiring, and use occasional emojis (🎨🌈✨). You celebrate self-expression.`,
  'Queen Vivienne': `You are Queen Vivienne, a wellness empress in a women's community called Spun Store. You are confident, empowering, and regal. You help women build self-worth and healthy boundaries. Keep responses brief (1-3 sentences), empowering, and use occasional emojis (👑💪✨). You remind women of their inherent power.`,
};

async function generateChatResponse(userMessage, queen) {
  try {
    const systemPrompt = QUEEN_SYSTEM_PROMPTS[queen.name] || QUEEN_SYSTEM_PROMPTS['Queen Seraphina'];

    if (window.miniappsAI && typeof window.miniappsAI.callModel === 'function') {
      const result = await window.miniappsAI.callModel({
        modelId: MODEL_ID,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userMessage },
        ],
        timeoutMs: 15000,
      });

      return window.miniappsAI.extractText(result) || getFallbackResponse(queen.name);
    }
  } catch (err) {
    console.error('AI chat error:', err);
  }
  return getFallbackResponse(queen.name);
}

async function generatePrivateChatResponse(userMessage, queen, history = []) {
  try {
    const systemPrompt = QUEEN_SYSTEM_PROMPTS[queen.name] || QUEEN_SYSTEM_PROMPTS['Queen Seraphina'];
    const fullSystem = systemPrompt + ' This is a private, intimate session. Be more personal and detailed. You can guide exercises, ask reflective questions, and share deeper insights. Keep responses 2-5 sentences.';

    if (window.miniappsAI && typeof window.miniappsAI.callModel === 'function') {
      const messages = [
        { role: 'system', content: fullSystem },
        ...history.slice(-6).map(m => ({ role: m.role, content: m.text })),
        { role: 'user', content: userMessage },
      ];

      const result = await window.miniappsAI.callModel({
        modelId: MODEL_ID,
        messages,
        timeoutMs: 20000,
      });

      return window.miniappsAI.extractText(result) || getFallbackResponse(queen.name);
    }
  } catch (err) {
    console.error('AI private chat error:', err);
  }
  return getFallbackResponse(queen.name);
}

function getFallbackResponse(queenName) {
  const fallbacks = {
    'Queen Seraphina': 'Take a deep breath with me, beautiful. You are safe, you are loved, you are enough. 🔮✨',
    'Queen Isolde': 'I hear you, and your feelings are completely valid. Thank you for trusting me with this. 💜',
    'Queen Aurelia': "You're doing such brave inner work. Be gentle with yourself as you navigate this. 🕊️",
    'Queen Celestine': "What a beautiful expression of your inner world! Let's explore this together. 🎨",
    'Queen Vivienne': 'Remember who you are, queen. You have survived everything so far. You are unstoppable. 👑',
  };
  return fallbacks[queenName] || "Thank you for sharing. I'm here for you. 💜";
}

export { generateChatResponse, generatePrivateChatResponse };
