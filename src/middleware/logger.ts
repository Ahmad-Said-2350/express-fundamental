import type { NextFunction, Request, Response } from "express";
import fs from "fs"

const logger = (req: Request, res:Response, next:NextFunction) => {

// console.log('Time:', Date.now());
const log = `\n Method:${req.method} | URL: ${req.url} | Time: ${Date.now()} \n`;

fs.appendFile("logger.txt",log,(error)=>{
console.log(error)
});
next();

};

export default logger;