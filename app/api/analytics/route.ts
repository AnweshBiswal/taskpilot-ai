import { NextResponse } from "next/server";


export async function POST(req: Request) {

  try {

    const { completed, total, pending } = await req.json();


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
              "You are TaskPilot AI. Give short productivity insights."
            },


            {
              role:"user",
              content:`

              User analytics:

              Completed tasks: ${completed}

              Total tasks: ${total}

              Pending tasks: ${pending}


              Give a motivational execution analysis.

              `
            }

          ]

        })

      }
    );


    const data = await response.json();


    return NextResponse.json({

      insight:
      data.choices[0].message.content

    });


  }

  catch(error){

    return NextResponse.json({

      insight:
      "Keep completing tasks and maintain consistency."

    });

  }

}