let a=10;
let b=15;
console.log("before swaping")
console.log("a value is:",a,"and b value is:",b)

// let temp=0;

// temp=a;
// a=b;
// b=temp

a=a+b;
b=a-b;
a=a-b;
b=a+b;

console.log("after swaping")
console.log("a value is:",a,"and b value is:",b)