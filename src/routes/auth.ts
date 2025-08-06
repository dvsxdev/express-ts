import express, { Request, Response } from 'express';

const authRouter = express.Router();

authRouter.post('/login', (req: Request, res: Response) => {
  res.json({
    success: true,
  });
});

export { authRouter };
