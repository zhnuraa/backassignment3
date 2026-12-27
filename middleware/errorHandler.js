export function notFound(req, res, next) {
  const error = new Error('Route not found');
  error.status = 404;
  next(error);
}

export function methodNotAllowed(methods) {
  return function (req, res, next) {
    res.set('Allow', methods);
    const error = new Error('Method not allowed on this endpoint');
    error.status = 405;
    next(error);
  };
}

// Every error is returned in the same JSON format.
export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;

  if (err.code === '23505') {
    console.error('Database error:', err.message);
    status = 409;
    message = 'This value already exists';
  } else if (err.code === '23503') {
    console.error('Database error:', err.message);
    status = 400;
    message = 'Selected workout type does not exist';
  }
  const names = {
    400: 'Bad Request',
    404: 'Not Found',
    405: 'Method Not Allowed',
    409: 'Conflict',
    500: 'Internal Server Error',
    502: 'Bad Gateway'
  };

  if (status === 500) {
    console.error(err);
    message = 'An unexpected server error occurred';
  }

  const result = {
    error: names[status] || 'Request failed',
    message,
    requestId: req.requestId
  };
  if (err.details) {
    result.error = 'Validation failed';
    result.details = err.details;
  }
  return res.status(status).json(result);
}

