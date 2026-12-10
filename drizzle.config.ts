import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./04-后端业务与Agent服务/后端/drizzle",
  schema: "./04-后端业务与Agent服务/后端/db/schema.ts",
  dialect: "sqlite",
});
