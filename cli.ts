import { program } from "commander";
import { agentCommand } from "./commands/agent";
import { providerCommand } from "./commands/providers";
import { modelsCommand } from "./commands/models";


program 
.name('opencode')
.description('coding agent cli')
.version('1.0.0')
.addCommand(agentCommand)
.addCommand(providerCommand)
.addCommand(modelsCommand)

program.parse();