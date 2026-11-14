import type { NextFunction, Response, Request } from "express";
import { getPostCommentsSchema } from "./get_post_comment.schema";
import type { GetPostCommentsService } from "./get_post_comment.service";
import { ObjectId } from "mongodb";
import { CustomError } from "../../helpers/customError";

export class GetPostCommentsController {
    constructor(private service: GetPostCommentsService) { }

    getPostComments = async (req: Request, res: Response, next: NextFunction) => {
        const data = getPostCommentsSchema.safeParse(req.params)
        if (!data.success) {
            return next(data.error)
        }

        try {
            const { postId } = data.data

            if (!ObjectId.isValid(postId)) {
                throw new CustomError("post id is not valid", 400)
            }
            
            const result = await this.service.getPostComments(postId)
            const { commentCount, comments } = result
            return res.status(200).json({ message: "se obtubieron los comentarios", commentCount, comments, success: true })
        } catch (error) {
            return next(error)
        }
    }
}