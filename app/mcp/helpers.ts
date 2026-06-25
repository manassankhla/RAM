import { z } from "zod";
import { RecommendationResult } from "../../types/jewellery";

// 1. Validation Schema
// All fields are required and must be non-empty strings.
export const InputSchema = z.object({
  occasion: z.string({ required_error: "occasion is required" }).min(1, "occasion cannot be empty"),
  outfitColor: z.string({ required_error: "outfitColor is required" }).min(1, "outfitColor cannot be empty"),
  outfitType: z.string({ required_error: "outfitType is required" }).min(1, "outfitType cannot be empty"),
  style: z.string({ required_error: "style is required" }).min(1, "style cannot be empty"),
});

export type ValidatedInput = z.infer<typeof InputSchema>;

// 2. Output Product Schema
export interface McpProductResponse {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  score: number;
  matchReason: string;
}

// 3. Mapping Helper
export function mapRecommendations(results: RecommendationResult[]): McpProductResponse[] {
  return results.map((r) => ({
    id: r.product.id,
    name: r.product.name,
    price: r.product.price,
    image: r.product.image,
    link: r.product.productUrl, // Mapping productUrl to link
    score: r.score,
    matchReason: r.matchReason,
  }));
}

// 4. Logging Helpers
export function logRequest(args: unknown): void {
  console.log(`[MCP] Incoming request - Raw Args:`, JSON.stringify(args));
}

export function logValidatedInput(input: ValidatedInput): void {
  console.log(`[MCP] Request Validated - Input:`, JSON.stringify(input));
}

export function logSuccess(count: number, durationMs: number): void {
  console.log(`[MCP] Request Success - Found ${count} recommendations, Duration: ${durationMs}ms`);
}

export function logError(error: unknown): void {
  const isProd = process.env.NODE_ENV === "production";
  if (error instanceof Error) {
    console.error(`[MCP] Request Error - Message: ${error.message}`);
    if (!isProd && error.stack) {
      console.error(`[MCP] Stack Trace:`, error.stack);
    }
  } else {
    console.error(`[MCP] Unknown Request Error:`, error);
  }
}

// 5. Error Response Formatters
export function formatMcpError(message: string, details?: unknown) {
  return {
    content: [
      {
        type: "text" as const,
        text: JSON.stringify({
          error: message,
          ...(details ? { details } : {}),
        }),
      },
    ],
    isError: true,
  };
}
