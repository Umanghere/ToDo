import dotenv from "dotenv"

type config={
    PORT: string,
    NODE_ENV: number,
    API_VERSION: string
}

function loadEnv(){
    dotenv.config();
    console.log(`Environment Variables Loaded Successfully`)
}

loadEnv();

export const config: config={
    PORT: process.env.PORT || "3000",
    NODE_ENV: Number(process.env.NODE_ENV) || 1234,
    API_VERSION: process.env.API_VERSION || 'v1'
}