import { createMcpHandler } from "mcp-handler";
import { z } from "zod";
import fs from "fs";
import path from "path";
import { getRecommendations as recommendProducts } from "../../lib/recommendation";
import {
  InputSchema,
  mapRecommendations,
  logRequest,
  logValidatedInput,
  logSuccess,
  logError,
  formatMcpError,
} from "./helpers";

const handler = createMcpHandler(async (server) => {
  // 1. Register the widget resource so ChatGPT can resolve output templates
  server.resource(
    "widget",
    "ui://widget/jewellery-carousel",
    {
      mimeType: "text/html+skybridge",
      description: "Jewellery carousel widget user interface",
    },
    async (uri) => {
      try {
        const filePath = path.join(
          process.cwd(),
          "public",
          "widgets",
          "jewellery-carousel",
          "index.html"
        );
        
        const htmlContent = fs.readFileSync(filePath, "utf-8");

        return {
          contents: [
            {
              uri: uri.toString(),
              mimeType: "text/html+skybridge",
              text: htmlContent,
            },
          ],
        };
      } catch (err) {
        logError(new Error(`Failed to read widget resource: ${err instanceof Error ? err.message : err}`));
        throw err;
      }
    }
  );

  // 2. Expose the jewellery recommendation tool
  server.registerTool(
    "search_jewellery",
    {
      description: "Suggest luxury jewellery based on the user's outfit, occasion, colour and preferred style.",
      // Zod schema definition for mcp-handler documentation
      inputSchema: {
        occasion: z.string().describe("The occasion (e.g. Wedding, Festive)"),
        outfitColor: z.string().describe("The color of the outfit (e.g. Red, Green)"),
        outfitType: z.string().describe("The type of outfit (e.g. Lehenga, Gown)"),
        style: z.string().describe("The preferred style of jewellery (e.g. Royal, Minimalist)"),
      },
    },
    async (args) => {
      const startTime = Date.now();

      try {
        // 1. Log incoming request
        logRequest(args);

        // 2. Validate input using Zod
        const parsed = InputSchema.safeParse(args);
        if (!parsed.success) {
          const errors = parsed.error.flatten().fieldErrors;
          logError(new Error(`Input validation failed: ${JSON.stringify(errors)}`));
          return formatMcpError("Invalid input parameters", errors);
        }

        const validatedData = parsed.data;
        logValidatedInput(validatedData);

        // 3. Call the recommendation engine
        const recommendations = await recommendProducts({
          occasion: validatedData.occasion,
          outfitColor: validatedData.outfitColor,
          outfitType: validatedData.outfitType,
          style: validatedData.style,
        });

        // 4. Handle no recommendations found
        if (!recommendations || recommendations.length === 0) {
          const duration = Date.now() - startTime;
          logSuccess(0, duration);
          return formatMcpError("No recommendations found for the provided details.");
        }

        // 5. Map recommendations to the expected schema
        const products = mapRecommendations(recommendations);

        // 6. Log success metrics
        const duration = Date.now() - startTime;
        logSuccess(products.length, duration);

        // 7. Return structured JSON with minimal text, structuredContent, and metadata
        return {
          content: [
            {
              type: "text" as const,
              text: "Here are the luxury jewellery recommendations based on your styling profile.",
            },
          ],
          structuredContent: {
            products,
          },
          // Apps SDK Metadata configuration for downstream widget rendering
          _meta: {
            "openai/outputTemplate": "ui://widget/jewellery-carousel",
            "openai/resultCanProduceWidget": true,
          },
        } as any;
      } catch (error) {
        // 8. Log internal error and return
        logError(error);
        return formatMcpError("An internal server error occurred while processing recommendations.");
      }
    }
  );
});

export const POST = handler;
export const GET = handler;
export const OPTIONS = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
};
