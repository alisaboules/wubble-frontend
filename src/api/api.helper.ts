// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const errorCatch = (error: any): string => {
  const data = error?.response?.data;
  const message = data?.message ?? data?.title;
 
  return message ? (typeof message === 'object' ? message[0] : message) : error.message;
};