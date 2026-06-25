"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

import {
  onAuthStateChanged,
  User,
  signOut
} from "firebase/auth";


const AuthContext = createContext<any>(null);



export function AuthProvider({
children
}:{
children:React.ReactNode
}){


const [user,setUser] = useState<User|null>(null);

const [loading,setLoading] = useState(true);



useEffect(()=>{


const unsubscribe =
onAuthStateChanged(
auth,
(currentUser)=>{

setUser(currentUser);

setLoading(false);

}

);


return unsubscribe;


},[]);




async function logout(){

await signOut(auth);

window.location.href = "/login";

}



return (

<AuthContext.Provider

value={{
user,
loading,
logout
}}

>

{children}

</AuthContext.Provider>

);


}



export function useAuth(){

return useContext(AuthContext);

}