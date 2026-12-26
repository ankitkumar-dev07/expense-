export function notFound(req, res) {
  res.status(404).json({ message: 'Route not found' });
}
export function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.name === 'ValidationError' || err.name === 'CastError')
    return res.status(400).json({ message: 'Invalid request data' });
  res
    .status(err.status || 500)
    .json({ message: err.message || 'Server error' });
}
