const morgan = require('morgan');

// Custom Morgan format for request logging
const requestLogger = morgan((tokens, req, res) => {
  return [
    tokens.method(req, res),
    tokens.url(req, res),
    tokens.status(req, res),
    tokens['response-time'](req, res), 'ms',
    '-',
    tokens['user-agent'](req, res),
    req.user ? `User: ${req.user.email}` : 'Anonymous'
  ].join(' ');
});

module.exports = {
  requestLogger,
};
