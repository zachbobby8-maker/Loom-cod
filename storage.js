/**
 * Persistent storage for Spun Store
 * Integrates miniappsAI.storage with defensive local fallback
 */

const STORAGE_KEYS = {
  ENTRIES: 'spun_entries',
  CHAT_HISTORY: 'spun_chat',
  SUBSCRIPTION: 'spun_sub',
  USER_PROFILE: 'spun_user',
};

// Safe wrapper for storage operations with fallback to localStorage
async function getItem(key) {
  try {
    if (window.miniappsAI && window.miniappsAI.storage) {
      return await window.miniappsAI.storage.getItem(key);
    }
  } catch (e) {
    console.warn('miniappsAI.storage.getItem failed, falling back:', e);
  }
  // Fallback to localStorage
  try {
    return localStorage.getItem(key);
  } catch (e) {
    console.error('localStorage fallback failed:', e);
    return null;
  }
}

async function setItem(key, value) {
  try {
    if (window.miniappsAI && window.miniappsAI.storage) {
      await window.miniappsAI.storage.setItem(key, value);
      return;
    }
  } catch (e) {
    console.warn('miniappsAI.storage.setItem failed, falling back:', e);
  }
  // Fallback to localStorage
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.error('localStorage fallback setItem failed:', e);
  }
}

async function removeItem(key) {
  try {
    if (window.miniappsAI && window.miniappsAI.storage) {
      await window.miniappsAI.storage.removeItem(key);
      return;
    }
  } catch (e) {
    console.warn('miniappsAI.storage.removeItem failed, falling back:', e);
  }
  // Fallback to localStorage
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('localStorage fallback removeItem failed:', e);
  }
}

async function loadEntries() {
  try {
    const raw = await getItem(STORAGE_KEYS.ENTRIES);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse entries, falling back to empty list:', e);
    return [];
  }
}

async function saveEntries(entries) {
  await setItem(STORAGE_KEYS.ENTRIES, JSON.stringify(entries));
}

async function loadChatHistory() {
  try {
    const raw = await getItem(STORAGE_KEYS.CHAT_HISTORY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Failed to parse chat history, falling back to empty list:', e);
    return [];
  }
}

async function saveChatHistory(messages) {
  await setItem(STORAGE_KEYS.CHAT_HISTORY, JSON.stringify(messages));
}

async function loadSubscription() {
  try {
    const raw = await getItem(STORAGE_KEYS.SUBSCRIPTION);
    return raw ? JSON.parse(raw) : { active: false, plan: null };
  } catch (e) {
    console.error('Failed to parse subscription, falling back to default:', e);
    return { active: false, plan: null };
  }
}

async function saveSubscription(sub) {
  await setItem(STORAGE_KEYS.SUBSCRIPTION, JSON.stringify(sub));
}

async function loadUserProfile() {
  try {
    const raw = await getItem(STORAGE_KEYS.USER_PROFILE);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.error('Failed to parse user profile, falling back to null:', e);
    return null;
  }
}

async function saveUserProfile(profile) {
  if (profile) {
    await setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
  } else {
    await removeItem(STORAGE_KEYS.USER_PROFILE);
  }
}

export {
  STORAGE_KEYS,
  loadEntries,
  saveEntries,
  loadChatHistory,
  saveChatHistory,
  loadSubscription,
  saveSubscription,
  loadUserProfile,
  saveUserProfile,
};
