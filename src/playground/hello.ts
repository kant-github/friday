import { streamText } from "ai";
import ModelClient from "../model/model";
import EnvConfig from "../cfg/env.config";

const env = new EnvConfig();
const client = new ModelClient(env.env); const stream = streamText({
    model: client.model,
    prompt: "Say hi in one short sentence.",
    providerOptions: client.provider_options,
    onError({ error }) {
        console.error(error);
    },
});

for await (const piece of stream.textStream) {
    process.stdout.write(piece);
}
process.stdout.write("\n");
