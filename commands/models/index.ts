import { Command } from "commander";
import { modelListCommand } from "./modelLists";
import { setModelCommand } from "./setModels";

export const modelsCommand=new Command("models")
    .description("Model related information")
    .addCommand(modelListCommand)
    .addCommand(setModelCommand)