import express from 'express';
import cors from 'cors'
import cookieParser from 'cookie-parser';

const app = express();

// Middleware ko use karne ke liye use() method ka use kiya jata hai
app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials: true
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static('public'))
app.use(cookieParser())

// routes import
import userRouter from './router/user.routes.js'

// routes declaration
app.use("/api/v1/users", userRouter)


export {app}