export const MAX_AI_MESSAGE_LENGTH = 2000;
export const AI_REQUEST_TIMEOUT_MS = 70_000;
export const AI_DRAG_THRESHOLD = 5;
export const AI_BUTTON_SIZE = 50;
export const AI_SCREEN_OFFSET = 16;
export const AI_PANEL_WIDTH = 320;
export const AI_PANEL_GAP = 12;

export const AI_SUGGESTIONS = [
  {
    label: 'Какая проверка работает медленнее?',
    question: 'Какая проверка работает медленнее за последние 24 часа?',
  },
  {
    label: 'Сравни с предыдущими сутками',
    question: 'Сравни основные показатели монитора за последние 24 часа с предшествующими 24 часами.',
  },
  {
    label: 'Что со сбоями сегодня?',
    question: 'Что со сбоями сегодня?',
  },
];