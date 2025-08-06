import { userRepository } from '@/repositories';
import { Prisma } from '@prisma/client';

export const createUser = async (user: Prisma.UserCreateInput) => {
  return await userRepository.createUser(user);
};
