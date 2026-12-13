// Pages Functions: ไฟล์ functions/api/status.js จะถูกแปลงเป็น Endpoint /api/status อัตโนมัติ
export async function onRequest(context) {
  return Response.json({
    status: "ok",
    version: "1.0.0",
    time: new Date().toISOString(),
  });
}
