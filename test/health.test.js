import { test } from "node:test";
import assert from "node:assert";
import app from "../app.js";

test("GET /api/health returns ok", async () => {
    const server = app.listen(0);
    try {
        const res = await fetch(`http://localhost:${server.address().port}/api/health`);
        assert.strictEqual(res.status, 200);
        assert.deepStrictEqual(await res.json(), { status: "ok" });
    } finally {
        server.close();
    }
});