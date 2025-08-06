import { NextFunction, Request, Response } from 'express';
import createHttpError from 'http-errors';
import { ZodError, ZodType } from 'zod';

export const validate = (schema: ZodType, location: 'body' | 'query' | 'params' = 'body') => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req[location] || {});
      return next();
    } catch (error: unknown) {
      if (error instanceof ZodError) {
        const formatted: Record<string, string[]> = {};
        for (const issue of error.issues) {
          const key = issue.path.join('.');
          if (!formatted[key]) {
            formatted[key] = [];
          }
          formatted[key].push(issue.message);
        }
        const err = createHttpError.UnprocessableEntity('Validation failed');
        err.errors = formatted;

        return next(err);
      }
      return next(error);
    }
  };
};
