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
                email VARCHAR(255) UNIQUE NOT NULL,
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
    try {
          // res.send(req.body)
    // // console.log(req.body);
// const {name,age,password} = req.body
//     console.log(password)

const {name,email,password,age} = req.body

const result = await pool.query(`
    INSERT INTO users (name,email,password,age) VALUES
    ($1,$2,$3,$4) RETURNING *
    
    `,[name,email,password,age])
    // console.log(result)

    res.status(201).json({
    success:true,
    message:"user created",
    data: result.rows[0],
});


    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

})

app.get("/api/v1/users", async (req: Request, res: Response) => {
try {
    const result = await pool.query(`
    SELECT * FROM users  
    `);
    // console.log(result);
    res.status(200).json({
    success: true,
    message: "Users retrived successfully!",
    data: result.rows,
    });
} catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}
});

app.get("/api/v1/users/:id",async(req:Request, res: Response)=> {

    try {
        const {id} = req.params;
        const result = await pool.query(
    `SELECT * FROM users WHERE id=$1  
    `,[id],
    );
        res.status(200).json({
    success: true,
    message: "single User retrived successfully!",
    data: result.rows[0],
    });

    } catch (error: any) {
    res.status(500).json({
    success: false,
    message: error?.message,
    error: error,
    });
}

})




app.listen(port, () => {
console.log(`Example app listening on port ${port}`)
})