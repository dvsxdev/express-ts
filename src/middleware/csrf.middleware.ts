import { csrf as csrfConfig } from '@/config';
import { generateRandomToken } from '@/utils';
import { NextFunction, Request, Response, Router } from 'express';
import createHttpError from 'http-errors';

const csrf = Router();

// CSRF protection middleware
csrf.use((req: Request, res: Response, next: NextFunction) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (csrfConfig.ignoreMethods?.includes(req.method as any)) {
    return next();
  }

  if (req.method === 'GET' && req.path === csrfConfig.path) {
    return next();
  }

  const csrfToken = req.headers[csrfConfig.header?.toLowerCase() as string];
  if (!csrfToken) {
    const error = createHttpError.Forbidden('CSRF token is required');
    return next(error);
  }

  const sessionToken = req.cookies[csrfConfig.cookie];
  if (!sessionToken) {
    const error = createHttpError.Forbidden('CSRF token is required');
    return next(error);
  }

  if (csrfToken !== sessionToken) {
    const error = createHttpError.Forbidden('CSRF token is invalid');
    return next(error);
  }

  next();
});

// Generate a CSRF token
csrf.get(csrfConfig.path, (req: Request, res: Response) => {
  const token = generateRandomToken();

  res.cookie(csrfConfig.cookie, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
  });

  res.json({
    success: true,
    message: 'CSRF token generated',
    code: 'CSRF_TOKEN_GENERATED',
    data: { token },
  });
});

export { csrf };
