#!/usr/bin/env bun
import { render } from "ink";
import { Command } from "commander";
import App from "./src/ui/App";
import TerminalBackground from "./src/ui/terminal_background";
import { color } from "./src/ui/theme";
import EnvConfig from "./src/cfg/env.config";
import ModelClient from "./src/model/model";
import History from "./src/cfg/history/history";
import ToolRegistry from "./src/tools/registry.tool";
import ReadFileTool from "./src/tools/read_file.tool";
import ExecCommandTool from "./src/tools/exec_command.tool";
import Agent from "./src/core/agent";

const VERSION = "0.1.0";

const program = new Command()
    .name("friday")
    .description("A coding agent in your terminal")
    .version(VERSION)
    .argument("[prompt]", "what you want done")
    .option("-m, --model <model>", "model to use", "gpt-4.1")
    .action((prompt: string | undefined, opts: { model: string }) => {
        const env = new EnvConfig();
        const registry = new ToolRegistry([
            new ReadFileTool(),
            new ExecCommandTool(),
        ]);
        const agent = new Agent(
            new ModelClient(env.env),
            new History(),
            registry,
        );
        if (process.stdout.isTTY) {
            TerminalBackground.apply(color.bg);
            render(
                <App
                    agent={agent}
                    prompt={prompt}
                    model={opts.model}
                    version={VERSION}
                />,
                { alternateScreen: true, incrementalRendering: true },
            );
        } else {
            console.log(`[${opts.model}] ${prompt ?? ""}`);
        }
    });

program.parse();
