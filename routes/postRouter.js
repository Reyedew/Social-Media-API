import express from "express";
import {
  createPost,
  getAllPosts,
  getPost,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  getTopPosts,
} from "../controllers/postController.js";
import { authenticate } from "../auth.js";
import {
  validateId,
  validatePost,
  validateUpdatePost,
  validatePagination,
  validateSearch,
} from "../middleware.js";

const router = express.Router();

router.post("/", authenticate, validatePost, createPost);
router.get("/", validatePagination, validateSearch, getAllPosts);
router.get("/top", getTopPosts);
router.get("/:id", validateId, getPost);
router.patch("/:id", authenticate, validateId, validateUpdatePost, updatePost);
router.delete("/:id", authenticate, validateId, deletePost);
router.post("/:id/like", authenticate, validateId, likePost);
router.delete("/:id/like", authenticate, validateId, unlikePost);

export default router;
