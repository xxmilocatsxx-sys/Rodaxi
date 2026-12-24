const ITERATIONS = 100000;
const SESSION_DAYS = 30;

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function cookie(request, name) {
  const item = (request.headers.get("Cookie") || "").split(";").map(x => x.trim()).find(x => x.startsWith(name + "="));
  return item ? item.slice(name.length + 1) : "";
}
function randomToken(bytes = 32) {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...data)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function hex(bytes) { return [...bytes].map(x => x.toString(16).padStart(2, "0")).join(""); }
function fromHex(value) { return new Uint8Array(value.match(/.{2}/g).map(x => parseInt(x, 16))); }
async function passwordHash(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS }, key, 256);
  return hex(new Uint8Array(bits));
}
function sessionCookie(token, maxAge) {
  return `rodaxi_session=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`;
}
async function readUser(request, env) {
  const token = cookie(request, "rodaxi_session");
  if (!token) return null;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  const session = await env.DB.prepare(
    "SELECT users.id, users.username, users.created_at FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > datetime('now')"
  ).bind(hex(new Uint8Array(digest))).first();
  return session || null;
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return json({ name: "RODAXI API", status: "online" });
    if (request.method !== "POST" && !(url.pathname === "/api/auth/me" && request.method === "GET")) {
      return json({ error: "Method not allowed." }, 405, { Allow: "GET, POST" });
    }
    try {
      if (url.pathname === "/api/auth/register" && request.method === "POST") {
        const body = await request.json();
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return json({ error: "Username must be 3–20 characters and use only letters, numbers or underscores." }, 400);
        if (password.length < 10 || password.length > 128) return json({ error: "Password must be 10–128 characters." }, 400);
        const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
        if (existing) return json({ error: "That username is already taken." }, 409);
        const id = crypto.randomUUID();
        const salt = crypto.getRandomValues(new Uint8Array(16));
        const hash = await passwordHash(password, salt);
        await env.DB.prepare("INSERT INTO users (id, username, password_salt, password_hash) VALUES (?, ?, ?, ?)")
          .bind(id, username, hex(salt), hash).run();
        const token = randomToken();
        const tokenDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
        await env.DB.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, datetime('now', '+30 days'))")
          .bind(crypto.randomUUID(), id, hex(new Uint8Array(tokenDigest))).run();
        return json({ ok: true, user: { id, username } }, 201, { "Set-Cookie": sessionCookie(token, SESSION_DAYS * 86400) });
      }
      if (url.pathname === "/api/auth/login" && request.method === "POST") {
        const body = await request.json();
        const username = String(body.username || "").trim();
        const password = String(body.password || "");
        const user = await env.DB.prepare("SELECT id, username, password_salt, password_hash FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
        if (!user) return json({ error: "Incorrect username or password." }, 401);
        const actual = await passwordHash(password, fromHex(user.password_salt));
        if (actual !== user.password_hash) return json({ error: "Incorrect username or password." }, 401);
        const token = randomToken();
        const tokenDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
        await env.DB.prepare("INSERT INTO sessions (id, user_id, token_hash, expires_at) VALUES (?, ?, ?, datetime('now', '+30 days'))")
          .bind(crypto.randomUUID(), user.id, hex(new Uint8Array(tokenDigest))).run();
        return json({ ok: true, user: { id: user.id, username: user.username } }, 200, { "Set-Cookie": sessionCookie(token, SESSION_DAYS * 86400) });
      }
      if (url.pathname === "/api/auth/me" && request.method === "GET") {
        const user = await readUser(request, env);
        return user ? json({ user }) : json({ user: null }, 401);
      }
      if (url.pathname === "/api/auth/logout" && request.method === "POST") {
        const token = cookie(request, "rodaxi_session");
        if (token) {
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
          await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(hex(new Uint8Array(digest))).run();
        }
        return json({ ok: true }, 200, { "Set-Cookie": sessionCookie("", 0) });
      }
      return json({ error: "Not found." }, 404);
    } catch (error) {
      return json({ error: "The request could not be completed. Check the RODAXI database setup." }, 500);
    }
  }
};