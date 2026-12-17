// function solve() {
//     class Figure {
//         constructor(units = 'cm') {
//             this.units = units;
//         }

//         get area() {}

//         changeUnits(unit) {
//             this.units = unit;
//         }

//         toString() {
//             return `Figures units: ${this.units}`;
//         }
//     }

//     class Circle extends Figure {
//         constructor(radius, units) {
//             super(units);
//             this._radius = radius;
//         }

//         get radius() {
//             if (this.units === 'mm') return this._radius * 10;
//             if (this.units === 'm') return this._radius / 100;
//             return this._radius;
//         }

//         get area() {
//             return Math.PI * this.radius * this.radius;
//         }

//         toString() {
//             return `${super.toString()} Area: ${this.area} - radius: ${this.radius}`;
//         }
//     }

//     class Rectangle extends Figure {
//         constructor(width, height, units) {
//             super(units);
//             this._width = width;
//             this._height = height;
//         }

//         get width() {
//             if (this.units === 'mm') return this._width * 10;
//             if (this.units === 'm') return this._width / 100;
//             return this._width;
//         }

//         get height() {
//             if (this.units === 'mm') return this._height * 10;
//             if (this.units === 'm') return this._height / 100;
//             return this._height;
//         }

//         get area() {
//             return this.width * this.height;
//         }

//         toString() {
//             return `${super.toString()} Area: ${this.area} - width: ${this.width}, height: ${this.height}`;
//         }
//     }

//     return {
//         Figure,
//         Circle,
//         Rectangle
//     };
// }

// let classes = solve();

// let Figure = classes.Figure;
// let Circle = classes.Circle;
// let Rectangle = classes.Rectangle;

// let c = new Circle(5);
// console.log(c.area); // 78.53981633974483
// console.log(c.toString()); // Figures units: cm Area: 78.53981633974483 - radius: 5

// let r = new Rectangle(3, 4, 'mm');
// console.log(r.area); // 1200 
// console.log(r.toString()); //Figures units: mm Area: 1200 - width: 30, height: 40

// r.changeUnits('cm');
// console.log(r.area); // 12
// console.log(r.toString()); // Figures units: cm Area: 12 - width: 3, height: 4

// c.changeUnits('mm');
// console.log(c.area); // 7853.981633974483
// console.log(c.toString()) // Figures units: mm Area: 7853.981633974483 - radius: 50


class Temperature{
    constructor(celsius){
        this.celsius = celsius;
    }

    get celsius(){
        return this._celsius;
    }

    set celsius(value){
        if(typeof value !== 'number' || value < -273.15){
            throw new Error("Invalid temperature");
        }
        this._celsius = value;
        
    }

    get fahrenheit(){
        return this._celsius * 1.8 + 32;
    }

    set fahrenheit(value){
        this.celsius = (value - 32) / 1.8
    }
}

let temp = new Temperature(25);
console.log(temp.celsius);    // 25
console.log(temp.fahrenheit); // 77

temp.fahrenheit = 86;         // задейства set fahrenheit(86)
console.log(temp.celsius);    // 30

temp.celsius = -300;  