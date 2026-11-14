import type { NextFunction, Request, Response } from "express";
import type { PostsByUserService } from "./posts_by_user.service";
import { ObjectId } from "mongodb";
import { CustomError } from "../../helpers/customError";

export class PostsByUserController {
    constructor(private service: PostsByUserService) { }
    postByUser = async (req: Request, res: Response, next: NextFunction) => {
        const { userId } = req.params
        if (!userId || typeof userId !== "string" || !ObjectId.isValid(userId)) {
            return next(new CustomError("error with userId", 400))
        }

        try {
            const result = await this.service.postByUser(userId)
            return res.status(200).json({ message: "got post by userId", success:true, result })
        } catch (error) {
            return next(error)
        }
    }
}