import type { NextFunction, Request, Response } from "express";
import { commentPostSchema } from "./comment_post.schema";
import type { CommentPostService } from "./comment_post.service";
import { ObjectId } from "mongodb";
import { CustomError } from "../../helpers/customError";

export class CommentPostController {
    constructor(private service: CommentPostService) {}

    commetPost = async (req: Request, res: Response, next: NextFunction) => {
        const data = commentPostSchema.safeParse(req.body)
        const { id, name } = req.user

        if (!data.success) {
            return next(data.error)
        }

        try {
            const { comment, postId } = data.data

            if (!ObjectId.isValid(postId)) {
                return next(new CustomError("post id is not valid", 400))
            }
            
            await this.service.commetPost(id, comment, postId, name)
            return res.status(201).json({ message: "post commented", success: true })
        } catch (error) {
            return next(error)
        }
    }
}