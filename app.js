
import cors from "cors"
import helmet from "helmet"
import cookieParser from "cookie-parser"
import express from "express"

import {errorHandler} from "./errorHandler.js"
import authRouter from "./routes/authRouter.js"
import commentRouter from "./routes/commentRouter.js"
import followRouter from "./routes/followRouter.js"
import postRouter from "./routes/postRouter.js"
import userRouter from "./routes/userRouter.js"
import {apiLimiter } from "./rateLimit.js"


const app = express()

app.use(cors())
app.use("/api", apiLimiter)
app.use(express.json())
app.use(cookieParser())
app.use(helmet())

app.use("/api/auth", authRouter)
app.use("/api/comments", commentRouter)
app.use("/api/follows", followRouter)
app.use("/api/posts", postRouter)
app.use("/api/users", userRouter)
app.use(errorHandler)


export default app;