import { User } from "../User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { Session } from "../Session.js";
export async function register(req, res, next) {
  try {
    const { username, email, password } = req.body;
    const existUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existUser) {
      return res.sendStatus(409);
    }
    const passHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: passHash });
    return res.status(201).json({
      user: {
        username: user.username,
        email: user.email,
      },
    });
  } catch (e) {
    next(e);
  }
}
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.sendStatus(401);
    }
    const check = await bcrypt.compare(password, user.password);
    if (!check) {
      return res.sendStatus(401);
    }
    const accessToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" },
    );
    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_TOKEN_SECRET,
      { expiresIn: "14d",  jwtid: crypto.randomUUID()  },
    );
    const tokenHash = crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");
    await Session.create({
      userId: user._id,
      tokenHash: tokenHash,
      expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000),
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 14 * 24 * 3600 * 1000,
    });
    return res.status(200).json({ accessToken });
  } catch (e) {
    next(e);
  }
}
export async function refresh(req, res, next) {
  try{
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) {
    return res.sendStatus(401);
  }
  try{
   jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
  }catch(e){
    return res.sendStatus(401)
  }
  const tokenHash = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");
  const session = await Session.findOne({ tokenHash: tokenHash });
  if (!session || session.expiresAt <= new Date()) {
    return res.sendStatus(401);
  }
  const user = await User.findById(session.userId);
  if (!user) {
    return res.sendStatus(401);
  }
  const accessToken = jwt.sign(
    { id: user._id, role: user.role },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: "15m" },
  );
  const newRefreshToken = jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: "14d", jwtid: crypto.randomUUID() },
  );
  const newTokenHash = crypto
    .createHash("sha256")
    .update(newRefreshToken)
    .digest("hex");
  const updatedSession = await Session.findOneAndUpdate(
    {
      tokenHash: tokenHash,
      expiresAt: {$gt: new Date()}
    },
    {
      tokenHash: newTokenHash,
      expiresAt: new Date(Date.now() + 14 * 24 * 3600 * 1000),
    },
    {
      new: true,
    },
  );
  if(!updatedSession){
    return res.sendStatus(401)
  }
  res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 14 * 24 * 3600 * 1000,
    });
    return res.status(200).json({accessToken})
  }catch(e){
    next(e)
  }
}
export async function logout(req, res, next){
  try{
    const refreshToken = req.cookies.refreshToken
    if(refreshToken){
      const tokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex")
      await Session.findOneAndDelete({tokenHash: tokenHash})
    }
    res.clearCookie("refreshToken",{
      httpOnly:true,
      secure: true,
      sameSite: "strict"
    })
    return res.sendStatus(204)
  }catch(e){
    next(e)
  }
}
