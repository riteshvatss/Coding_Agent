import { Command } from "commander";
import  agentLoop  from "../Utils/agentLoop";
export const agentCommand=new Command('agent')
    .description('Run the agent')
    .option('-p,--prompt <Prompt>','prompt','')
    .option('d,--path <Path>','path','')
    .action(async(options)=>{
        const {prompt,path}=options;
        const response=await agentLoop(prompt,path);
        console.log(response);
    })