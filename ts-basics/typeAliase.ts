type StringOrNumber = string | number;
type LogLevel = 'log' | 'error' | 'warning';
type UserObjFormat = {
    id : number,
    userName : string,
    fullname ?: string
}


let userMetaData : UserObjFormat = {
    id : 123,
    userName : "test",
   // fullname : "fname"

}