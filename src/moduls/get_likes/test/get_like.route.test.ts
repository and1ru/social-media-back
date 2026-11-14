import { describe, expect, vi, it } from "vitest";

describe("Route GET /like/:postId", () => {
    it("should return 200 and post is not liked", () => {})
    it("should return 200 and post is liked", () => {})
    it("should return 400 due to postId is required", () => {})
    it("should return 400 due to postId is undefined", () => {})
    it("should return 400 due to postId is not valid", () => {})
    it("should return 404 due to did not find user", () => {})
})