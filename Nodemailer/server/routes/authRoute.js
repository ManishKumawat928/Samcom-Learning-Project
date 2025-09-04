const express = require("express");
const { Register, Login, VerifyEmail } = require("../controllers/authController");
const auhtRouter = express.Router();

auhtRouter.post('/register',Register)
auhtRouter.get("/verify/:token", VerifyEmail);
auhtRouter.post('/login',Login)

module.exports = auhtRouter;
