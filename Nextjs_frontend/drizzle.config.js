
/**@type {import("drizzle-kit").Config} */

export default{
  dialect: "postgresql",
  schema: "./utils/schema.js",
  dbCredentials: {
    url: "postgresql://ai-mocker_owner:0ZXczqgIY7na@ep-round-firefly-a5993g4k.us-east-2.aws.neon.tech/ai-mocker?sslmode=require",
  }
};