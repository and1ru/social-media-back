import { describe, expect, vi, it } from "vitest";

describe("Route GET /get-messages/:friendId", () => {
    it("should return 200", () => {})

    it("should return 400 due to friendId is required", () => {})
    it("should return 400 due to friendId is undefined", () => {})
    it("should return 400 due to friendId is not valid", () => {})

    it("should return 404 due to did not find user", () => {})
    it("should return 400 due to we are not friends", () => {})
})