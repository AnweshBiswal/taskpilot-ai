import { Task } from "@/types/task";
import { db, auth } from "@/lib/firebase";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where,
} from "firebase/firestore";



export async function getTasks(): Promise<Task[]> {


const user = auth.currentUser;


if(!user){

return [];

}



const tasksRef =
collection(db,"tasks");



const q =
query(
tasksRef,
where("userId","==",user.uid)
);



const snapshot =
await getDocs(q);



return snapshot.docs.map((item)=>({

id:item.id,

...item.data()

})) as Task[];


}





export async function addTask(title:string){



const user = auth.currentUser;


if(!user){

return;

}



await addDoc(

collection(db,"tasks"),

{

title,

completed:false,

createdAt:
new Date().toISOString(),

userId:user.uid

}

);


}




export async function completeTask(id:string){



const taskRef =
doc(db,"tasks",id);



await updateDoc(

taskRef,

{

completed:true,

completedAt:
new Date().toISOString()

}

);


}