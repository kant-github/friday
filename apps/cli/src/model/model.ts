import { createOpenAI, type OpenAIProvider } from "@ai-sdk/openai";
import type { Env } from "../cfg/env.config";
import instructions from "../prompts/instructions.md" with { type: "text" };

export default class ModelClient {
    static readonly CODEX_BASE_URL = "https://chatgpt.com/backend-api/codex";
    static readonly INSTRUCTIONS = instructions;
    private provider: OpenAIProvider;

    constructor(private readonly env: Env) {
        this.provider = createOpenAI({
            baseURL: ModelClient.CODEX_BASE_URL,
            apiKey: env.CODEX_ACCESS_TOKEN,
            headers: {
                "chatgpt-account-id": env.CODEX_ACCOUNT_ID,
            },
        });
    }

    get model() {
        return this.provider(this.env.FRIDAY_MODEL);
    }

    get provider_options() {
        return {
            openai: {
                store: false,
                instructions: ModelClient.INSTRUCTIONS,
            },
        };
    }
}
