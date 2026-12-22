import {Comment} from "../Comment.js"
import { Post } from "../Post.js"

export async function createComment(req, res, next){
    try {
         const {id} = req.params
    const {id: userId} = req.user
    const {content} = req.body
    const post = await Post.findById(id)
    if(!post){
        return res.sendStatus(404)
    }
    const comment = await Comment.create({
        userId,
        postId: id,
        content

    })
    return res.status(201).json(comment)
    } catch (e) {
        next(e)
    }
   
}
export async function getComment(req, res, next){
    try{
    const {id} = req.params
    const comments = await Comment.find({postId:id}).populate("userId","username").sort({createdAt: -1})
     return res.status(200).json(comments)
    }catch(e){
        next(e)
    }
}
export async function updateComment(req, res, next){
    try {
        const {id} = req.params
        const {content} = req.body
        const comment = await Comment.findById(id)
        if(!comment){
            return res.sendStatus(404)
        }
        if(comment.userId.toString() !== req.user.id){
            return res.sendStatus(403)
        }
        const updatedComment = await Comment.findByIdAndUpdate(id, {content},{new:true, runValidators:true})
        return res.status(200).json(updatedComment)

    } catch (e) {
        next(e)
    }
}
export async function deleteComment(req, res, next){
    try{
    const {id} = req.params
    const findComment = await Comment.findById(id)
    if(!findComment){
        return res.sendStatus(404)
    }
    if(findComment.userId.toString() !== req.user.id){
        return res.sendStatus(403)
    }
    await Comment.findByIdAndDelete(id)
    return res.sendStatus(204)
}catch(e){
    next(e)
}

}