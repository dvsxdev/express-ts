import { csrf } from '@/middleware';
import express from 'express';
import { authRouter } from './auth.route';

const routes = express.Router();

routes.use(csrf);

routes.use('/auth', authRouter);

export { routes };
