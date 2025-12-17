const express = require("express");
const router = express.Router();

const { login, SignUp } = require("../Controllers/authcontroller");

router.post("/login", login);
router.post("/SignUp", SignUp);
module.exports = router;
