import express from "express";
import {
  getAllUsers,
  getUser,
  getMe,
  updateUser,
  deleteUser,
  getUserStats,
} from "../controllers/userController.js";
import { authenticate } from "../auth.js";
import { validateId } from "../middleware.js";
import { validateUpdateUser, validatePagination,validateSearch } from "../middleware.js";

const router = express.Router();

router.get("/", validatePagination, validateSearch, getAllUsers);
router.get("/me", authenticate, getMe);
router.patch("/me", authenticate, validateUpdateUser, updateUser);
router.delete("/me", authenticate, deleteUser);
router.get("/:id", validateId, getUser);
router.get("/:id/stats", validateId, getUserStats);

export default router;
