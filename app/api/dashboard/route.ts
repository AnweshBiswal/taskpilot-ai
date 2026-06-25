import { NextResponse } from "next/server";


export async function POST(req: Request) {


try {


const {completed,total,pending} = await req.json();



const response = await fetch(
"https://integrate.api.nvidia.com/v1/chat/completions",
{

method:"POST",

headers:{
"Content-Type":"application/json",

"Authorization":
`Bearer ${process.env.NVIDIA_API_KEY}`

},


body:JSON.stringify({

model:"openai/gpt-oss-120b",


messages:[

{
role:"system",

content:
"You are TaskPilot AI dashboard analyst. Return short JSON only."
},


{
role:"user",

content:`

Analyze user productivity.


Completed:
${completed}


Total:
${total}


Pending:
${pending}


Return:

{
"score":"",
"risk":"",
"recommendation":""
}

`

}

]

})

}

);



const data = await response.json();



return NextResponse.json({

analysis:
data.choices[0].message.content

});



}

catch(error){


return NextResponse.json({

analysis:

JSON.stringify({

score:"0",

risk:"Start completing tasks",

recommendation:
"Focus on your pending tasks"

})


});


}


}