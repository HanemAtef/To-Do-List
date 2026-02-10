require("dotenv").config();
const { log } = require("console");
const express=require("express");
const mongoose=require("mongoose")
const app=express();
const port=process.env.PORT||3000;




async function dbconnection(){
try{

const url=process.env.URL;
await mongoose.connect(url);
console.log("connected");
    
}
catch(err){
    console.log(err);
    
}

}
dbconnection();

//import model
const Task=require("./models/Task");
//midlleware
app.use(express.json())
//route create task
app.post('/tasks',async(req,res)=>{

try{

    const {title,isCompleted}= req.body;
    if(!title){
        return res.status(400).json({msg:"missing data"})
    }
    console.log("done");
    const task=await Task.create(
        {
            title,
            isCompleted,
        }
    )
    res.status(201).json({
        msg:"created",
        data:task
    }
    )
    
}
catch(err){
    console.log(err);
    
}

})



//GET /api/tasks

app.get('/tasks',async (req,res)=>{
    try{

const tasks=await Task.find();
res.json(   {
    msg:"tasks retrevied",
    data:tasks
})


    }
    catch(err){
        console.log(err);
        
    }
})




app.listen(port,()=>{
    console.log("serever running"+ port)
})


