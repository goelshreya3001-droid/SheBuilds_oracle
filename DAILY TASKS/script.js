async function fetchdata(){
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    document.getElementById("result").innerHTML = "";
    let data=await response.json();
    data.map((user)=>{document.getElementById("result").innerHTML +=  user.userId + " " + user.id + " " + user.title + "<br>"});
}

