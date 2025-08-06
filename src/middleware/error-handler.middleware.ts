import { errorMeta, logger } from '@/config';
import { NextFunction, Request, Response } from 'express';
import createHttpError, { HttpError } from 'http-errors';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const handler = (err: HttpError, req: Request, res: Response, next: NextFunction) => {
  const status = err.statusCode ?? 500;

  const { code, message } = errorMeta[status] || errorMeta[500];

  if (status >= 500) {
    logger.error({
      message: err.message,
      path: req.originalUrl,
      method: req.method,
      stack: err.stack,
    });
  }

  res.status(status).json({
    success: false,
    code: err.code ?? code,
    message: err.message ?? message,
    ...(err.errors && { errors: err.errors }),
    ...(status >= 500 && { path: req.path, method: req.method }),
  });
};

export const notFound = (req: Request, res: Response, next: NextFunction) => {
  logger.error({
    message: `Cannot ${req.method} ${req.url}`,
    path: req.url,
    code: 404,
    timestamp: new Date().toISOString(),
  });

  next(createHttpError.NotFound(`Cannot ${req.method} ${req.url}`));
};
