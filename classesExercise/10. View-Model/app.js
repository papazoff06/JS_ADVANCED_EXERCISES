class Textbox {
    _value;
    _elements;
    _invalidSymbols;

    constructor(selector, rgx){

        this._elements = document.querySelectorAll(selector);
        this._invalidSymbols = rgx;
        this._value = this._elements.length > 0 ? this._elements[0].value : '';


        Array.from(this._elements).forEach((el)=> {
            el.addEventListener('input', () => {
                this.value = el.value; 
            })
        })
    }

    get value(){
        return this._value;
    }

    set value(value){
        this._value = value;
        Array.from(this._elements).forEach((el) => el.value = this.value)
    }

    get elements(){
        return this._elements;
    }
    isValid(){
        return Array.from(this.elements).every((el) => !this._invalidSymbols.test(el.value));
    }
}

let textbox = new Textbox(".textbox",/[^a-zA-Z0-9]/);
let inputs = document.getElementsByClassName('.textbox');

inputs.addEventListener('click', function(){console.log(textbox.value);});
