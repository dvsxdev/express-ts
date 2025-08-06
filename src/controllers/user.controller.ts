import { userService } from '@/services';
import { Request, Response } from 'express';

export const createUser = async (req: Request, res: Response) => {
  const user = await userService.createUser(req.body);
  res.json({
    success: true,
    message: 'User created successfully',
    code: 'USER_CREATED',
    data: user,
  });
};
