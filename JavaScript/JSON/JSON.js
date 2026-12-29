//JSON Example

let person = {
    firstName : "Yuri",
    lastName : "Jimenez",
    age : 22
};

//Nested JSON Example
let person2 = {
    firstName : "Yuri",
    lastName : "Jimenez",
    age : 22,
    hobbies : ["Reading", "Gaming", "Traveling"],

    //NEW JSON Object
    address : {
        street : "123 Main St",
        city : "Anytown",
        state : "CA"
    },

    pets:{
        dog : {
            name : "Buddy",
            breed : "Golden Retriever"
        },

        cat :{
            name : "Whiskers",
            breed : "Siamese"
        }
    }
};

//JSON Array Example
let people = [
    {
        firstName : "Yuri", 
        lastName : "Jimenez",
        age : 22
    },
    {       
        firstName : "Alice",
        lastName : "Smith",
        age : 25
    }
];

//READING JSON DATA
console.log(person["firstName"]); //Yuri
console.log(person2.address.street); //123 Main St
console.log(person2.hobbies[0]); //Reading
console.log(person2.pets.dog.name)

for(let i = 0; i < person2.hobbies.length; i++){
    console.log(person2.hobbies[i]); //Reading, Gaming, Traveling
}

//JSON Stringify Example
let personString = JSON.stringify(person);
console.log(personString);

//JSON Parse Example
let ParsedJson = JSON.parse(personString);
console.log(ParsedJson);

//
for(let i = 0; i < people.length; i++){
    console.log(`Name: ${people[i].firstName} ${people[i].lastName}, Age: ${people[i].age}`);
};