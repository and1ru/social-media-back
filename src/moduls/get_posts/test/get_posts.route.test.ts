import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route GET /get-posts", () => {
    it("should return 200", () => {})
    it("should return 400 due to coutPost is required", () => {})
    it("should return 400 due to coutPost is undefined", () => {})
    it("should return 400 due to coutPost must be a number", () => {})
    it("should return 400 due to coutPost must be grather than 0", () => {})

    tokenTest("/get-posts", "get")
})