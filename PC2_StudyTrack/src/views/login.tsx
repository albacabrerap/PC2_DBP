import React, { useState } from "react";
import { useAuth } from '../context/AuthContext';
import { apiService } from "../services/api";

interface loginProps{
    onSwitchView:()=>void
}

export const Login:React.FC<loginProps>=({onSwitchView})=>{
    const {login}=useAuth();
    const [email,setEmail]=useState('');
    const [password, setPassword]=useState('');
    const [username, setUsername]=useState('');
    const [error, setError]=useState('');
    const handleSubmit=async (e:React.FormEvent)=>{
        e.preventDefault();
        try{
            const data=await apiService.login({email,password,username});
            login(data.token);
        } catch (err:any) {
            setError(err.message || "Error al iniciar sesion");
        }

    };
    return (
        <div className="max-w-md mx-auto mt-20 p-6 rounded-ly shadow-xl border border-zinc-800">
            <h2 className="text-3xl font-bold mb-6 text-center text-red-500">
                StudyTrack
            </h2>
            <p className="text-zinc-400 text-sm mb-4 text-center"> Inicia Sesion</p>
            {error && <div className="bg-red-500/10 text-red-500 p-3 rounded mb-4 text-sm">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                        Email
                    </label>
                    <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required className= "w-full border boder-zinc-700 rounded p-2.5"/>
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                        Password
                    </label>
                    <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required className= "w-full border boder-zinc-700 rounded p-2.5"/>
                </div>
                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-1">
                        Username
                    </label>
                    <input type="username" value={username} onChange={e=>setUsername(e.target.value)} required className= "w-full border boder-zinc-700 rounded p-2.5"/>
                </div>
            </form>
            <button type="submit" className="w-full bg-green-400 hover:bg-green-200 text-black font-medium p-2.5 rounded transition">
                Ingresar
            </button>
            <p className="text-zinc-400 text-sm mb-4 text-center"> No tienes cuenta?
            <button onClick={onSwitchView} className="hoover:underline">Register </button>
            </p>
        </div>
    );
    
};
