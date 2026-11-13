import { describe, expect, it, vi, beforeEach } from 'vitest'
import { ObjectId } from 'mongodb'
import { myDb } from '../../../helpers/pool'
import { addFriends } from '../accept_request.repository'

const { updateOne, deleteOne, collection } = vi.hoisted(() => ({
    updateOne: vi.fn(),
    deleteOne: vi.fn(),
    collection: vi.fn()
}))

vi.mock('../../../helpers/pool', () => ({
    myDb: {
        collection
    }
}))

describe("Repository PUT /accept-request", () => {
    const receiverId = new ObjectId()
    const senderId = new ObjectId()
    const requestId = new ObjectId()

    beforeEach(() => {
        vi.clearAllMocks()

        collection.mockImplementation((name: string) => {
            if (name === "users") {
                return { updateOne }
            }

            if (name === "friend_requests") {
                return { deleteOne }
            }
        })

        updateOne.mockResolvedValue({ acknowledged: true })
        deleteOne.mockResolvedValue({ acknowledged: true })
    })

    it("should add sender to receiver friends", async () => {
        await addFriends(receiverId, senderId, requestId.toString())

        expect(updateOne).toHaveBeenNthCalledWith(
            1,
            { _id: receiverId },
            { $addToSet: { friends: senderId } }
        )
    })

    it("should add receiver to sender friends", async () => {
        await addFriends(receiverId, senderId, requestId.toString())

        expect(updateOne).toHaveBeenNthCalledWith(
            2,
            { _id: senderId },
            { $addToSet: { friends: receiverId } }
        )
    })

    it("should delete the accepted request", async () => {
        await addFriends(receiverId, senderId, requestId.toString())

        expect(deleteOne).toHaveBeenCalledWith({
            _id: requestId
        })
    })

    it("should execute both updates and delete the request", async () => {
        await addFriends(receiverId, senderId, requestId.toString())

        expect(collection).toHaveBeenCalledWith("users")
        expect(collection).toHaveBeenCalledWith("friend_requests")

        expect(updateOne).toHaveBeenCalledTimes(2)
        expect(deleteOne).toHaveBeenCalledTimes(1)
    })
})