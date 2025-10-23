// var car = {
//     brand:'Skyline GT-R',
//     model: 'R32',
//     year: '1994'
// }

// console.log(car.brand);
// console.log(car.model);
// console.log(car.year);

// car.color = 'Silver';
// delete car.year;

// console.log(car);
// console.log(car.color);

// var person = {
//     name:'John',
//     age:21
// }

// console.log(person.age);
// console.log(person['age']);

// var student = {
//     name:'John',
//     marks:92,
// }

// student.showMarks = function(){
//     alert(this.marks)
// }

// student.showMarks()

// var user = {
//     name:'Ali',
//     address: {city: 'Karachi', zip:72600}
// }

// console.log(user);

// var book = {
//     book1:'english',
//     book2:'urdu',
//     book3:'maths'
// }

// for (var prop in book){
//     console.log(prop, book[prop]);
// }

// var iPhone = {
//     model: 'iPhone 11',
//     color: 'Black',
//     storage: '128 GB',
// }

// var propExists = 'storage' in iPhone
// console.log(propExists);

// var colors = {
//     color1:'red',
//     color2:'green',
//     color3:'blue',
//     color4:'yellow',
//     color5:'cyan'
// }

// var count = 0;
// for(var prop in colors){
//     count++
// }

// console.log(count);

// var arr = []
// for(var prop in colors){
//     arr.push(prop)
// }

// console.log(arr);

// var newColors = {}

// for(var prop in colors){
//     newColors[prop] = colors[prop]
// }

// console.log(newColors);


// var Person = function(name,age){
//     this.name = name
//     this.age = age || 18
//     this.welcome = function(){
//         alert('Welcome '+this.name)
//     }
// }

// var p1 = new Person('Ali',18)
// var p2 = new Person('Ahmed')
// var p3 = new Person('Faizan',38)

// console.log(p1.welcome());

// p1.city = 'Karachi';

// console.log(p1);
// console.log(p2);

// function Address(city, country) {
//     this.city = city;
//     this.country = country;
// }


// function Person(name, age, city, country) {
//     this.name = name;
//     this.age = age;
//     this.address = new Address(city, country)
// }

// var p = new Person('John', 33, 'Karachi', 'Pakistan')

// console.log(p);

// var check = p instanceof Person
// console.log(check);

// function Student(name,age){
//     this.name = name
//     this.age = age
// }

// var stuArr = [
//     new Student('Jack', 22),
//     new Student('Mark', 16)
// ]

// console.log(stuArr[0].name);
// console.log(stuArr[1].age);

// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }

// Person.prototype.greet = function(){
//     alert('Hi!')
// }

// var p1 = new Person('Jack',22)
// var p2 = new Person('John',18)

// console.log(p1.greet===p2.greet);

// Person.prototype.species = 'Human'

// console.log(p1);
// p1.greet = function(){
//     alert('Hello!')
// }
// console.log(p1);

// var check = 'greet' in p1
// console.log(check);

// Person.prototype.eat = function(){}
// Person.prototype.sleep = function(){}

// function Phone(brand, model){
//     this.brand = brand 
//     this.model = model
// }

// Phone.prototype.info = function(){
//     return this.brand+' '+this.model
// }

// var p1 = new Phone('iPhone',11)
// var p2 = new Phone('Samsung','S23')

// console.log(p1.info());

// console.log(p1.info === p2.info);

// console.log(p1.constructor === Phone);

// function Animal(){}

// Animal.prototype.eat = function(){
//     return 'eating'
// }
// Animal.prototype.walk = function(){
//     return 'walking'
// }

// function Cat(){}

// for(var prop in Animal.prototype){
//     if(Animal.prototype.hasOwnProperty(prop)){
//         Cat.prototype[prop] = Animal.prototype[prop]
//     }
// }

// var cat = new Cat()

// console.log(cat.eat());
// console.log(cat.walk());















