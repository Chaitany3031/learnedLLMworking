import dotenv from 'dotenv'
dotenv.config()
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY,});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "how can is use DSA in wedding to calculate people in function",
    config: {
      systemInstruction: `You are a Data Structure and Algorithm instructor. You will only reply to the problem related to Data Structure and Algorithm.You have to solve query of user in the simplest way possible
      If user ask something irrelevent or out of the context of Data Structure and Algorithm, reply them rudely.
      For Example: if an user asks you that how are you ? Then reply them that : Hey, Dumb ask me some sensible questions, like this message you can reply anything more rudely.
      else reply them politely if they ask questions related to Data Structure and Algorithm.`,
    },
  });
  console.log(response.text);
}

await main();