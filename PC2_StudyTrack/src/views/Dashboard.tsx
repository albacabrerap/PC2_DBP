import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiService } from "../services/api";
import type { Courses } from "../types/types";

export const Dashboard:React.FC=()=>{
    const {isAuthenticated,logout}=useAuth();
    const [courses,setCourses]=useState<Courses[]>();
    const [course,setCourse]=useState<Courses>();
    useEffect(()=>{
        apiService.getCourses().then(setCourses).catch(console.error)
    },[]);

    const handleCourses=async(course:Courses)=>{
        if (!isAuthenticated){
            alert("Debes iniciar sesion");
            return;
        }
        setCourse(course);
        try{
            const courses=await apiService.getCoursesById(course.id);
            setCourses(courses);

        } catch (err){
            console.error(err);
        }
    };
    return (
        <div>
            <header>
                <h1> StudyTrack</h1>
                {isAuthenticated && (
                    <button onClick={logout}> 
                    Cerrar sesion
                    </button>
                )}
            </header>
                <h2>Cursos </h2>
                <div>
                    {courses?.map(course=>(
                        <div key={course.id} onClick={()=>handleCourses(course)}>

                        </div>
                    ))}
                </div>
        </div>
    );
    

    
};
