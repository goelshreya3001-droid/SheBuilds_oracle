// let response = fetch("https://jsonplaceholder.typicode.com/posts");
// console.log(response);
// response
// .then((res) => res.json())
// .then((data) => console.log(data))
//.then(data)=>data.forEach((res)=>console.log(res.title))
// .catch((err) => console.log(err));
// setTimeout(()=>{
// console.log(response)},3000
// );
let myPromise = new Promise((resolve, reject) => {
    
    resolve("Data fetched");
});

myPromise.then((result) => {
    console.log(result);
});