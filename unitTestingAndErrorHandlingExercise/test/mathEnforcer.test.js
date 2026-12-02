import { expect } from 'chai';
import {mathEnforcer} from '../mathEnforcer.js';

describe('mathEnforcer', () => {
    it('test add five functionality', () => {
        expect(mathEnforcer.addFive(5)).to.be.equal(10);
        expect(mathEnforcer.addFive(-5)).to.be.equal(0);
        expect(mathEnforcer.addFive(-6.50)).to.be.closeTo(-1.50, 0.01);
        expect(mathEnforcer.addFive([5])).to.be.undefined;
        expect(mathEnforcer.addFive()).to.be.undefined;
    })

    it('test subtractTen functionality', () => {
        expect(mathEnforcer.subtractTen(-10)).to.be.equal(-20);
        expect(mathEnforcer.subtractTen(10)).to.be.equal(0);
        expect(mathEnforcer.subtractTen(20)).to.be.equal(10);
        expect(mathEnforcer.subtractTen(20.50)).to.be.closeTo(10.50, 0.01);
        expect(mathEnforcer.subtractTen(-20.50)).to.be.closeTo(-30.50, 0.01);
        expect(mathEnforcer.subtractTen({"Amigo": 10})).to.be.undefined;
        expect(mathEnforcer.subtractTen('-10')).to.be.undefined;
    })

    it('test sum functionality', () => {
        expect(mathEnforcer.sum(1, 1)).to.be.equal(2);
        expect(mathEnforcer.sum(-1, -1)).to.be.equal(-2);
        expect(mathEnforcer.sum(-1.5, -1.6)).to.be.closeTo(-3.1, 0.01);
        expect(mathEnforcer.sum('1.5', '2.5')).to.be.undefined;
        expect(mathEnforcer.sum('1.5', 4)).to.be.undefined;
        expect(mathEnforcer.sum(6, '2.5')).to.be.undefined;

    })
})