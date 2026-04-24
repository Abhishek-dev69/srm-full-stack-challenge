const express = require("express");

const { getHealth, methodNotAllowed, postBfhl } = require("../controllers/bfhl.controller");

const router = express.Router();

router.get("/health", getHealth);
router.route("/bfhl").post(postBfhl).all(methodNotAllowed);

module.exports = router;

