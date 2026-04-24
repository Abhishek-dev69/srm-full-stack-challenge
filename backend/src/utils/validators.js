const EDGE_PATTERN = /^[A-Z]->[A-Z]$/;
const INVALID_BODY_MESSAGE = "Invalid request body. Expected { data: string[] }.";

function createBadRequestError(message = INVALID_BODY_MESSAGE) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function validateRequestBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw createBadRequestError();
  }

  if (!Array.isArray(body.data) || body.data.some((item) => typeof item !== "string")) {
    throw createBadRequestError();
  }

  return body.data;
}

function parseEdgeEntry(rawEntry) {
  const normalised = rawEntry.trim();

  if (!EDGE_PATTERN.test(normalised)) {
    return {
      valid: false,
      normalised,
    };
  }

  const [parent, child] = normalised.split("->");

  if (parent === child) {
    return {
      valid: false,
      normalised,
    };
  }

  return {
    valid: true,
    normalised,
    parent,
    child,
  };
}

module.exports = {
  INVALID_BODY_MESSAGE,
  createBadRequestError,
  validateRequestBody,
  parseEdgeEntry,
};

