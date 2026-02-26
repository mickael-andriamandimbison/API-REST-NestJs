export function responseFormatier<T>(message: string, data: T | null = null) {
  return {
    status: 'succés',
    message,
    data,
  };
}
