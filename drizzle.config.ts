import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./产品代码/后端/drizzle",
  schema: "./产品代码/后端/db/schema.ts",
  dialect: "sqlite",
});
