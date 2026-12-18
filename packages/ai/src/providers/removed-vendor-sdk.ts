// openstar: the Anthropic, Google GenAI and Mistral SDKs are not shipped at runtime.
// Types still come from the SDKs (dev dependencies); constructing a client fails with a clear error.

function removed(sdk: string): never {
  throw new Error(`The ${sdk} SDK was removed from this build. Use an OpenAI-compatible provider.`);
}

function removedClass(sdk: string): unknown {
  return class {
    constructor() {
      removed(sdk);
    }
  };
}

export const Anthropic = removedClass("Anthropic") as typeof import("@anthropic-ai/sdk").default;
export const Stream = removedClass(
  "Anthropic",
) as typeof import("@anthropic-ai/sdk/core/streaming.js").Stream;

export const GoogleGenAI = removedClass("Google GenAI") as typeof import("@google/genai").GoogleGenAI;
export type GoogleGenAI = import("@google/genai").GoogleGenAI;
// Plain enum values that shared Google request code still reads.
export const FunctionCallingConfigMode = {
  AUTO: "AUTO",
  ANY: "ANY",
  NONE: "NONE",
} as unknown as typeof import("@google/genai").FunctionCallingConfigMode;
export const ThinkingLevel = {
  THINKING_LEVEL_UNSPECIFIED: "THINKING_LEVEL_UNSPECIFIED",
  MINIMAL: "MINIMAL",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
} as unknown as typeof import("@google/genai").ThinkingLevel;
export type ThinkingLevel = import("@google/genai").ThinkingLevel;
export const ResourceScope = {
  COLLECTION: "COLLECTION",
} as unknown as typeof import("@google/genai").ResourceScope;

export const HTTPClient = removedClass(
  "Mistral",
) as typeof import("@mistralai/mistralai/lib/http").HTTPClient;
export type HTTPClient = import("@mistralai/mistralai/lib/http").HTTPClient;
export const Chat = removedClass("Mistral") as typeof import("@mistralai/mistralai/sdk/chat").Chat;
export type Chat = import("@mistralai/mistralai/sdk/chat").Chat;
export const ReasoningEffort$inboundSchema = {
  parse: () => removed("Mistral"),
} as unknown as typeof import("@mistralai/mistralai/models/components/reasoningeffort.js").ReasoningEffort$inboundSchema;
