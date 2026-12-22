import { site } from "@/lib/site";
import type { Resource } from "./resource_card";
import { ResourceFan } from "./resource_fan";

const notes_label = `${site.name} notes`;

const resources: Resource[] = [
    {
        id: "what_is_an_agent",
        title: "Part One: What a coding agent really is",
        footer: "The loop at the heart of every agent",
        href: site.github_url,
        palette: "pearl",
        dark_text: true,
    },
    {
        id: "model_client",
        title: "Part Two: Talking to a model from TypeScript",
        footer: "The model client and chat history",
        href: site.github_url,
        palette: "mist",
    },
    {
        id: "first_tool",
        title: "Part Three: Giving the model its first tool",
        footer: notes_label,
        href: site.github_url,
        palette: "slate",
    },
    {
        id: "run_commands",
        title: "Part Four: Letting the agent run commands",
        footer: notes_label,
        href: site.github_url,
        palette: "indigo",
    },
    {
        id: "sees_designs",
        title: "Next: a harness that sees your designs",
        footer: notes_label,
        href: site.github_url,
        palette: "midnight",
    },
];

export function ResourcesSection() {
    return <ResourceFan items={resources} />;
}
