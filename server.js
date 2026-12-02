const express = require('express')
const app = express()
const port = process.env.PORT || 3000

var users = [
    {
    "id" : 1,
    "image": "john.jpeg",
    "name": "John Doe",
    "gender": "Male"
},
{   
    "id" : 2,
    "image": "jane.jpeg",
    "name": "Jane Doe",
    "gender": "Female"
}
];

function findindex(id){
    for(var i=0; i<users.length; i++){
        if(users[i].id === id) return i;
    }
    return -1;
}

app.get("/api/users", function(req, res){
   return res.json(users);
})

app.get("/api/users/random", function(req, res){
    if(users.length === 0){
        return res.status(404).json({"message": "No users available"});
    }
    
    var randomindex = Math.floor(Math.random() * users.length);
    return res.json(users[randomindex]);
});

app.get("/api/users/:id", function(req, res){
var id = Number(req.params.id);
var index = findindex(id);
if(index === -1){
    return res.status(404).json({"message": "User not found with id " + id});
}
return res.json(users[index]);
});

app.use(express.json())
app.use(express.static("frontend"))

var nextid = 3;
app.post("/api/users", function(req, res){
    if(!req.body.name || !req.body.gender){
        return res.status(400).json({"message": "Name and gender are required"});
    }
    var newuser = {
        "id" : nextid++,
        "name" : req.body.name,
        "gender" : req.body.gender,
        "image" : req.body.image
    }

    users.push(newuser);
    return res.status(201).json({"message" : "user created"});
})

app.patch("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findindex(id);
    if(index === -1){
        return res.status(404).json({"message": "User not found with id " + id});
    }
    if(req.body.name){
        user[index].name = req.body.name;
    }
    if(req.body.gender){
        users[index].gender = req.body.gender;
    }
    if(req.body.image){
        users[index].image = req.body.image;
    }
    return res.status(200).json({"message": "User updated successfully"});
});

app.delete("/api/users/:id", function(req, res){
    var id = Number(req.params.id);
    var index = findindex(id);
    if(index === -1){
        return res.status(404).json({"message": "User not found with id " + id});
    }
    var deleteduser = users[index];
    users.splice(index, 1);
    return res.status(200).json({"message": "User deleted successfully ", "user": deleteduser});
});



app.listen(port, () => {
    console.log('Server is running on port ', port)
})