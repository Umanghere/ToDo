import express from 'express';
import v1Route from './routes/v1/v1routes';
import { config } from './config/server.config';

/**
 * DONOT DELETE THE BELOW app INSTANCE CREATION LINE i.e. const app = express();
 */
const app = express();

let PORT = config.PORT;
let NODE_ENV = config.NODE_ENV;

app.use("/api/v1", v1Route)

console.log(`App File is Running`)
console.log(`The Port is: ${PORT} and NODE_ENV is: ${NODE_ENV}`)

/**
 * DONOT DELETE THE BELOW EXPORT STATEMENT
 */
export default app;
