export const csrf = Object.freeze({
  path: '/csrf',
  header: 'X-CSRF-Token',
  cookie: 'csrf_token',
  ignoreMethods: ['GET', 'HEAD', 'OPTIONS'],
});
