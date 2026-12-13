import { streamText } from "ai";
import EnvConfig from "../cfg/env.config";
import ModelClient from "../model/model";
import History from "../cfg/history/history";

const env = new EnvConfig();
const client = new ModelClient(env.env);
const history = new History();

process.stdout.write("you: ");

for await (const line of console) {
    history.add_user_message(line);

    const stream = streamText({
        model: client.model,
        messages: history.all,
        providerOptions: client.provider_options,
        onError({ error }) {
            console.error(error);
        },
    });

    process.stdout.write("friday: ");
    for await (const piece of stream.textStream) {
        process.stdout.write(piece);
    }

    history.add_many_messages(await stream.responseMessages);
    process.stdout.write("\nyou: ");
}
