export type responseType = {
    status:boolean,
    data:any
}
export type user = {
    Id?: number,
    Name:string,
    NickName: string,
    PersonalitySign: string,
    Mobile: string,
    OnlineState?:boolean,
    Avatar: string,
    Region: string,
    Email: string,
    OutTradeNo?: string,
    ById?: number,
    FormId?:number,
    NoCode?:string,
    content?:string,
    mark?:string
    
} 
export type configType = {
   HideMessageList:number[]
}