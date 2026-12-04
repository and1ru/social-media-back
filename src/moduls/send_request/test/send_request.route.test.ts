import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route POST /send-request", () => {
    it("should return 200", () => {})
    it("should return 400 due to receiver is required", async () => {})
    it("should return 400 due to receiver is not valid", async () => {})
    it("should return 400 due to can not send request to yourself", () => {})
    it("should return 404 due to did not find receiver", () => {})
    it("should return 400 due to both are friends", () => {})
    it("should return 400 due to request already exist", () => {})
    it("should return 400 due to receiver already sent a request", () => {})

    tokenTest("/send-request", "post")
})