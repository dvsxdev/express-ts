import type { NextFunction, Request, Response } from 'express';

export type TypedRequestHandler<T = unknown> = (
  req: Request,
  res: Response<T>,
  next: NextFunction,
) => Promise<void> | void;

export const wrap = <T = unknown>(fn: TypedRequestHandler<T>): TypedRequestHandler<T> => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
