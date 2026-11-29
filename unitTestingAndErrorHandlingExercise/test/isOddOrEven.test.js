import {isOddOrEven} from '../isOddOrEven.js'
import {expect} from 'chai'

describe('tests on odd or even string', ()=> {
    it('test with invalid input should return undifined', ()=> {
        expect(isOddOrEven({'Anton': 25})).to.be.undefined;
        expect(isOddOrEven(['a','3'])).to.be.undefined;
        expect(isOddOrEven(4)).to.be.undefined;
    })

     it('test with valid odd string', ()=> {
        expect(isOddOrEven('Anton')).to.be.equal('odd');
    })

    it('test with valid Even str', ()=> {
        expect(isOddOrEven('Tony')).to.be.equal('even');
        expect(isOddOrEven('')).to.be.equal('even');

    })
})