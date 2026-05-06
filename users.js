import db from "./db.js";
import bcrypt from 'bcrypt'

const getAllUsers = (req,res)=>{

    const q="SELECT * FROM users"
    db.query(q,(err,users)=>{

        if (err) return res.status(404).json({Error: err.message});
         res.json({
        message:"All users fetched",
        users:users
        })  

    })






}


export default getAllUsers


//insert data into table users

export const insertUsers= async (req,res)=>{
    const {username,email,password}=req.body

    if(!username || !email || !password) return res.status(400).json({error:`Please fill all the fields`})

   const hashedPassword=await bcrypt.hash(password,10);

   const q="INSERT INTO users(username,email,password) VALUES(?,?,?)";

   db.query(q,[username,email,hashedPassword],(err)=>{
    if(err) return res.status(500).json({error: `error ${err.message}`});
    res.status(201).json({message: `user: ${username } , is registered successfully`})
   });
   




    }



