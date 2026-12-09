import express, { type Application, type Request, type Response } from "express";
import { Pool } from 'pg';


const app:Application = express()
const port = 5000
app.use(express.json())

const pool = new Pool({
    connectionString: "postgresql://neondb_owner:npg_GpqwZQCI8ht1@ep-dawn-hall-bil1cc8j.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=false&channel_binding=require"
})
// console.log(pool)

const initDb = async()=> {
    try{
        await pool.query(`
                CREATE TABLE IF NOT EXISTS  users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255) NOT NULL,
                password VARCHAR(255) NOT NULL,
                age INT,

                is_active BOOLEAN    DEFAULT true,
                created_at TIMESTAMP DEFAULT now(),
                updated_at TIMESTAMP DEFAULT now()

                );
            `)

        console.log("database connected")


    } catch(error){
        console.log(error);
    }
}

initDb()


app.get('/', (req:Request, res: Response) => {

    // console.log(req)
// res.send("this is root route")
res.status(200).json({
    success:true,
    message:"this is root route",
    author:"Ahmad Said"
})




})

app.post("/api/v1/users",async(req:Request, res: Response)=> {
    // res.send(req.body)
    // // console.log(req.body);
// const {name,age,password} = req.body
//     console.log(password)

const {name,email,password,age} = req.body

const result = await pool.query(`
    
    `)

    res.status(201).json({
    success:true,
    message:"this is test api",
    // data:{name,age}
})






})





app.listen(port, () => {
console.log(`Example app listening on port ${port}`)
})