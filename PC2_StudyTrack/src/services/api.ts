import axios from "axios";
import type { AuthResponse, Courses } from "../types/types";

const api=axios.create({
    baseURL:'https://cs2031-2026-1-pc2-studytrack-production.up.railway.app/',
    headers:{
        'content-type': 'application/json',
    },

});

api.interceptors.request.use(
    (config)=>{
        const token=localStorage.getItem('token');
        if (token) {
            config.headers.Authorization=`Bearer ${token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }

);

export const apiService={
    async register(data:any):Promise<AuthResponse>{
        const response=await api.post<AuthResponse>('/auth/register',data);
        return response.data;
    },
    async login(data:any):Promise<AuthResponse>{
        const response=await api.post<AuthResponse>('/auth/login',data);
        return response.data;
    },
    async getCourses():Promise<Courses[]>{
        const response=await api.get<Courses[]>('/courses');
        return response.data;
    },
    async getCoursesById(courseId:number): Promise<Courses[]>{
        const response=await api.get<Courses[]>(`/courses/${courseId}`);
        return response.data;
    }

}