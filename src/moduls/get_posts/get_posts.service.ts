import { getPosts } from "./get_posts.repository.ts"

export class GetPostsService {
    getPost = async (countPost:number) => {
        return await getPosts(countPost)
    }
}