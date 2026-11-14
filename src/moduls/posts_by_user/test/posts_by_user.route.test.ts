import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route GET /post-user/:userId", () => {
    it("should return 200", () => {})
    it("should return 400 due to userId is required", async () => {})
    it("should return 400 due to userId is not valid", async () => {})
    it("should return 404 due to did not find user", () => {})

    tokenTest("/post-user/1", "post")
})