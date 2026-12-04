import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route POST /like/:postId", () => {
    it("should return 200", () => {})
    it("should return 400 due to postId is undefined", async () => {})
    it("should return 400 due to postId is not a string", async () => {})
    it("should return 400 due to postId is not valid", async () => {})
    it("should return 404 due to did not find post", () => {})

    tokenTest("/like/1", "post")
})