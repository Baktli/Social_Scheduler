import "dotenv/config";
import express, { NextFunction, Request, Response } from 'express';
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import socialAuthRouter from "./routes/socialAuthRoutes.js";
import accountRouter from "./routes/accountRoutes.js";
import postRouter from "./routes/postRoutes.js";
import activityRouter from "./routes/activityRoutes.js";
import { initScheduler } from "./services/schedulerService.js";

const app = express();

// Database connection
await connectDB()

// Middleware
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 3000;

app.get('/', (_req: Request, res: Response) => {
    res.send('Server is Live!');
});

app.use("/api/auth", authRouter)
app.use("/api/oauth", socialAuthRouter)
app.use("/api/accounts", accountRouter)
app.use("/api/posts", postRouter)
app.use("/api/activity", activityRouter)

// Iniatialize Scheduler
initScheduler()

// Global Error Handler
app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    void next;
    console.error(err);
    const error = err as { response?: { data?: { message?: unknown } }; message?: unknown };
    const responseMessage = error.response?.data?.message;
    const message = typeof responseMessage === 'string'
        ? responseMessage
        : typeof error.message === 'string'
            ? error.message
            : 'Internal Server Error';
    res.status(500).send(message)
})

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});