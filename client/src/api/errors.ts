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
    if (typeof message === 'string' && message.trim()) {
      return message;
    }
    if (Array.isArray(message)) {
      return (
        message
          .filter((item) => typeof item === 'string' && item.trim())
          .join(', ') || fallback
      );
    }
  } catch {
    return fallback;
  }
  return fallback;
}
