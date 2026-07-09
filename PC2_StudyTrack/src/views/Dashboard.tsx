import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiService } from "../services/api";
import type { Courses } from "../types/types";

export const Dashboard:React.FC=()=>{
    const {isAuthenticated,logout}=useAuth();
    const [courses,setCourses]=useState<Courses[]>([]);
    const [course,set]
    useEffect(()=>{
        apiService.getCourses().then(setCourses).catch(console.error)
    },[]);
    const handleSelectedCourse=async(course:Courses)=>{
        setSelectedCourses(course);


        
    }
    
}