import { Command } from "commander";
import { writeFileSync,readFileSync,existsSync } from "fs";
import { providersPath } from "../../Utils/constants";
import type { Provider } from "../../Utils/types";

export const logoutCommand  =new Command("logout")
    .description('lets user  logout from provider ')
    .option('-p,--provider <ProviderName>','name of the provider to logout')
    .action(async(options)=>{
        const {provider}=options;
        let providers:Provider[]=[];
        const path=providersPath;
        const fileExists=existsSync(path);

        if(fileExists){
            const response=readFileSync(path,"utf8");
            providers=JSON.parse(response);
        }
        
        const doesProviderExists=providers.find(p=>p.name===provider);

        if(!doesProviderExists){
            console.log("Provider name doesnt exists");
        }else{
            const filteredProviders=providers.filter(p=>p.name===provider);
            writeFileSync(path,JSON.stringify(filteredProviders));
            console.log(`${provider} provider logged out`);
        }

    })
