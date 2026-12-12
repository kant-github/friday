import { z } from "zod";

const env_schema = z.object({
    CODEX_ACCESS_TOKEN: z.string().min(1),
    CODEX_ACCOUNT_ID: z.string().min(1),
    FRIDAY_MODEL: z.string().min(1),
});
export type Env = z.infer<typeof env_schema>;

export default class EnvConfig {
    public readonly env: Env;

    constructor() {
        const result = env_schema.safeParse(process.env);
        if (!result.success) {
            throw new Error(`Bad .env file:\n${z.prettifyError(result.error)}`);
        }
        this.env = result.data;
    }
}
