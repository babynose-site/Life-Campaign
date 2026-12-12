  "name": "life-campaign",
  "compatibility_date": "2026-12-12",
  "assets": {
    "directory": "."
  },
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "life-campaign-db",
      "database_id": "b264c2a6-cb0c-43f8-82e9-9f5a03f4fa31"
    }
  ]
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        }
      });

    if (url.pathname === "/api/health" && request.method === "GET") {
      return json({ success: true, message: "LIFE API is running" });
    }

    if (url.pathname === "/api/submissions") {
      if (request.method !== "POST") {
        return json({ success: false, error: "Method not allowed" }, 405);
      }

      try {
        const body = await request.json();
        const allowedTypes = ["student", "physician", "contact"];

        if (!allowedTypes.includes(body.form_type)) {
          return json({ success: false, error: "Invalid form type" }, 400);
        }

        if (!body.data || typeof body.data !== "object" ||
            Array.isArray(body.data)) {
          return json({ success: false, error: "Invalid form data" }, 400);
        }

        const result = await env.DB.prepare(
          "INSERT INTO submissions (form_type, payload) VALUES (?, ?)"
        ).bind(body.form_type, JSON.stringify(body.data)).run();

        return json({
          success: true,
          id: result.meta.last_row_id
        }, 201);

      } catch (error) {
        return json({
          success: false,
          error: "Could not save submission"
        }, 400);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return json({ success: false, error: "Not found" }, 404);
    }

    return env.ASSETS.fetch(request);
  }
};
