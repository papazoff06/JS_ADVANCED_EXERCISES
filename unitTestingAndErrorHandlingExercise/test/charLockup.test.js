import {lookupChar} from '../charLockup.js'
import { expect } from 'chai'

describe('lockup tests', () => {
    it('test with valid inputs', ()=> {
        let testName = 'Anton'
        expect(lookupChar(testName, testName.length - 1)).to.be.equal('n')
        expect(lookupChar(testName, 0)).to.be.equal('A')
    })

    it('tests with non string value and out of range index', () => {
        expect(lookupChar('Anton', '4')).to.be.undefined;
        expect(lookupChar(['Anton',], 4)).to.be.undefined;
        expect(lookupChar('Pesho', 4.2)).to.be.undefined;
        expect(lookupChar(['Anton',], {'Anton': 6})).to.be.undefined;
    })

    it ('corect type of params but index out of range', () => {
        expect(lookupChar('Anton', 5)).to.be.equal("Incorrect index");
        expect(lookupChar('Anton', 6)).to.be.equal("Incorrect index");
        expect(lookupChar('Anton', -1)).to.be.equal("Incorrect index");
    })

})