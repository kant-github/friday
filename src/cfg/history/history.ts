import type { ModelMessage } from "ai";

export default class History {
    private readonly messages: ModelMessage[] = [];

    public add_user_message(text: string) {
        this.messages.push({ role: "user", content: text });
    }

    public add_many_messages(messages: ModelMessage[]) {
        this.messages.push(...messages);
    }

    get all(): ModelMessage[] {
        return [...this.messages];
    }
}
