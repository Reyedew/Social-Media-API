import { Follow } from "../Follow.js";
import { User } from "../User.js";

export async function followUser(req, res, next) {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;
    if (id === userId) {
      return res.sendStatus(400);
    }
    const user = await User.findById(id);
    if (!user) {
      return res.sendStatus(404);
    }
    const followNow = await Follow.findOne({
      followerId: userId,
      followingId: id,
    });
    if (followNow) {
      return res.sendStatus(409);
    }
    const follow = await Follow.create({ followerId: userId, followingId: id });
    return res.status(201).json(follow);
  } catch (e) {
    next(e);
  }
}
export async function unfollowUser(req, res, next) {
  try {
    const { id } = req.params;
    const { id: userId } = req.user;
    const follow = await Follow.findOneAndDelete({
      followerId: userId,
      followingId: id,
    });
    if (!follow) {
      return res.sendStatus(404);
    }
    return res.sendStatus(204);
  } catch (e) {
    next(e);
  }
}
export async function getFollowers(req, res, next){
    try {
        const {id} = req.params
        const findFollow = await Follow.find({followingId:id}).populate("followerId", "username")
        return res.status(200).json(findFollow)
    } catch (e) {
        next(e)
    }
}
export async function getFollowing(req, res, next){
    try {
        const {id} = req.params
        const findFollowing = await Follow.find({followerId:id}).populate("followingId", "username")
        return res.status(200).json(findFollowing)
    } catch (e) {
        next(e)
    }
}