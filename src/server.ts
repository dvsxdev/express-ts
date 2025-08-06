import { server } from '@/app';
import { config, logger } from '@/config';

server.listen(config.port, () => {
  console.log(`Server is running on port ${config.host}:${config.port}`);
});

// Handle uncaught exceptions (e.g., non-async throw)
process.on('uncaughtException', (err) => {
  logger.error('Uncaught Exception:', err);
  console.error('Uncaught Exception:', err);
  shutdown(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: unknown) => {
  if (reason instanceof Error) {
    logger.error('Unhandled Rejection:', reason.message, reason.stack);
  } else {
    logger.error('Unhandled Rejection (non-error):', reason);
  }
  shutdown(1);
});

process.on('SIGINT', () => {
  logger.info('SIGINT received. Shutting down gracefully.');
  shutdown(0);
});

process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Shutting down gracefully.');
  shutdown(0);
});

function shutdown(exitCode: number) {
  server.close(() => {
    logger.info('Server closed.');
    process.exit(exitCode);
  });

  setTimeout(() => {
    logger.error('Forcing shutdown due to timeout.');
    console.error('Forcing shutdown due to timeout.');
    process.exit(exitCode);
  }, 10000);
}
