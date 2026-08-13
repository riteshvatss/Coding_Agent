import { Command } from "commander";
import { readFile,existsSync,writeFile, writeFileSync } from "fs";
import { providersPath } from "../../Utils/constants";
import { addModelsByProvider } from '../../handlers';
import type { Provider } from "../../Utils/types";
import path from "path";
import console from "console";
import { readFileSync } from "fs";
import { response } from "express";

export const loginCommand=new Command("login")
    .description('let user login into the provider (use it as default)')
    .option('-p,--provider <providerName>','Name of the provider (gemini,claude etc)','')
    .option('-a,--apiKey <apikey>','Your api key','')
    .action(async(options)=>{
        const {provider,apiKey}=options;
        let providers:Provider[]=[];

        const providerFileExists=existsSync(path);

        if(!providerFileExists){
            const data={name:provider,apiKey:apiKey,models:[]};

            providers.push(data);
            writeFile(providersPath,JSON.stringify(providers,null,2),async()=>{
                await addModelsByProvider(data);
                console.log(`${provider} provider logged in `)
            })
        }
        else{

            readFile(providersPath,"utf8",async(error,response)=>{
                providers=JSON.parse(response);
                const doesProviderExists=provider.find(p=>p.name===provider);
                if(!doesProviderExists){
                    const data={name:provider,apiKey:apiKey,models:[]};
                    providers.push(data);
                    writeFile(providersPath,JSON.stringify(providers,null,2),async()=>{
                        await addModelsByProvider(data);
                        console.log(`${provider} provider logged in`)
                    });
                }
            });
        }

    })
