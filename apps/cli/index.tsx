#!/usr/bin/env bun
import React from "react";
import { render } from "ink";
import { Command } from "commander";
import App from "./src/ui/App";

const VERSION = "0.1.0";

const program = new Command()
    .name("friday")
    .description("A coding agent in your terminal")
    .version(VERSION)
    .argument("[prompt]", "what you want done")
    .option("-m, --model <model>", "model to use", "gpt-4.1")
    .action((prompt: string | undefined, opts: { model: string }) => {
        if (process.stdout.isTTY) {
            render(
                <App prompt={prompt} model={opts.model} version={VERSION} />,
                { alternateScreen: true, incrementalRendering: true },
            );
        } else {
            console.log(`[${opts.model}] ${prompt ?? ""}`);
        }
    });

program.parse();
