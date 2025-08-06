export const errorMeta: Record<number, { code: string; message: string }> = {
  400: { code: 'BAD_REQUEST', message: 'Bad request' },
  401: { code: 'UNAUTHORIZED', message: 'Unauthorized access' },
  403: { code: 'FORBIDDEN', message: 'Forbidden access' },
  404: { code: 'NOT_FOUND', message: 'Resource not found' },
  422: { code: 'UNPROCESSABLE_ENTITY', message: 'The given data was invalid.' },
  500: { code: 'INTERNAL_SERVER_ERROR', message: 'Internal server error' },
};
