import { Command } from "commander";
import { loginCommand } from "./login";
import { logoutCommand } from "./logout";
import {providerListCommand} from './providersList';

export const providerCommand=new Command("providers")
    .description("providers command")
    .addCommand(loginCommand)
    .addCommand(logoutCommand)
    .addCommand(providerListCommand)
    