
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AcceptRequestService } from '../accept_request.service'
import { addFriends } from '../accept_request.repository'
import { ObjectId } from 'mongodb'
import { findRequestById } from '../../../shared/repositories/findRequest/findRequest.repository'

vi.mock("../../../shared/repositories/findRequest/findRequest.repository")
vi.mock("../accept_request.repository")

describe("Service PUT /accept-request", () => {
    let service: AcceptRequestService

    const requestId = new ObjectId()
    const userId = new ObjectId()
    const senderId = new ObjectId()
    const receiverId = new ObjectId()

    const mockRequest = (sender: ObjectId, receiver: ObjectId) => ({
        _id: requestId,
        createdAt: "",
        receiver: receiver.toString(),
        sender: sender.toString(),
        status: "",
        userName: ""
    })

    beforeEach(() => {
        service = new AcceptRequestService()
        vi.clearAllMocks()
        vi.mocked(addFriends).mockResolvedValue(undefined)
    })

    it("should accept the request accepted", async () => {
        vi.mocked(findRequestById).mockResolvedValue(
            mockRequest(senderId, userId)
        )

        await service.acceptRequest(requestId.toString(), userId.toString())

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).toHaveBeenCalledWith(userId, senderId, requestId.toString())
        expect(addFriends).toHaveBeenCalledTimes(1)
    })

    it("should throw an error 404 due to did not find request", async () => {
        vi.mocked(findRequestById).mockResolvedValue(null)

        await expect(
            service.acceptRequest(requestId.toString(), userId.toString())
        ).rejects.toThrow("no request")

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).not.toHaveBeenCalled()
    })

    it("should throw an error 403 due to receiver is not the authenticated user", async () => {
        vi.mocked(findRequestById).mockResolvedValue(
            mockRequest(senderId, receiverId)
        )

        await expect(
            service.acceptRequest(requestId.toString(), userId.toString())
        ).rejects.toThrow("can not accept this request")

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).not.toHaveBeenCalled()
    })

    it("should throw an error 403 due to authenticated user is the sender", async () => {
        vi.mocked(findRequestById).mockResolvedValue(
            mockRequest(userId, receiverId)
        )

        await expect(
            service.acceptRequest(requestId.toString(), userId.toString())
        ).rejects.toThrow("can not accept this request")

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).not.toHaveBeenCalled()
    })

    it("should throw an error due to findRequestById fails", async () => {
        const error = new Error("database error")

        vi.mocked(findRequestById).mockRejectedValue(error)

        await expect(
            service.acceptRequest(requestId.toString(), userId.toString())
        ).rejects.toBe(error)

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).not.toHaveBeenCalled()
    })

    it("should throw an error due to addFriends fails", async () => {
        const error = new Error("failed to add friends")

        vi.mocked(findRequestById).mockResolvedValue(
            mockRequest(senderId, userId)
        )

        vi.mocked(addFriends).mockRejectedValue(error)

        await expect(
            service.acceptRequest(requestId.toString(), userId.toString())
        ).rejects.toBe(error)

        expect(findRequestById).toHaveBeenCalledWith(requestId.toString())
        expect(addFriends).toHaveBeenCalledWith(userId, senderId, requestId.toString())
    })
})