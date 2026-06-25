import { NextResponse } from "next/server";
import OpenAI from "openai";


const client = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: "https://integrate.api.nvidia.com/v1",
});


export async function POST(req: Request) {

  try {

    const { goal } = await req.json();


    const completion = await client.chat.completions.create({

      model: "openai/gpt-oss-120b",

      messages: [

        {
          role: "system",
          content:
            "You are TaskPilot AI, an execution coach. Return only JSON.",
        },

        {
          role: "user",
          content: `
Convert this goal into:

1. tasks
2. priority
3. schedule
4. risk
5. recommendation


Goal:

${goal}


Return JSON format:

{
 goal:"",
 tasks:[],
 priority:[],
 schedule:[],
 risk:"",
 recommendation:""
}
`,
        },

      ],

    });


    const text =
      completion.choices[0].message.content;


    return NextResponse.json(
      JSON.parse(text || "{}")
    );


  } catch(error) {


    return NextResponse.json(
      {
        error:"AI generation failed"
      },
      {
        status:500
      }
    );

  }

}