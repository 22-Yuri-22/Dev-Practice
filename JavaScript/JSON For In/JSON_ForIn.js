let person = {
    firstName:"Dave",
    lastName: "Jimenez",
    age: 20
};

for(let keys in person){
    console.log(`KEYS = ${keys} VALUES = ${person[keys]} `);
}