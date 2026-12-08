import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setTimeout as sleep } from "node:timers/promises";
import test from "node:test";
import { exportJWK, generateKeyPair, SignJWT } from "jose";
import { Miniflare, convertV4MiniflareOptions } from "miniflare";

test("saves once, retries email, and only shows entries to the signed-in owner", async () => {
  const owner = "owner@example.com",
    site = "https://portfolio.example",
    team = "https://fixture.cloudflareaccess.com",
    aud = "test-app";
  const { publicKey, privateKey } = await generateKeyPair("RS256");
  const jwk = { ...(await exportJWK(publicKey)), kid: "fixture", alg: "RS256" };
  let deliver = false;
  const messages = [];
  const options = {
    modules: true,
    scriptPath: ".wrangler/test-bundle/index.js",
    compatibilityDate: "2026-01-01",
    d1Databases: ["DB"],
    ratelimits: {
      FORM_LIMIT: { namespace_id: "1001", simple: { limit: 50, period: 60 } },
    },
    bindings: {
      OWNER_EMAIL: owner,
      BREVO_API_KEY: "fixture",
      BREVO_SENDER_EMAIL: "sender@example.com",
      SITE_ORIGINS: site,
      ACCESS_TEAM_DOMAIN: team,
      ACCESS_AUD: aud,
    },
    outboundService: async (request) => {
      if (request.url === team + "/cdn-cgi/access/certs")
        return Response.json({ keys: [jwk] });
      assert.equal(request.url, "https://api.brevo.com/v3/smtp/email");
      const mail = await request.json();
      messages.push(mail);
      return Response.json({}, { status: deliver ? 201 : 503 });
    },
  };
  const noMail = { ...options.bindings, BREVO_API_KEY: "" };
  const mf = new Miniflare(
    convertV4MiniflareOptions({ ...options, bindings: noMail }),
  );
  try {
    let db = await mf.getD1Database("DB");
    for (const sql of (await readFile("migrations/0001_inquiries.sql", "utf8"))
      .split(";")
      .filter((s) => s.trim()))
      await db.prepare(sql).run();
    const inquiry = {
      requestId: crypto.randomUUID(),
      name: "Sample Visitor",
      business: "<Sample Shop>",
      website: "none",
      facebook: "আমার পেজ",
      email: "visitor@example.com",
      phone: "+8801700000000",
      industry: "Education",
      budget: "Not decided yet",
      services: ["Meta Ads", "Google Ads"],
      consent: true,
      challenge: "Sample challenge",
      message: "Test note",
    };
    const submit = (data, origin = site) =>
      mf.dispatchFetch("https://worker.test/api/contact", {
        method: "POST",
        headers: { Origin: origin, "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    const admin = async (email) => {
      const headers = {};
      if (email)
        headers["Cf-Access-Jwt-Assertion"] = await new SignJWT({ email })
          .setProtectedHeader({ alg: "RS256", kid: "fixture" })
          .setSubject("fixture")
          .setAudience(aud)
          .setIssuer(team)
          .setExpirationTime("5m")
          .sign(privateKey);
      return mf.dispatchFetch("https://worker.test/admin", { headers });
    };
    assert.equal((await admin()).status, 403);
    assert.equal((await admin("someone@example.com")).status, 403);
    assert.equal(
      (await submit(inquiry, "https://elsewhere.example")).status,
      403,
    );
    const invalid = await submit({ ...inquiry, consent: false, services: [] });
    assert.equal(invalid.status, 422);
    assert.ok((await invalid.json()).fields.services);
    const first = await submit(inquiry);
    assert.equal(first.status, 201);
    assert.equal(first.headers.get("access-control-allow-origin"), site);
    const entry = await db
      .prepare("SELECT notified_at, attempts FROM inquiries WHERE id=?")
      .bind(inquiry.requestId)
      .first();
    assert.deepEqual(entry, { notified_at: null, attempts: 0 });
    assert.match(await (await admin(owner)).text(), /Sample Shop/);
    assert.equal(messages.length, 0);
    await mf.setOptions(convertV4MiniflareOptions(options));
    db = await mf.getD1Database("DB");
    assert.equal((await submit(inquiry)).status, 200);
    assert.equal(
      (await submit({ ...inquiry, challenge: "Changed" })).status,
      409,
    );
    assert.equal(
      (await db.prepare("SELECT count(*) AS n FROM inquiries").first()).n,
      1,
    );
    for (let n = 0; n < 50 && !messages.length; n++) await sleep(20);
    assert.equal(messages.length, 1);
    assert.equal(messages[0].to[0].email, owner);
    assert.equal(messages[0].replyTo.email, inquiry.email);
    assert.match(messages[0].textContent, /Meta Ads, Google Ads/);
    const inbox = await admin(owner);
    assert.equal(inbox.status, 200);
    assert.match(inbox.headers.get("cache-control"), /no-store/);
    const html = await inbox.text();
    assert.match(html, /&lt;Sample Shop&gt;/);
    assert.match(html, /আমার পেজ/);
    assert.match(messages[0].textContent, /Website: none/);
    assert.match(html, /Email queued/);
    deliver = true;
    await db.prepare("UPDATE inquiries SET retry_at=0").run();
    const runtime = await mf.getWorker();
    await runtime.scheduled();
    const saved = await db
      .prepare("SELECT attempts,notified_at FROM inquiries")
      .first();
    assert.equal(saved.attempts, 2);
    assert.ok(saved.notified_at);
    assert.match(await (await admin(owner)).text(), /Email accepted by Brevo/);
  } finally {
    await mf.dispose();
  }
});
