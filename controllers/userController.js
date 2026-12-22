import { User } from "../User.js";
import { Session } from "../Session.js";
import { Follow } from "../Follow.js";
import { Comment } from "../Comment.js";
import { Post } from "../Post.js";
import mongoose from "mongoose";
import { escapeRegex } from "../utils.js";
export async function getAllUsers(req, res, next) {
  try {
    const { page = 1, limit = 10, search } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const filter = {};
    if (search) {
      filter.username = { $regex: escapeRegex(search), $options: "i" };
    }
    const users = await User.find(filter)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));
    const total = await User.countDocuments(filter);
    return res.status(200).json({ users, total, page, limit });
  } catch (e) {
    next(e);
  }
}
export async function getUser(req, res, next) {
  try {
    const { id } = req.params;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.sendStatus(404);
    }
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
}
export async function getMe(req, res, next) {
  try {
    const { id } = req.user;
    const user = await User.findById(id).select("-password");
    if (!user) {
      return res.sendStatus(404);
    }
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
}
export async function updateUser(req, res, next) {
  try {
    const { id } = req.body;
    const { username, bio } = req.body;
    const user = await User.findByIdAndUpdate(
      id,
      { username, bio },
      { new: true, runValidators: true },
    ).select("-password");
    if (!user) {
      return res.sendStatus(404);
    }
    return res.status(200).json(user);
  } catch (e) {
    next(e);
  }
}
export async function deleteUser(req, res, next) {
  try {
    const { id } = req.user;
    const session = await mongoose.startSession();
    try {
      session.startTransaction();
      const user = await User.findByIdAndDelete(id, { session });
      if (!user) {
        await session.abortTransaction();
        return res.sendStatus(404);
      }
      const findAll = await Post.find({userId: id}).session(session).select("_id")
      const postIds = findAll.map(function(post){
        return post._id
      })
      await Comment.deleteMany({postId:{$in: postIds}},{session})
      await Post.deleteMany({ userId: id }, { session });
      await Comment.deleteMany({ userId: id }, { session });
      await Follow.deleteMany(
        {
          $or: [{ followerId: id }, { followingId: id }],
        },
        { session },
      );
      await Session.deleteMany({ userId: id }, { session });
    Post.updateMany({likes: id}, {$pull:{likes:id}}, {session})
      await session.commitTransaction();
    } catch (e) {
      await session.abortTransaction();
      throw e;
    } finally {
      await session.endSession();
    }
    return res.sendStatus(204);
  } catch (e) {
    next(e);
  }
}
export async function getUserStats(req, res, next){
    try{
    const {id} = req.params
    const user = await User.findById(id)
    if(!user){
        return res.sendStatus(404)
    }
    const userId = new mongoose.Types.ObjectId(id)
    const stats = await Post.aggregate([{
        $match: {userId: userId}
    },{$group: {
        _id: null,
        totalPosts: { $sum: 1 },
        totalLikes: { $sum: { $size: "$likes" } }
    }
}
])

const totalPosts = stats[0]?.totalPosts ?? 0;
const totalLikes = stats[0]?.totalLikes ?? 0;
const totalFollowers = await Follow.countDocuments({followingId:id})
const totalFollowings = await Follow.countDocuments({followerId:id})
return res.status(200).json({totalFollowers, totalFollowings, totalLikes, totalPosts})

}catch(e){
next(e)
}}