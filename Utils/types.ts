export interface Model{
    name:string
}

export interface Provider{
    name :string;
    apiKey:string;
    models:Model[];
}

export interface Message{
    role:"AI"|"USER"|"TOOL";
    content:String
}

export interface Tool{
    name:string;
    description:string;
    parameters:Record<string,string>;
    execute:(args:Record<string,string>)=>string;

}