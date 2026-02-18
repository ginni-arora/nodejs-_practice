// let a = 10
// let c = 5;
// console.log(a+c);

//function statement 
function greet(){
    console.log("welcome ginni")
}
greet(); //ivoke function 

//functions are first class
function loggreeting(fn){
    fn();
}
loggreeting(greet)
/*in JavaScript, functions are first-class citizens because they can be passed, stored, and returned just like other values*/

//function expression 
const fn = function(){
    console.log("function expression")
}
fn();

//use the function expression on the  fly 
//means created instantly and not stored anyywhere /used immediately
loggreeting(function(){
console.log("function expression")
})
// this is called anonymous function

