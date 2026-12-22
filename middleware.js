import mongoose from "mongoose";

export function validateId(req, res, next) {
  const { id } = req.params;
  if (!mongoose.isObjectIdOrHexString(id)) {
    return res.sendStatus(400);
  }
  next();
}
export function validateRegister(req, res, next) {
  const { username, email, password } = req.body;
  if (
    !username ||
    typeof username !== "string" ||
    username.length > 30 ||
    username.length < 3
  ) {
    return res.sendStatus(400);
  }
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.sendStatus(400);
  }
  if (!password || typeof password !== "string" || password.length < 8) {
    return res.sendStatus(400);
  }
  next();
}
export function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (!email || typeof email !== "string" || !email.includes("@")) {
    return res.sendStatus(400);
  }
  if (!password || typeof password !== "string") {
    return res.sendStatus(400);
  }
  next();
}
export function validatePost(req, res, next) {
  const { title, content } = req.body ?? {};
  if (
    typeof title !== "string" ||
    title.trim().length < 3 ||
    title.trim().length > 100
  ) {
    return res.sendStatus(400);
  }
  if (
    typeof content !== "string" ||
    content.trim().length < 1 ||
    content.trim().length > 5000
  ) {
    return res.sendStatus(400);
  }
  next();
}
export function validateComment(req, res, next) {
  const { content } = req.body ?? {};
  if (
    typeof content !== "string" ||
    content.trim().length < 1 ||
    content.trim().length > 1000
  ) {
    return res.sendStatus(400);
  }
  next();
}
export function validateUpdateUser(req, res, next) {
  const { username, bio } = req.body ?? {};
  if (username === undefined && bio === undefined) {
    return res.sendStatus(400);
  }
  if (username !== undefined) {
    if (
      typeof username !== "string" ||
      username.trim().length < 3 ||
      username.trim().length > 30
    ) {
      return res.sendStatus(400);
    }
  }
  if (bio !== undefined) {
    if (typeof bio !== "string" || bio.length > 250) {
      return res.sendStatus(400);
    }
  }
  next();
}
export function validateUpdatePost(req, res, next) {
  const { title, content } = req.body ?? {};
  if (title === undefined && content === undefined) {
    return res.sendStatus(400);
  }
  if (title !== undefined) {
    if (
      typeof title !== "string" ||
      title.trim().length < 3 ||
      title.trim().length > 100
    ) {
      return res.sendStatus(400);
    }
  }
  if (content !== undefined) {
    if (
      typeof content !== "string" ||
      content.trim().length < 1 ||
      content.trim().length > 5000
    ) {
      return res.sendStatus(400);
    }
  }
  next();
}
export function validatePagination(req, res, next){
    const {page = 1, limit = 10} = req.query
    const pageNumber = Number(page)
    const limitNumber = Number(limit)
    if(!Number.isInteger(pageNumber) || pageNumber < 1){
        return res.sendStatus(400);
    }
    if(!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > 100){
        return res.sendStatus(400);
    }
    next()
}
export function validateSearch(req, res, next){
    const {search} = req.query
    if(search !== undefined){
        if(typeof search !== "string" || search.trim().length < 1 || search.trim().length > 100){
            return res.sendStatus(400)
        }
    }
    next()
}