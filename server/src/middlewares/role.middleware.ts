import { Response, NextFunction } from "express";

export const role = (r: string) => (req: any, res: Response, next: NextFunction) => {
    if (req.user?.role !== r) {
        return res.status(403).json({ message: "Forbidden: Insufficient permissions" });
    }
    next();
};