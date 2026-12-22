import express from "express";
import {register, login, refresh, logout} from "../controllers/authController.js"
import {validateRegister, validateLogin} from "../middleware.js"
import {authLimiter } from "../rateLimit.js"

const router = express.Router()
router.post("/register", authLimiter, validateRegister, register)
router.post("/login", authLimiter, validateLogin, login)
router.post("/refresh", refresh)
router.post("/logout", logout)
export default router;