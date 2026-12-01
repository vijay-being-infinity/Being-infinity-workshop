
var users =[
 {
    "image": "john.jpeg",
    "name": "John Doe",
    "gender": "Male"
},
{
    "image": "jane.jpeg",
    "name": "Jane Doe",
    "gender": "Female"
}
]  

var curid = 0;
function toggleuser(){
    curid = (curid+1) % users.length;

    var userimage = document.getElementById("user-image");
    var username = document.getElementById("user-name");
    var usergender = document.getElementById("user-gender");

    userimage.src = users[curid].image;
    username.textContent = users[curid].name;
    usergender.textContent = users[curid].gender;

}