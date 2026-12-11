let num =345;
 let str=String(num);
console.log(str.length);
 let sum=0;
for(let i=0;i<str.length;i++){
    sum+=Number(str[i]);
}
console.log(sum);
let reverse="";
for(let i=str.length-1;i>=0;i--){
     reverse+=str[i];
}
console.log(reverse);