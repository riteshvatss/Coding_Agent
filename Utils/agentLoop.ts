import {sendMessage} from "../handlers"
import { memoryPath } from "./constants"
import{tools} from "./tools/defination"
import type {Message} from "./types"
import fs from "fs"

export default async function agentLoop(prompt:string,dir?:string) {
    let responseMessage=[];
    let memory:Message[]=[];
    const memorypathExist=fs.existsSync(memoryPath);

    if(memorypathExist){
        const response=fs.readFileSync(dir,"utf-8");
        memory=JSON.parse(response);

    }

    memory.push({
        role:"USER",
        content:prompt,
    });

    let currentprompt=prompt;
    let completed=false;

    while(!completed){
        const response=await sendMessage(currentprompt,memory,dir);

        const parts=response.candidates?.[0]?.parts;
        if(!parts?.length){
            completed=true;
            break;
        }

        const functionCallPart=parts.find(p=>p.functionCall);

        if(functionCallPart?.functionCall){
            const{name,args}=functionCallPart.functionCall as {name :string,args:Record<string,string};
            let toolResponse="";
            const tool=tools.find(t=>t.name===name);

            if(!tool?.name){
                toolResponse=`Tools ${name} not found`;
            }else{
                totalResponse=tool.execute(name)
            }

            memory.push({
                role:'AI'
                content:`i wanted to call this tool ${name} with this argument ${JSON.stringify(response)}`
            })
            memory.push({
                role:'TOOL'
                response:'totalResponse'

            })

            currentprompt="Tool return result.Proceed based on the result"  

        }
        else{
            const textPart=parts.find(p=>p.text);
            if(textPart?.text){
                memory.push({
                    role:'AI',
                    content:textPart.text,
                });
                responseMessage=textPart.text;
                completed:true
            }
        }
    }

    fs.writeFileSync(memoryPath,JSON.stringify(memory,null,2));
    
    return responseMessage;
}