const express = require('express'); 
const app =express();

//middleware to parse JSON
app.use(express.json());

//endpoints (routes) 
//HTTP verbs GET, POST, PUT, PATCH, DELETE

//GET => to fetch the list of todo tasks
//POST => to create a task 
//POST => to login, signup, reset password forget password 


app.get('/', (req, res) => {
    res.json({message: "Hello World!. Our backend is running."});
}); 


app.get('/todo-list', (req, res) => {
        res.json({message: "todo list is here."});
});


const PORT = 3000; 

app. listen(PORT, () => {
    console. log(`server is running on http://localhost:${PORT}`);
}); 