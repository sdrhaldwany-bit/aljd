export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/health")) {
      return Response.json({
        ok: true,
        service: "aljd",
        status: "ready",
        mode: "telegram-webhook-pending",
        message: "الخادم يعمل. لم يتم ربط أوامر البوت بعد."
      }, {
        headers: { "Cache-Control": "no-store" }
      });
    }

    if (request.method === "POST" && url.pathname === "/telegram/webhook") {
      return Response.json({
        ok: false,
        error: "webhook_not_configured",
        message: "لم تتم برمجة استقبال تحديثات Telegram بعد."
      }, { status: 503 });
    }

    return Response.json({ ok: false, error: "not_found" }, { status: 404 });
  }
};