/**
 * App state management for Spun Store
 */

import {
  loadEntries,
  saveEntries,
  loadChatHistory,
  saveChatHistory,
  loadSubscription,
  saveSubscription,
  loadUserProfile,
  saveUserProfile,
} from './storage.js';

let _state = {
  currentTab: 'home',
  entries: [],
  chatMessages: [],
  subscription: { active: false, plan: null },
  queens: [],
  privateChatQueen: null,
  isGenerating: false,
  userProfile: null, // User profile: { name, gender, code }
};

const _listeners = new Set();

function getState() {
  return _state;
}

function setState(partial) {
  _state = { ..._state, ...partial };
  _listeners.forEach(fn => fn(_state));
}

function subscribe(fn) {
  _listeners.add(fn);
  return () => _listeners.delete(fn);
}

const VALID_LOGIN_CODES = ['186', '011', '908'];

async function init() {
  const [entries, chatMessages, subscription, userProfile] = await Promise.all([
    loadEntries(),
    loadChatHistory(),
    loadSubscription(),
    loadUserProfile(),
  ]);

  const queens = [
    {
      id: 'queen-gothfranni',
      name: 'Goth Franni',
      title: 'Dark-Aesthetic Mindfulness Coach',
      handle: '@gothfranni on TG',
      avatar: '🖤',
      color: '#7c3aed',
      specialties: ['goth lifestyle', 'dark breathwork', 'sensory grounding', 'therapeutic chat'],
      experience: '6 years teaching goth mindfulness rituals and sensory anchor therapy',
      bio: 'Find deep peace and safety in the shadows. Franni guides you through breathwork, sensory grounding, and raw truth. Hit her up on Telegram for private sessions!',
      sessions: 1392,
      rating: 4.97,
      tasks: ['Dark ambient breathwork', 'Shadow acceptance exercise', 'Sensory deprivation reflection'],
    },
    {
      id: 'queen-catalina',
      name: 'Catalina',
      title: 'Divine Somatic Recovery Empress',
      handle: 'yofavkitty1@gmail.com',
      avatar: '🐱',
      color: '#ec4899',
      specialties: ['trauma healing', 'sensual confidence', 'intimacy wellness', 'wellness'],
      experience: '9 years in somatic healing and divine feminine recovery',
      bio: 'Somatic guide and confidence empress. Catalina specializes in heart-opening movement, body alignment, and self-pleasure as holistic self-care. Connect via email for premium guidance.',
      sessions: 2184,
      rating: 4.89,
      tasks: ['Heart opening movement', 'Mirror connection affirmation', 'Intimate boundary writing'],
    },
    {
      id: 'queen-1',
      name: 'Queen Seraphina',
      title: 'Mindfulness Maven',
      handle: '@seraphina_zen on TG',
      avatar: '🔮',
      color: '#c084fc',
      specialties: ['mindfulness', 'meditation', 'breathwork'],
      experience: '12 years guiding souls through mindful transformation',
      bio: 'Certified meditation instructor with a gift for creating safe, nurturing spaces for deep inner work.',
      sessions: 2847,
      rating: 4.9,
      tasks: ['Morning mindfulness ritual', 'Breathwork mastery', 'Stress release practice'],
    },
    {
      id: 'queen-2',
      name: 'Queen Isolde',
      title: 'Therapeutic Chat Specialist',
      handle: '@isolde_care on TG',
      avatar: '💜',
      color: '#a78bfa',
      specialties: ['therapeutic chat', 'wellness', 'emotional support'],
      experience: '8 years in therapeutic communication and emotional wellness coaching',
      bio: 'Licensed counselor who believes in the healing power of compassionate conversation and active listening.',
      sessions: 1956,
      rating: 4.8,
      tasks: ['Emotional check-in', 'Therapeutic journaling', 'Active listening session'],
    },
    {
      id: 'queen-3',
      name: 'Queen Aurelia',
      title: 'Trauma Healing Guide',
      handle: '@aurelia_heal on TG',
      avatar: '✨',
      color: '#f472b6',
      specialties: ['trauma healing', 'resilience', 'inner child work'],
      experience: '15 years specializing in trauma-informed care and recovery',
      bio: 'Trauma-informed practitioner dedicated to helping souls reclaim their power through gentle, evidence-based approaches.',
      sessions: 3421,
      rating: 4.9,
      tasks: ['Grounding exercise', 'Inner child dialogue', 'Safe space creation'],
    },
  ];

  setState({ entries, chatMessages, subscription, userProfile, queens });
}

async function addEntry(entry) {
  const entries = [entry, ..._state.entries];
  setState({ entries });
  await saveEntries(entries);
}

async function deleteEntry(id) {
  const entries = _state.entries.filter(e => e.id !== id);
  setState({ entries });
  await saveEntries(entries);
}

async function addChatMessage(message) {
  const chatMessages = [..._state.chatMessages, message];
  setState({ chatMessages });
  await saveChatHistory(chatMessages);
}

async function clearChatHistory() {
  setState({ chatMessages: [] });
  await saveChatHistory([]);
}

async function activateSubscription(plan) {
  const subscription = { active: true, plan, activatedAt: Date.now() };
  setState({ subscription });
  await saveSubscription(subscription);
}

async function loginUser(name, gender, code) {
  const cleanCode = String(code).trim();
  if (!VALID_LOGIN_CODES.includes(cleanCode)) {
    throw new Error('INVALID_CODE');
  }
  const profile = { name, gender, code: cleanCode };
  setState({ userProfile: profile });
  await saveUserProfile(profile);
  return profile;
}

async function logoutUser() {
  setState({ userProfile: null });
  await saveUserProfile(null);
}

export {
  getState,
  setState,
  subscribe,
  init,
  addEntry,
  deleteEntry,
  addChatMessage,
  clearChatHistory,
  activateSubscription,
  loginUser,
  logoutUser,
  VALID_LOGIN_CODES,
};
