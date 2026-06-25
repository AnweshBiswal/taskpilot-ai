"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";


export default function LoginPage() {


const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const [message,setMessage] = useState("");



async function signup(){


try{


await createUserWithEmailAndPassword(
auth,
email,
password
);


setMessage("Account created");


}

catch(error:any){

setMessage(error.message);

}


}




async function login(){


try{


await signInWithEmailAndPassword(
auth,
email,
password
);


setMessage("Logged in");


}

catch(error:any){

setMessage(error.message);

}


}



return (

<div className="min-h-screen bg-black text-white flex items-center justify-center">


<div className="w-full max-w-md rounded-2xl bg-white/10 p-8">


<h1 className="text-3xl font-bold">
TaskPilot AI
</h1>


<p className="mt-2 text-zinc-400">
Login to your AI workspace
</p>



<input

className="mt-6 w-full rounded bg-white/10 p-3"

placeholder="Email"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>



<input

className="mt-4 w-full rounded bg-white/10 p-3"

placeholder="Password"

type="password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>




<button

onClick={login}

className="mt-6 w-full rounded bg-indigo-600 p-3"

>

Login

</button>



<button

onClick={signup}

className="mt-3 w-full rounded bg-white/10 p-3"

>

Create Account

</button>



<p className="mt-4 text-sm text-zinc-300">

{message}

</p>



</div>


</div>


);


}