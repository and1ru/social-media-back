import { ObjectId } from "mongodb";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { findRequest } from "../../shared/repositories/findRequest/findRequest.repository.ts";
import { findUserById } from "../../shared/repositories/findUser/findUser.repository.ts";
import { findUsers } from "./find_users.repository.ts";
import { FindUsersService } from "./find_users.service.ts";

vi.mock("../../shared/repositories/findRequest/findRequest.repository.ts", () => ({
    findRequest: vi.fn(),
}));

vi.mock("../../shared/repositories/findUser/findUser.repository.ts", () => ({
    findUserById: vi.fn(),
}));

vi.mock("./find_users.repository.ts", () => ({
    findUsers: vi.fn(),
}));

const USER_ID = new ObjectId("507f1f77bcf86cd799439011");
const SEARCHED_USER_ID = new ObjectId("507f1f77bcf86cd799439012");

const ME = {
    _id: USER_ID,
    friends: [],
};

const ME_WITH_FRIEND = {
    _id: USER_ID,
    friends: [SEARCHED_USER_ID],
};

const SEARCHED_USER = {
    _id: SEARCHED_USER_ID,
    name: "Carlos",
};

describe("Service findUsers GET /find-users/:name", () => {
    let service: FindUsersService;

    beforeEach(() => {
        vi.clearAllMocks();

        vi.mocked(findUserById).mockResolvedValue(ME as never);
        vi.mocked(findUsers).mockResolvedValue([SEARCHED_USER] as never);
        vi.mocked(findRequest).mockResolvedValue(null as never);

        service = new FindUsersService();
    });

    it("should throw an error when the requesting user does not exist", async () => {
        vi.mocked(findUserById).mockResolvedValue(null as never);

        await expect(
            service.findUsers("Carlos", USER_ID.toString()),
        ).rejects.toMatchObject({
            message: "user not found",
        });

        expect(findUsers).not.toHaveBeenCalled();
    });

    it("should return users with none relation when there are no existing relationships", async () => {
        const result = await service.findUsers(
            "Carlos",
            USER_ID.toString(),
        );

        expect(result).toEqual([
            {
                id: SEARCHED_USER_ID.toString(),
                name: "Carlos",
                relation: "none",
            },
        ]);

        expect(findRequest).toHaveBeenCalledTimes(2);

        expect(findRequest).toHaveBeenNthCalledWith(
            1,
            USER_ID.toString(),
            SEARCHED_USER_ID.toString(),
        );

        expect(findRequest).toHaveBeenNthCalledWith(
            2,
            SEARCHED_USER_ID.toString(),
            USER_ID.toString(),
        );
    });

    it("should return friend relation when the users are already friends", async () => {
        vi.mocked(findUserById).mockResolvedValue(ME_WITH_FRIEND as never);

        const result = await service.findUsers(
            "Carlos",
            USER_ID.toString(),
        );

        expect(result).toEqual([
            {
                id: SEARCHED_USER_ID.toString(),
                name: "Carlos",
                relation: "friend",
            },
        ]);

        expect(findRequest).not.toHaveBeenCalled();
    });

    it("should return pendding_sent when the requesting user sent the request", async () => {
        vi.mocked(findRequest).mockResolvedValue({} as never);

        const result = await service.findUsers(
            "Carlos",
            USER_ID.toString(),
        );

        expect(result).toEqual([
            {
                id: SEARCHED_USER_ID.toString(),
                name: "Carlos",
                relation: "pendding_sent",
            },
        ]);

        expect(findRequest).toHaveBeenCalledTimes(1);

        expect(findRequest).toHaveBeenCalledWith(
            USER_ID.toString(),
            SEARCHED_USER_ID.toString(),
        );
    });

    it("should return pendding_received when the searched user sent the request", async () => {
        vi.mocked(findRequest)
            .mockResolvedValueOnce(null as never)
            .mockResolvedValueOnce({} as never);

        const result = await service.findUsers(
            "Carlos",
            USER_ID.toString(),
        );

        expect(result).toEqual([
            {
                id: SEARCHED_USER_ID.toString(),
                name: "Carlos",
                relation: "pendding_received",
            },
        ]);

        expect(findRequest).toHaveBeenCalledTimes(2);
    });

    it("should return an empty array when no users are found", async () => {
        vi.mocked(findUsers).mockResolvedValue([] as never);

        const result = await service.findUsers(
            "Carlos",
            USER_ID.toString(),
        );

        expect(result).toEqual([]);

        expect(findRequest).not.toHaveBeenCalled();
    });

    it("should propagate errors from findUserById", async () => {
        const error = new Error("database error");

        vi.mocked(findUserById).mockRejectedValue(error);

        await expect(
            service.findUsers("Carlos", USER_ID.toString()),
        ).rejects.toBe(error);

        expect(findUsers).not.toHaveBeenCalled();
    });

    it("should propagate errors from findUsers", async () => {
        const error = new Error("database error");

        vi.mocked(findUsers).mockRejectedValue(error);

        await expect(
            service.findUsers("Carlos", USER_ID.toString()),
        ).rejects.toBe(error);

        expect(findRequest).not.toHaveBeenCalled();
    });

    it("should propagate errors from findRequest", async () => {
        const error = new Error("database error");

        vi.mocked(findRequest).mockRejectedValue(error);

        await expect(
            service.findUsers("Carlos", USER_ID.toString()),
        ).rejects.toBe(error);
    });
});