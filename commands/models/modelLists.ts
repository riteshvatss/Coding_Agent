import { Command } from "commander";
import { existsSync,readFileSync } from "fs";
import { providersPath } from "../../Utils/constants";
import type { Provider } from "../../Utils/types";


export const modelListCommand=new Command("list")
    .description('let user lists the model')
    .action(()=>{
        const path=providersPath;
        const fileExists=existsSync(path);

        if(fileExists){
            const response=readFileSync(path,"utf8");
            const providers:Provider[]=JSON.parse(response);
            if(providers.length>0){
                console.log("Available models:")
                providers.forEach((p)=>{
                    console.log(`-${p.name}`)
                });
            }else{
                console.log("No models found")
            }

        }else{
            console.log("No models found. Please set a model first");
        }
    })