//  logical operators
// && and binary operator
// || or binary operator
// ! not unary operator

let ispassed = true;
let iscompleted = true;
let iseligible = false;


console.log(ispassed && iscompleted);
console.log(ispassed || iscompleted); 
console.log(!iseligible); 

console.log(ispassed && iseligible); 
console.log(ispassed || iseligible); 
console.log(!ispassed); 
        //  short circuiting
console.log(8 && 0 && 1); 
console.log(8 || 0 || 1); 
console.log(!8); 
console.log(!!8); 