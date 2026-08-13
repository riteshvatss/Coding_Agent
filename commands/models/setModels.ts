import { Command } from "commander";
import { providersPath } from "../../Utils/constants";
import { existsSync,writeFileSync,readFile, readFileSync } from "fs";
import type { Provider } from "../../Utils/types";

export const setModelCommand=new Command("Set")
    .description('let user set the default models')
    .option('-p,model <modelName>','name of the model','')
    .action((options)=>{

        const {provider}=options;
        let providers:Provider[]=[];

        const path=providersPath;

        const fileExists=existsSync(path);

        if(fileExists){
            const response=readFileSync(path,"utf8");
            providers=JSON.parse(response);
        }

        if(provider){
            const foundProvider =providers.find((p)=>p.name===provider);
            if(!foundProvider){
                console.log("prvider doesnt exist");
                return;
            }
            const latestProviders=providers.map((p)=>{
                if(p.name===provider){
                    return {...p}
                }
                return {...p}
            });

            writeFileSync(path,JSON.stringify(latestProviders));
            console.log(options.provider+"set to default");

        }
        else{
            console.log("Provider needs to be mentioned");
        }
    })