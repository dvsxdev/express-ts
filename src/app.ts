import { cors as corsConfig } from '@/config';
import { handler, notFound } from '@/middleware';
import { routes } from '@/routes';
import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import http from 'http';
import morgan from 'morgan';

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: corsConfig.origin,
    credentials: corsConfig.credentials,
  }),
);

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.use('/api', routes);

app.use(notFound);
app.use(handler);

export { server };
