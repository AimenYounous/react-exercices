const personnes = [ 
{ nom: "Rami", age: 33, estMember: true }, 
{ nom: "Fatihi", age: 24, estMember: false }, 
{ nom: "Chakib", age: 45, estMember: true }, 
{ nom: "Mounir", age: 37, estMember: false }, 
];





nomAgés = personnes.filter((per)=>{
    return per.estMember == true
})

console.log(nomAgés)

let nums = [2,5,8,7,3]

let nouvNums=[]

nums.map((num)=>{
    nouvNums.push(num*3)
})
console.log(nouvNums)

const clients = [ 
{ nom: "Rami", montant: 4500 }, 
{ nom: "Karimi", montant: 2300 }, 
{ nom: "Chaouki", montant: 5500 }, 
{ nom: "Ramoun", montant: 7700 }, 
]; 
const totalMontants=clients.reduce(function(total,client){ 
return total+=client.montant 
},0);
console.log("_______________");
const minmontant = clients.reduce(function(min,client){
    console.log("##", min,"##",client.montant)
    return min = (client.montant> min) ?min: client.montant
},clients[0].montant)
console.log(minmontant)

console.log([1,2,3,...[4,5,6]])

let numbers=[10, 20, 30, 40, 50] 
const [a, b,...rest] = numbers; 
console.log(a,b,rest);



function compteur(){ 
    let count=0 
    return function(){ 
        count++ 
        return count 
    } 
} 
let next=compteur()  
console.log(next()) 
console.log(next()) 
console.log(next()) 
console.log(next())
console.log(next())



const inscriptions=[ 
    {id:10,nom:'Rami',filiere:'DEV'}, 
    {id:11,nom:'Kamali',filiere:'DEV'}, 
    {id:12,nom:'Fahmi',filiere:'DEV'}, 
    {id:13,nom:'Chaouki',filiere:'DEV'} 
   ]; 



function ajouterInscription(nomI,filiereI){
    inscriptions.push({id:inscriptions[inscriptions.length-1].id+1,nom:nomI,filiere:filiereI})
}

ajouterInscription("Aimen","DEV")
console.log(inscriptions)


