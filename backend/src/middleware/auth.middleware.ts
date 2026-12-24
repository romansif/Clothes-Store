import { type Response, type NextFunction, type RequestHandler } from "express";
import { type AuthenticatedRequest } from "#config/request.types";
import { getAuthUser } from "#middleware/security";

export const authMiddleware: RequestHandler = (req, res, next) => {
    if (!getAuthUser(req)) {
        return res.status(401).json({ message: "Your session has expired; please log in again." });
    }
    return next();
};

export const roleMiddleware = (requiredRole: string) => {
    return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
        if (!req.user || req.user.role !== requiredRole) {
            return res.status(403).json({ message: "Access is forbidden for this role." });
        }
        return next();
    };
};