

class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    showDetails() {
        console.log(this.name);
        console.log(this.age);
    }
}

const student1 = new Student("Krish", 24);
const student2 = new Student("Rahul", 25);

student1.showDetails();
student2.showDetails();









