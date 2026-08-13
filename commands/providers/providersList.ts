import { Command } from "commander";
import { existsSync } from "fs";
import { readFileSync } from "fs";
import { providersPath } from "../../Utils/constants";
import type { Provider } from "../../Utils/types";

export const providerListCommand=new Command('providerList')
    .description('its command to get all the list of providers ')
    .action((options)=>{
        let providers:Provider[]=[];
        let path=providerPath;

        const fileExists= existsSync(path);

        if(fileExists){
            const response=readFileSync(path,"utf-8");
            providers=JSON.parse(response);

        }

        const providerNames=providers.map((provider)=>{
            return provider.name;   
        });

        if(!providerNames.length){
            console.log("No providers");
        }else{
            console.log(providerNames);
        }

    })