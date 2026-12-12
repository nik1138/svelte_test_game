// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'svelte-test-game-theme',
  language: 'svelte-test-game-language',
  questionMode: 'svelte-test-game-question-mode',
  questionTopics: 'svelte-test-game-question-topics',
  gameMode: 'svelte-test-game-game-mode',
  timer: 'svelte-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
