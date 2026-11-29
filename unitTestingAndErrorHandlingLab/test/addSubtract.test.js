import {createCalculator} from '../addSubtract.js'
import {expect} from 'chai'


describe('testing featurees for createCalculator()', function(){
    let calc;
    beforeEach(function(){
        calc = createCalculator()
    });

    it('should return zero if noting added or subtracted', () => {
        expect(calc.get()).to.be.equal(0);
    })
    it('should return obg', () => {
        expect(calc).to.be.an('object');
    })
    it('should obj to have keys "add", "subtract", and "get"', () => {
        expect(calc).to.have.keys('add', 'subtract', 'get');
    })
    it('should return 5 when passed 5 in add', () => {
        calc.add(5);
        expect(calc.get()).to.be.equal(5);
    })
    it('should return 5 when passed 5 in add', () => {
        calc.subtract(5);
        expect(calc.get()).to.be.equal(-5);
    })
    it('should return 5 when passed "5" in add like str', () => {
        calc.add('5');
        expect(calc.get()).to.be.equal(5);
    })
    it('should return 5 when passed "5" in subtarct like str', () => {
        calc.subtract('5');
        expect(calc.get()).to.be.equal(-5);
    })
    it('should return 10.2 when passed 10.2 in add like float', () => {
        calc.add('10.2');
        expect(calc.get()).to.be.equal(10.2);
    })
    it('should return 10 when passed add 15 and passed subtract 5', () => {
        calc.add('15');
        calc.subtract(5)
        expect(calc.get()).to.be.equal(10);
    })
    it('should return NaN when invalid data is passed', () => {
        calc.add('z');
        calc.subtract(5)
        expect(calc.get()).to.be.NaN;
    })
    it('should return 0 when try to change value otside func', () => {
        calc.value = 5;
        expect(calc.get()).to.be.equal(0);
    })

})
