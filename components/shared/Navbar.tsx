"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";


export default function Navbar() {


const { user, logout } = useAuth();



return (

<nav className="border-b border-white/10 bg-black px-6 py-4 text-white">

<div className="mx-auto flex max-w-7xl items-center gap-6">


<Link href="/">
Home
</Link>


<Link href="/dashboard">
Dashboard
</Link>


<Link href="/goals">
Goals
</Link>


<Link href="/agents">
Agents
</Link>


<Link href="/analytics">
Analytics
</Link>


<Link href="/tasks">
Tasks
</Link>



{user && (

<button

onClick={logout}

className="ml-auto rounded-lg bg-white px-4 py-2 text-black"

>

Logout

</button>

)}



</div>

</nav>

);


}