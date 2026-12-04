import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route PUT /reject-request", () => {
    it("should return 200", () => {})
    it("should return 400 due to requestId is required", () => {})
    it("should return 400 due to requestId is not valid", () => {})
    it("should return 404 due to did not find request", () => {})
    it("should return 403 due to user can not reject request", () => {})

    tokenTest("/reject-request", "put")

})