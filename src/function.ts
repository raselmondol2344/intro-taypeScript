
function greet (name:string) :string{
    return `Hello ${name}`
}
console.log(greet("Rasel"))


// coptional parameter

function optional (firstName:string , lastName:string , tittle?:string):string{
    return `Hello Mr. ${firstName} - ${lastName} your role ${tittle?tittle :" N/A"}`
}

console.log(optional("Rasel", "Mondol" ,"developer"))
console.log(optional("Sidddik", "Miah"))