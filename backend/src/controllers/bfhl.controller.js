const { buildHierarchyResponse } = require("../services/hierarchy.service");
const { validateRequestBody } = require("../utils/validators");

function getHealth(_req, res) {
  res.status(200).json({
    status: "ok",
    service: "srm-full-stack-challenge-api",
    timestamp: new Date().toISOString(),
  });
}

function postBfhl(req, res, next) {
  try {
    const data = validateRequestBody(req.body);
    const response = buildHierarchyResponse(data);
    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
}

function methodNotAllowed(req, res) {
  res.status(405).json({
    success: false,
    error: `Method ${req.method} not allowed on ${req.originalUrl}.`,
  });
}

module.exports = {
  getHealth,
  postBfhl,
  methodNotAllowed,
};

