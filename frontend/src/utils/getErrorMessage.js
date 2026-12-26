export function getErrorMessage(error, fallback = 'Something went wrong.') {
  if (error.code === 'ECONNABORTED')
    return 'The server is taking too long to respond. Please try again.';

  if (!error.response)
    return navigator.onLine
      ? 'Unable to connect to the server. Please try again later.'
      : 'Please check your internet connection.';

  const { status, data } = error.response;

  if (status >= 500) return 'Server error. Please try again later.';
  if (status === 429) return 'Too many attempts. Please wait and try again.';

  return data?.message || fallback;
}