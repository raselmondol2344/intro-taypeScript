"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function greet(name) {
    return `Hello ${name}`;
}
//console.log(greet("Rasel"));
// coptional parameter
function optional(firstName, lastName, tittle) {
    return `Hello Mr. ${firstName} - ${lastName} your role ${tittle ? tittle : " N/A"}`;
}
// console.log(optional("Rasel", "Mondol", "developer"));
// console.log(optional("Sidddik", "Miah"));
// default parameter
function defaultfun(name = "Joy") {
    return `That boy is ${name}`;
}
console.log(defaultfun("bob"));
console.log(defaultfun());
//# sourceMappingURL=function.js.map