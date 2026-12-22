import express from "express";
import {
  createComment,
  getComment,
  updateComment,
  deleteComment,
} from "../controllers/commentController.js";
import { authenticate } from "../auth.js";
import { validateId, validateComment } from "../middleware.js";

const router = express.Router();

router.post("/post/:id", authenticate, validateId, validateComment ,createComment);
router.get("/post/:id", validateId, getComment);
router.patch("/:id", authenticate, validateId, validateComment, updateComment);
router.delete("/:id", authenticate, validateId, deleteComment);

export default router;
