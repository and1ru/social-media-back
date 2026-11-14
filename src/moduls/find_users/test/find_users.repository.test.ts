import { ObjectId } from "mongodb";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { myDb } from "../../../helpers/pool";
import { findUsers } from "../find_users.repository";

vi.mock("../../helpers/pool.ts", () => ({
    myDb: {
        collection: vi.fn(),
    },
}));

const USER_ID = "507f1f77bcf86cd799439011";

const USERS = [
    {
        _id: new ObjectId("507f1f77bcf86cd799439012"),
        name: "Carlos",
    },
];

const findMock = vi.fn();
const toArrayMock = vi.fn();

describe("Repository findUsers GET /find-users/:name", () => {
    beforeEach(() => {
        vi.clearAllMocks();

        findMock.mockReturnValue({
            toArray: toArrayMock,
        });

        vi.mocked(myDb.collection).mockReturnValue({
            find: findMock,
        } as never);
    });

    // it("should find users successfully", async () => {
    //     toArrayMock.mockResolvedValue(USERS);

    //     const result = await findUsers("Carlos", USER_ID);

    //     expect(result).toEqual(USERS);

    //     expect(myDb.collection).toHaveBeenCalledWith("users");

    //     expect(findMock).toHaveBeenCalledWith(
    //         {
    //             name: {
    //                 $regex: "Carlos",
    //                 $options: "i",
    //             },
    //             _id: {
    //                 $ne: expect.any(ObjectId),
    //             },
    //         },
    //         {
    //             projection: {
    //                 _id: 1,
    //                 name: 1,
    //             },
    //         },
    //     );

    //     const filter = findMock.mock.calls[0][0] as {
    //         _id: { $ne: ObjectId };
    //     };

    //     expect(filter._id.$ne.toString()).toBe(USER_ID);

    //     expect(toArrayMock).toHaveBeenCalledTimes(1);
    // });

    it("should propagate database errors", async () => {
        const error = new Error("database error");

        toArrayMock.mockRejectedValue(error);

        await expect(
            findUsers("Carlos", USER_ID),
        ).rejects.toBe(error);
    });
});