// const numarr=[12,34,5,6,67,89];
// // for(let i =0;i<numarr.length;i++){
// //     console.log(numarr[i]);
// // }
// for( let i of numarr){
//     console.log(i);
// }
// numarr.forEach((n)=>console.log(n));
// console.log(numarr.filter((n)=>n<15));


// // constructor
// class student {
//   constructor(name, rollno) {
//     this.name = name;     // Assign parameter 'name' to 'this.name'
//     this.rollno = rollno; // Assign parameter 'rollno' to 'this.rollno'
//   }
  
//   display() {
//     console.log(this.name);
//   }
// }

// let s1 = new student("shreya", 25);
// s1.display(); // Output: shreya

// // callback hell 
// getUser(function(user) {
//     getOrders(user.id, function(orders) {
//         getOrderDetails(orders[0].id, function(details) {
//             console.log(details);
//         });
//     });
// });

function getUser(id, callback) {
setTimeout(() => {
if (id <= 0) {
callback(new Error('Invalid id'), null);
return;
}
callback(null, { id, name: 'Asha' });
}, 1000);
}
getUser(-7, (err, user) => {
if (err) return console.error(err.message);
console.log('User:', user.name); // User: Asha
});