import fs from "node:fs/promises";
import path from "node:path";
import { SwaggerViewer } from "@/components/swagger-viewer";

export default async function ApiReferencePage() {
  const openApiPath = path.join(process.cwd(), "public", "openapi.json");
  const hasOpenApi = await fs
    .access(openApiPath)
    .then(() => true)
    .catch(() => false);

  return (
    <main className="min-h-screen p-4">
      <h1 className="mb-3 text-2xl font-semibold">API Reference</h1>
      {hasOpenApi ? (
        <SwaggerViewer />
      ) : (
        <div className="rounded border p-4 text-sm">
          OpenAPI file not found. Add public/openapi.json to render Swagger UI.
        </div>
      )}
    </main>
  );
}
