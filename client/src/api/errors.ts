export async function readApiError(
  response: Response,
  fallback: string,
): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (typeof body !== 'object' || body === null || !('message' in body)) {
      return fallback;
    }
    const { message } = body;
    if (typeof message === 'string' && message.length > 0) {
      return message;
    }
    if (Array.isArray(message) && message.length > 0) {
      return message.filter((item) => typeof item === 'string').join(', ');
    }
  } catch {
    return fallback;
  }
  return fallback;
}
