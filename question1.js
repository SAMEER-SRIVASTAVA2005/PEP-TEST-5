const express = require("express");
const app = express();

app.use(express.json());
let students =
[
    {id:1 , name:"Amrit",age:21,course:"B.tech"},
    {id:2 , name:"Adii",age:5,course:"ukg"},
]

app.get("/students",(req,resp)=>
{
    resp.json(students);
})

app.post("/students",(req,resp)=>
{
    const {name,age,course} = req.body;
    const newstudent = {id:cureentId++,name,age,course};
    students.push(newstudent);
    resp.status(201).json(newstudent);
})

app.get("/students/:id",(req,resp)=>
{
    const student = students.find(s=>s.id==req.params.id);
    if(!student)return resp.status(404).json({message: "Not Found"});
    resp.json(student);
})

app.put("/student/:id",(req,resp)=>{
    const student = students.find(s=>s.id==req.params.id);
    if(!student)return resp.status(404).json({message: "Not Found"});
    student.name = req.body.name;
    student.age = req.body.age;
    student.course = req.body.course;
    resp.json(student);

})

app.delete("/student/:id",(req,resp)=>
{
    students = students.filter(x=>x.id!=req.params.id);
    resp.json({message: "Successfully Deleted"});
})

app.listen(3000);