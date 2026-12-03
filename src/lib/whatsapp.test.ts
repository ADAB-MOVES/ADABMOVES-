import { test } from "node:test";
import assert from "node:assert/strict";
import { WA, waLink } from "./whatsapp";

test("all WhatsApp links open the requested contact through official click-to-chat", () => {
  for (const href of Object.values(WA)) {
    const url = new URL(href);
    assert.equal(url.origin, "https://wa.me");
    assert.equal(url.pathname, "/31611879789");
  }
});

test("messages survive URL encoding", () => {
  const message = "Hallo, een vraag over sport & plezier?";
  assert.equal(new URL(waLink(message)).searchParams.get("text"), message);
});