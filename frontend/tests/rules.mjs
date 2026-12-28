import test from "node:test";
import fs from "node:fs";
import { initializeTestEnvironment, assertFails, assertSucceeds } from "@firebase/rules-unit-testing";
import {
  collection,
  doc,
  getDocs,
  setDoc,
  getDoc,
  updateDoc,
  limit,
  query,
  serverTimestamp,
} from "firebase/firestore";
test("Only the verified owner can read drafts or historical mail", async () => {
  const env = await initializeTestEnvironment({
    projectId: "demo-portfolio",
    firestore: { rules: fs.readFileSync("../firestore.rules", "utf8") },
  });
  try {
    await env.withSecurityRulesDisabled(async (ctx) => {
      await setDoc(doc(ctx.firestore(), "messages/example"), { handled: false });
    });
    const owner = env
      .authenticatedContext("owner", { email: "saumyamir25@gmail.com", email_verified: true })
      .firestore();
    for (const ctx of [
      env.unauthenticatedContext(),
      env.authenticatedContext("visitor", { email: "a@example.org", email_verified: true }),
      env.authenticatedContext("unverified", { email: "saumyamir25@gmail.com", email_verified: false }),
    ]) {
      const db = ctx.firestore();
      await assertFails(getDoc(doc(db, "messages/example")));
      await assertFails(getDocs(collection(db, "messages")));
      await assertFails(
        setDoc(doc(db, "messages/test"), { name: "Demo", message: "hello", email: "demo@example.org" }),
      );
      await assertFails(setDoc(doc(db, "projects/test"), { title: "bad" }));
      await assertFails(getDocs(collection(db, "profile")));
      await assertFails(getDocs(query(collection(db, "ownerCheck"), limit(1))));
    }
    await assertSucceeds(getDocs(query(collection(owner, "ownerCheck"), limit(1))));
    await assertSucceeds(getDoc(doc(owner, "messages/example")));
    await assertSucceeds(updateDoc(doc(owner, "messages/example"), { handled: true }));
    await assertFails(updateDoc(doc(owner, "messages/example"), { email: "changed" }));
    await assertFails(setDoc(doc(owner, "messages/new"), {}));
    await assertSucceeds(setDoc(doc(owner, "projects/test"), { title: "Draft" }));
    await assertSucceeds(
      setDoc(doc(owner, "audit/test"), { action: "edit", group: "projects", at: serverTimestamp() }),
    );
    await assertFails(updateDoc(doc(owner, "audit/test"), { action: "delete" }));
  } finally {
    await env.cleanup();
  }
});

test("Pages inbox permission check against the local rules API", async (t) => {
  const { default: assert } = await import("node:assert/strict");
  const { createMockUserToken } = await import("@firebase/util");
  const { onRequest } = await import("../functions/api/inbox.ts");
  const host = process.env.FIRESTORE_EMULATOR_HOST;
  assert.match(host || "", /^(127\.0\.0\.1|localhost):\d+$/);
  const env = await initializeTestEnvironment({
    projectId: "demo-portfolio",
    firestore: { rules: fs.readFileSync("../firestore.rules", "utf8") },
  });
  const localFetch = globalThis.fetch;
  t.mock.method(globalThis, "fetch", async (_url, opts) =>
    localFetch(
      "http://" + host + "/v1/projects/demo-portfolio/databases/(default)/documents:runQuery",
      opts,
    ),
  );
  try {
    for (const verified of [true, false]) {
      const token = createMockUserToken(
        { sub: "owner", email: "saumyamir25@gmail.com", email_verified: verified },
        "demo-portfolio",
      );
      const request = new Request("http://127.0.0.1:4100/api/inbox", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
          Origin: "http://127.0.0.1:4100",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ action: "list" }),
      });
      const response = await onRequest({
        request,
        env: {
          INBOX: {
            async list() {
              return { keys: [] };
            },
          },
        },
      });
      assert.equal(response.status, verified ? 200 : 403);
    }
  } finally {
    t.mock.restoreAll();
    await env.cleanup();
  }
});
