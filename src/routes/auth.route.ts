import { userController } from '@/controllers';
import { validate } from '@/middleware';
import { userSchema } from '@/schema';
import { wrap } from '@/utils';
import express from 'express';

const authRouter = express.Router();

authRouter.post(
  '/register',
  validate(userSchema.createUserSchema),
  wrap(userController.createUser),
);

export { authRouter };
