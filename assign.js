const express =require('express');
//import express library in the code

const app =express();
//create an express application

//middleware to parse JSON
app.use(express.json());

//endpoints (routes)
//HTTP verbs GET, POST, PUT, PATCH, DELETE 

//GET => to fetch the list the tasks 
app.get('/', (req, res) => {
    res.json({message: "Hello World!. Our backend is running."});
}); 

const PORT = 3000;
//port is where the server will listen for requests and run

//starts the server
app. listen(PORT, () => {
    console. log(`server is running on http://localhost:${PORT}`);
}); 

//CRUD operations 
//create, read, update, delete


//POST => to create a task

let tasks = []; //array to store the tasks 
let currentId = 1; //variable to keep track of the current ID
app.post('/tasks', (req, res) => {
    const {taskname, description, completed = false} = req. body;  //get the task from the request body
if (!taskname) {
    return res.status(4000).json({error: "task name is required"});
}});


const newTask = {
    id: currentId + 1,
    taskname,
    description,
    completed :false,
}; 


tasks.push(newTasks); // add the new task to the array
res.status(201).json(newTask); // send the response with the new task
 
{ (error) 
    res.json({error: "internal server error"}); 
}; 


//PUT => to update a task
app.put('/task/:id', (req, res) => {
    const taskId = parseInt(req.params.id); //take the task id from the request parameters 
    const taskIndex = tasks.findIndex((task) => task.id === taskId);
    if (taskIndex === -1) {
        return res.status(404).json({error: "task not found"});
    }
});
