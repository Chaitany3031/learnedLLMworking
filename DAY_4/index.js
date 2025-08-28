import readlineSync from "readline-sync";

let History = [];

function sum(n, m) {
  return n + m;
}

function prime(n) {
  if (n < 2) return false;
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i == 0) return false;
  }
  return true;
}

async function getCryptoPrice(coin) {
  let response = await fetch(
    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coin}`
  );
  const data = await response.json();
  return data;
}

const sumDeclaration = {
  name: "sum",
  description:
    "This function takes two numbers an input and returns sum of 2 numbers",
  parameters: {
    type: "OBJECT",
    properties: {
      num1: {
        type: "NUMBER",
        description:
          "it will be the first arguement of the sum function example:21",
      },
      num2: {
        type: "NUMBER",
        description:
          "it will be the second arguement of the sum function example:30",
      },required:['num1','num2']
    },
  },
};

const primeDeclaration = {
  name: "prime",
  description:
    "This function checks whether number is prime or not",
  parameters: {
    type: "OBJECT",
    properties: {
      num: {
        type: "NUMBER",
        description:
          "it will be the number to check whether number is prime or not example:21",
      },
      required:['num']
    },
  },
};

const cryptoDeclaration = {
  name: "getCryptoPrice",
  description:
    "This function gives price of crypto",
  parameters: {
    type: "OBJECT",
    properties: {
      coin: {
        type: "STRING",
        description:
          "it will be the crypto name example:bitcoin",
      },
      required:['coin']
    },
  },
};

async function runAgent(userProblem) {
  History.push({
    role: "user",
    parts: [{ text: userProblem }],
  });

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
    config:{
      tools:[{
        functionDeclarations:[cryptoDeclaration,sumDeclaration,primeDeclaration]
      }]
    }
  });

  if(response.functionCalls&&response.functionCalls.length>0){
      
  }else{
    History.push[()]
  }

}

async function main() {
  const userProblem = readlineSync.question("Ask me anything : ");
  await runAgent(userProblem);
  main();
}

main();
