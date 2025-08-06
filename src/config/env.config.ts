export const config = Object.freeze({
  port: process.env.PORT || 3000,
  host: process.env.HOST || '0.0.0.0',
  jwt_secret: process.env.JWT_SECRET || 'secret',
});
