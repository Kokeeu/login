import { getStore } from "@netlify/blobs";

const STORE = "profiles";

function getUserId(context) {
  const user = context.clientContext?.user;
  if (!user) return null;
  return user.sub || user.email;
}

function json(status, body) {
  return {
    statusCode: status,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

export default async (request, context) => {
  const userId = getUserId(context);
  if (!userId) {
    return json(401, { error: "No autorizado" });
  }

  const store = getStore(STORE);

  if (request.method === "GET") {
    const data = (await store.get(userId, { type: "json" })) || { bio: "" };
    return json(200, data);
  }

  if (request.method === "PUT") {
    let payload;
    try {
      payload = await request.json();
    } catch {
      return json(400, { error: "JSON inválido" });
    }

    const data = {
      bio: String(payload.bio ?? "").slice(0, 1000),
      updatedAt: new Date().toISOString(),
    };
    await store.setJSON(userId, data);
    return json(200, data);
  }

  return json(405, { error: "Método no permitido" });
};

export const config = { path: "/api/profile" };