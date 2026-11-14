import z from 'zod'

export const findUsersSchema = z.object({
    name: z.string().trim().min(1)
})

export type findFriendsType = z.infer<typeof findUsersSchema>