import { useState } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Dashboard } from "./views/Dashboard";
import { Login } from "./views/login";
import { Register } from "./views/register";

const MainLayout:React.FC=()=>{
  const{isAuthenticated}=useAuth();
  const[currentView,setCurrentView]=useState<'login'|'register'|'explore'>('explore');
  if(isAuthenticated){
    return<Dashboard/>;
  }
  return(
    <div>
      <div>
        <span className="text-black font-bold tracking-wider cursor-pointer" onClick={()=>setCurrentView('explore')}>
          StudyTrack
        </span>
      </div>
      <div>
      {currentView!=='explore'&&(
        <button onClick={()=>setCurrentView('explore')}>
          volver
          </button>
      )}
      <div>
      {currentView!=='login'&&(
        <button onClick={()=>setCurrentView('login')}>
          Iniciar Sesion
        </button>
      )}
      </div>
      <div>
      {currentView!=='register'&&(
        <button onClick={()=>setCurrentView('register')}>
          Registro
        </button>
      )}
      </div>
    </div>
    <main className="pt-4">
      {currentView==='explore'&&<Dashboard/>}
      {currentView==='login'&&<Login onSwitchView={()=>setCurrentView('register')}/>}
      {currentView==='register'&&<Register onSwitchView={()=>setCurrentView('login')}/>}
    </main>
    </div>


  );
};

function App(){
  return(
    <AuthProvider>
      <MainLayout/>
    </AuthProvider>
  )
}

export default App;