class Person{
    constructor(name){
        this.name = name;
    }

    sayMyName(){
        return `My nane is ${this.name}!`;
    }
}

module.exports ={
    Person,
}
