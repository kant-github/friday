import { Button } from "@/components/ui/button";
import { HeadingBand } from "@/components/ui/section_heading";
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
        palette: "saffron",
        seed: 2,
    },
    {
        id: "model_client",
        title: "Part Two: Talking to a model from TypeScript",
        footer: "The model client and chat history",
        href: site.github_url,
        palette: "cobalt",
        seed: 4,
    },
    {
        id: "first_tool",
        title: "Part Three: Giving the model its first tool",
        footer: notes_label,
        href: site.github_url,
        palette: "tangerine",
        seed: 6,
    },
    {
        id: "run_commands",
        title: "Part Four: Letting the agent run commands",
        footer: notes_label,
        href: site.github_url,
        palette: "lagoon",
        seed: 8,
    },
    {
        id: "sees_designs",
        title: "Next: a harness that sees your designs",
        footer: notes_label,
        href: site.github_url,
        palette: "meadow",
        seed: 10,
    },
];

export function ResourcesSection() {
    return (
        <>
            <HeadingBand
                title={`Notes from building ${site.name}`}
                actions={
                    <Button variant="dark" href={site.github_url}>
                        Read the source
                    </Button>
                }
            />
            <ResourceFan items={resources} />
        </>
    );
}
