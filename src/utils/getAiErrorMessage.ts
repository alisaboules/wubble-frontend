import axios from 'axios';

export const getAiErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const code = error.response?.data?.code;

    if (code === 'ai_not_configured') {
      return 'Wubble AI пока не настроен.';
    }

    if (code === 'ai_tool_limit') {
      return 'Слишком сложный запрос. Попробуйте уточнить вопрос.';
    }

    if (status === 400) {
      return 'Проверьте вопрос и попробуйте снова.';
    }

    if (status === 401) {
      return 'Войдите в аккаунт, чтобы воспользоваться Wubble AI.';
    }

    if (status === 403 || status === 404) {
      return 'Монитор или проверка недоступны.';
    }

    if (status === 429) {
      return 'Слишком много запросов. Попробуйте чуть позже.';
    }

    if (
      status === 504 ||
      error.code === 'ECONNABORTED' ||
      error.code === 'ETIMEDOUT'
    ) {
      return 'Время ожидания ответа истекло. Попробуйте снова.';
    }

    if (status && status >= 500) {
      return 'Wubble AI временно недоступен. Попробуйте позже.';
    }

    if (!error.response) {
      return 'Не удалось подключиться к Wubble AI. Проверьте соединение.';
    }
  }

  return 'Не удалось получить ответ. Попробуйте снова.';
};