/**
 * Wraps an async controller function and automatically catches errors,
 * sending a 500 response so every controller avoids repeating try/catch.
 *
 * Usage: router.get("/", protect, asyncHandler(myController))
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch((error) =>
    res.status(500).json({ message: error.message })
  );

module.exports = asyncHandler;
