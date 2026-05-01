import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";

export const auth = (req: any, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized: No token provided" });
        }
        req.user = jwt.verify(token, process.env.JWT_SECRET!);
        next();
    } catch {
        return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
};