
//practice of class and object in js
// class Student {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }

//     showDetails() {
//         console.log(this.name);
//         console.log(this.age);
//     }
// }

// const student1 = new Student("Krish", 24);
// const student2 = new Student("Rahul", 25);

// student1.showDetails();
// student2.showDetails();



//2. practice of class and object in js

// class Employee {
//     constructor(name, salary) {
//         this.name = name;
//         this.salary = salary;
//     }

//     showSalary() {
//         console.log(this.name + " earns " + this.salary);
//     }
// }

// const emp1 = new Employee("Aman", 30000);

// emp1.showSalary();


//3. 

// class Animal {
//     eat() {
//         console.log("Animal is eating");
//     }
// }

// class Dog extends Animal {
//     bark() {
//         console.log("Dog is barking");
//     }
// }

// const dog = new Dog();

// dog.eat();
// dog.bark();



//4. 

class Animal {
    constructor(name) {
        this.name = name;
    }
}

class Dog extends Animal {
    constructor(name, breed) {
        super(name);
        this.breed = breed;
    }

    showDetails() {
        console.log(this.name, this.breed);
    }
}

const dog = new Dog("Tommy", "Labrador");

dog.showDetails();

//super(name) calls the parent class constructor and initializes the inherited name property.


