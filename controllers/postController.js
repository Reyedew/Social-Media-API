import {Post} from "../Post.js"
import { escapeRegex } from "../utils.js"
import mongoose from "mongoose"
import { Comment } from "../Comment.js"


export async function createPost(req, res, next){
    try{
        const {id} = req.user
        const {title, content} = req.body
        const post = await Post.create({
            userId: id,
            title,
            content
        })
        return res.status(201).json(post)
    }catch(e){
        next(e)
    }
}
export async function getAllPosts(req, res, next){
    try {
        const {page = 1, limit = 10, search} = req.query
        const skip = (Number(page) - 1) * Number(limit)
        const filter = {}
        if(search){
            filter.title = {$regex: escapeRegex(search), $options: "i"}
        }
        const posts = await Post.find(filter).populate("userId", "username").sort({createdAt: -1}).skip(skip).limit(Number(limit))
        const total = await Post.countDocuments(filter)
        return res.status(200).json({posts, total, page, limit})
    } catch (e) {
        next(e)
    }
}
export async function getPost(req, res, next){
    try{
    const {id} = req.params
    const post = await Post.findById(id).populate("userId","username")
    if(!post){
        return res.sendStatus(404)
    }
    return res.status(200).json(post)
}catch(e){
    next(e)
}
}
export async function updatePost(req, res, next){
    try{
    const {id} = req.params
    const {title, content} = req.body
    const post = await Post.findById(id)
    if(!post){
        return res.sendStatus(404)
    }
    if(post.userId.toString() !== req.user.id){
        return res.sendStatus(403)
    }
    const updatePost = await Post.findByIdAndUpdate(id, {title, content}, {new: true, runValidators:true})
    return res.status(200).json(updatePost)
}catch(e){
    next(e)
}
}
export async function deletePost(req, res, next){
    try {
        const {id} = req.params
        const findPost = await Post.findById(id)
        if(!findPost){
            return res.sendStatus(404)
        }
        if(findPost.userId.toString() !== req.user.id){
            return res.sendStatus(403)
        }
        const session = await mongoose.startSession()
        try {
            session.startTransaction()
            await Post.findByIdAndDelete(id, {session})
            await Comment.deleteMany({postId:id},{session})
            await session.commitTransaction()
        } catch (e) {
            await session.abortTransaction()
            throw e
        }finally{
            await session.endSession()
        }
        return res.sendStatus(204)
    } catch (e) {
        next(e)
    }
}
export async function likePost(req, res, next){
    try{
    const {id} = req.params
    const {id: userId} = req.user 
    const post = await Post.findByIdAndUpdate(id, { $addToSet: {likes: userId}}, {new:true})
    if(!post){
        return res.sendStatus(404)
    }
    return res.status(200).json(post)
}catch(e){
    next(e)
}
}
export async function unlikePost(req, res, next){
    try {
        const {id} = req.params
        const {id: userId} = req.user
        const post = await Post.findByIdAndUpdate(id,{$pull: {likes: userId}}, {new:true})
        if(!post){
            return res.sendStatus(404)
        }
        return res.status(200).json(post)
    } catch (e) {
        next(e)
    }
}
export async function getTopPosts(req, res, next){
    try{
        const topPosts = await Post.aggregate([{
            $addFields:{
                likesCount: {$size: "$likes"}
            }
        },{$sort:{likesCount:-1}}, {$limit: 10}
    ])
    return res.status(200).json(topPosts)
        
    }catch(e){
        next(e)
    }
}