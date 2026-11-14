import { ObjectId } from "mongodb"
import { myDb } from "../../helpers/pool"

export const deletePostRepository = async (postId: string) => {
    const post = await myDb.collection("posts").deleteOne({ _id: new ObjectId(postId) })
    if(post.deletedCount !== 1){
        return false
    }
    await myDb.collection("comments").deleteMany({postId})
    await myDb.collection("likes").deleteMany({postId})

    return true
}