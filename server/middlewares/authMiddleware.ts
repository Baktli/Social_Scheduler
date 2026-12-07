import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { User } from "../models/User.js";
import { UserDocument } from "../models/User.js";


export interface AuthRequest extends Request {
    user?: UserDocument | null;
}  

    export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
            try { 
                token = req.headers.authorization.split(" ")[1];
                const decoded = jwt.verify(token, process.env.JWT_SECRET!)  
                if (typeof decoded === "string" || typeof decoded.id !== "string") {
                    throw new Error("Invalid token");
                }
                req.user = await User.findById(decoded.id).select("-password")
                next()

            } catch (error: unknown) {
               res.status(401).json({ message: error instanceof Error? error.message : "Not authorized, token failed" });
            }
        } else {
            res.status(401).json({ message: "Not authorized, no token" })
        }
    }