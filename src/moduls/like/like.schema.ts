import z from 'zod'

export const likeSchema = z.object({
    postId: z.string().min(1, "postId is required")
})