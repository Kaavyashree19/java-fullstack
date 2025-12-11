class Student {
    constructor(name, dept) {
        this.name = name;
        this.dept = dept;
    }
    display(){
        console.log(`Student: ${this.name}, Dept: ${this.dept}`)
    }
}
const s1 = new Student("Asha", "EEE");
const s2 = new Student("Meera", "ECE");

s1.display();
s2.display();