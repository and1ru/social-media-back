import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route GET /comments/:postId", () => {
    it("should return 200", () => {})
    it("should return 400 due to postId is required", () => {})
    it("should return 400 due to postId is undefined", () => {})
    it("should return 400 due to postId is not valid", () => {})
    it("should return 404 due to did not find postId", () => {})

    tokenTest("/comments/1", "get")
})