
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ObjectId } from "mongodb";

import { SendRequestService } from "../send_request.service";
import { findUserById } from "../../../shared/repositories/findUser/findUser.repository";
import { findRequest } from "../../../shared/repositories/findRequest/findRequest.repository";
import { sendRequest } from "../send_request.repository";

vi.mock("../../../shared/repositories/findUser/findUser.repository", () => ({
    findUserById: vi.fn()
}));

vi.mock("../../../shared/repositories/findRequest/findRequest.repository", () => ({
    findRequest: vi.fn()
}));

vi.mock("../send_request.repository", () => ({
    sendRequest: vi.fn()
}));

const receiver = new ObjectId().toString();
const sender = new ObjectId().toString();
const userName = "test-user";

// const createUser = (friends: ObjectId[] = []) =>
//     ({ friends }) as NonNullable<Awaited<ReturnType<typeof findUserById>>>;

// describe("Service sendRequest POST /send-request", () => {
//     let service: SendRequestService;

//     beforeEach(() => {
//         vi.clearAllMocks();

//         service = new SendRequestService();

//         vi.mocked(findUserById).mockResolvedValue(createUser([]));
//         vi.mocked(findRequest).mockResolvedValue(null);
//         vi.mocked(sendRequest).mockResolvedValue(undefined);
//     });

//     it("should send a friend request successfully", async () => {
//         await service.sendRequest(receiver, sender, userName);

//         expect(findUserById).toHaveBeenNthCalledWith(1, sender);
//         expect(findUserById).toHaveBeenNthCalledWith(2, receiver);

//         expect(findRequest).toHaveBeenNthCalledWith(1, sender, receiver);
//         expect(findRequest).toHaveBeenNthCalledWith(2, receiver, sender);

//         expect(sendRequest).toHaveBeenCalledWith(
//             expect.objectContaining({
//                 userName,
//                 sender,
//                 receiver,
//                 status: "pending",
//                 createdAt: expect.any(Date)
//             })
//         );
//     });

//     it("should throw an error 400 when sender and receiver are the same user", async () => {
//         await expect(
//             service.sendRequest(sender, sender, userName)
//         ).rejects.toThrow("you cannot send a friend request to yourself");

//         expect(findUserById).not.toHaveBeenCalled();
//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error 404 when sender does not exist", async () => {
//         vi.mocked(findUserById).mockResolvedValueOnce(null);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("user not found");

//         expect(findUserById).toHaveBeenCalledTimes(1);
//         expect(findUserById).toHaveBeenCalledWith(sender);

//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error 404 when receiver does not exist", async () => {
//         vi.mocked(findUserById)
//             .mockResolvedValueOnce(createUser([]))
//             .mockResolvedValueOnce(null);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("receiver not found");

//         expect(findUserById).toHaveBeenNthCalledWith(1, sender);
//         expect(findUserById).toHaveBeenNthCalledWith(2, receiver);

//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error when sender and receiver are already friends", async () => {
//         vi.mocked(findUserById)
//             .mockResolvedValueOnce(createUser([new ObjectId(receiver)]))
//             .mockResolvedValueOnce(createUser([]));

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("both are friends");

//         expect(findUserById).toHaveBeenCalledTimes(2);
//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error when receiver already has sender as a friend", async () => {
//         vi.mocked(findUserById)
//             .mockResolvedValueOnce(createUser([]))
//             .mockResolvedValueOnce(createUser([new ObjectId(sender)]));

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("both are friends");

//         expect(findUserById).toHaveBeenCalledTimes(2);
//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error when a request already exists in the same direction", async () => {
//         vi.mocked(findRequest).mockResolvedValueOnce(
//             {} as NonNullable<Awaited<ReturnType<typeof findRequest>>>
//         );

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("request already had been sent");

//         expect(findRequest).toHaveBeenCalledTimes(1);
//         expect(findRequest).toHaveBeenCalledWith(sender, receiver);

//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should throw an error when an inverse request already exists", async () => {
//         vi.mocked(findRequest)
//             .mockResolvedValueOnce(null)
//             .mockResolvedValueOnce(
//                 {} as NonNullable<Awaited<ReturnType<typeof findRequest>>>
//             );

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toThrow("this user already sent you a friend request");

//         expect(findRequest).toHaveBeenNthCalledWith(1, sender, receiver);
//         expect(findRequest).toHaveBeenNthCalledWith(2, receiver, sender);

//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should propagate an error when findUserById fails", async () => {
//         const error = new Error("database error");

//         vi.mocked(findUserById).mockRejectedValueOnce(error);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toBe(error);

//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should propagate an error when finding the receiver fails", async () => {
//         const error = new Error("database error");

//         vi.mocked(findUserById)
//             .mockResolvedValueOnce(createUser([]))
//             .mockRejectedValueOnce(error);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toBe(error);

//         expect(findRequest).not.toHaveBeenCalled();
//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should propagate an error when checking the existing request fails", async () => {
//         const error = new Error("database error");

//         vi.mocked(findRequest).mockRejectedValueOnce(error);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toBe(error);

//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should propagate an error when checking the inverse request fails", async () => {
//         const error = new Error("database error");

//         vi.mocked(findRequest)
//             .mockResolvedValueOnce(null)
//             .mockRejectedValueOnce(error);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toBe(error);

//         expect(sendRequest).not.toHaveBeenCalled();
//     });

//     it("should propagate an error when sendRequest fails", async () => {
//         const error = new Error("database error");

//         vi.mocked(sendRequest).mockRejectedValueOnce(error);

//         await expect(
//             service.sendRequest(receiver, sender, userName)
//         ).rejects.toBe(error);

//         expect(sendRequest).toHaveBeenCalledTimes(1);
//     });
// });