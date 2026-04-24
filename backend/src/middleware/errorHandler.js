const { INVALID_BODY_MESSAGE } = require("../utils/validators");

function errorHandler(error, _req, res, _next) {
  if (error instanceof SyntaxError && "body" in error) {
    res.status(400).json({
      success: false,
      error: "Invalid JSON payload.",
    });
    return;
  }

  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: statusCode === 500 ? "Internal server error." : error.message || INVALID_BODY_MESSAGE,
  });
}

module.exports = {
  errorHandler,
};

