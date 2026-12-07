import { expect } from 'chai';

class StringBuilder {
  constructor(string) {
    if (string !== undefined) {
      StringBuilder._vrfyParam(string);
      this._stringArray = Array.from(string);
    } else {
      this._stringArray = [];
    }
  }

  append(string) {
    StringBuilder._vrfyParam(string);
    for(let i = 0; i < string.length; i++) {
      this._stringArray.push(string[i]);
    }
  }

  prepend(string) {
    StringBuilder._vrfyParam(string);
    for(let i = string.length - 1; i >= 0; i--) {
      this._stringArray.unshift(string[i]);
    }
  }

  insertAt(string, startIndex) {
    StringBuilder._vrfyParam(string);
    this._stringArray.splice(startIndex, 0, ...string);
  }

  remove(startIndex, length) {
    this._stringArray.splice(startIndex, length);
  }

  static _vrfyParam(param) {
    if (typeof param !== 'string') throw new TypeError('Argument must be a string');
  }

  toString() {
    return this._stringArray.join('');
  }
}


// let str = new StringBuilder('hello');
// str.append(', there');
// str.prepend('User, ');
// str.insertAt('woop',5 );
// console.log(str.toString());
// str.remove(6, 3);
// console.log(str.toString());

describe('string Builder', () => {
      it('test constructor with invalid input',  () => {
        expect(() => new StringBuilder(123)).to.throw(TypeError, 'Argument must be a string');
        expect(() => new StringBuilder([5, 5])).to.throw(TypeError, 'Argument must be a string');
        expect(() => new StringBuilder({'anton': 4})).to.throw(TypeError, 'Argument must be a string');
        expect(() => new StringBuilder().to.be.Array)

    });

      it('constructor test with valid string', ()=> {
        let str = new StringBuilder('hello');
        expect(str.toString()).to.be.equal('hello')
      });

      it('constructor test with empty string', ()=> {
        let str = new StringBuilder('');
        expect(str.toString()).to.be.equal('')
      });

    it('test append functionality with valid string',  () => {
        let str = new StringBuilder('hello');
        str.append('hi')
        expect(str.toString()).to.be.equal('hellohi');
    });

    it('test append functionality with invalid string',  () => {
        let str = new StringBuilder('5');
        expect(() => str.append(123)).to.throw(TypeError, 'Argument must be a string');
    });

    it('test prepend functionality with valid string',  () => {
        let str = new StringBuilder('hello');
        str.prepend('say')
        expect(str.toString()).to.be.equal('sayhello');
    });

    it('test prepend functionality with invalid string',  () => {
        let str = new StringBuilder('hello');
        expect(() => str.prepend(5.6)).to.throw(TypeError, 'Argument must be a string');
    });

    it('test insertAt functionality with valid string and index',  () => {
        let str = new StringBuilder('hello');
        str.insertAt('Tony', 5)
        expect(str.toString()).to.be.equal('helloTony');
    });

    it('test insertAt functionality with invalid string',  () => {
        let str = new StringBuilder('hello');
        expect(() => str.insertAt([], 2)).to.throw(TypeError, 'Argument must be a string');
    });

    it('test remove functionality with valid string and index',  () => {
        let str = new StringBuilder('hello');
        str.remove(2, 3)
        expect(str.toString()).to.be.equal('he');
    });

    it('should handle sequential method calls accurately', () => {
            const sb = new StringBuilder('hello');
            sb.append(', there');
            sb.prepend('User, ');
            sb.insertAt('woop', 5);
            sb.remove(6, 3);
            expect(sb.toString()).to.equal('User,w hello, there');
        });
})