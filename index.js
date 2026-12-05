import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config({quiet:true});

const apiKey = process.env.GROQ_API_KEY;

const client = new OpenAI({
  apiKey: apiKey,
  baseURL: "https://api.groq.com/openai/v1",
});



async function main() {
  const response = await client.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      {
        role: "user",
        content: "Explain Artificial Intelligence in simple words.",
      },
    ],
  });

  console.log(response.choices[0].message.content);
}

main().catch(console.error);

