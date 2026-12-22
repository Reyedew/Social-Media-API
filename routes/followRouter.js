import express from "express";
import {followUser, unfollowUser,getFollowers, getFollowing} from "../controllers/followController.js"
import { authenticate } from "../auth.js";
import {validateId} from "../middleware.js"

const router = express.Router()

router.post("/:id", authenticate, validateId, followUser)
router.delete("/:id", authenticate, validateId, unfollowUser)
router.get("/:id/followers", validateId, getFollowers)
router.get("/:id/following", validateId, getFollowing)

export default router