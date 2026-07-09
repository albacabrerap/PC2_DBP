export interface User{
    email:string,
    username:string,
    password:string,
    fullname:string,
}

export interface Courses{
    id:number,
    name:string,
    code:string,
    credits:string,
    grade:number,
    status: 'APROBADO'|'EN_CURSO'|'DESAPROBADO',
}

export interface AuthResponse{
    token:string,
}