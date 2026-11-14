import { describe, expect, vi, it } from "vitest";
import { tokenTest } from "../../../helpers/tokenTest";

describe("Route GET /get-requests", () => {
    it("should return 200", () => {})

    tokenTest("/get-request", "get")
})