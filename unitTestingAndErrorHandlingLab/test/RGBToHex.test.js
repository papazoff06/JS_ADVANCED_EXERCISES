import {expect} from 'chai'
import {rgbToHexColor} from '../RGBToHex.js'

describe('rgb to hex testing', function(){
    it('should return undifined if r input is not number', () => { 
        expect(rgbToHexColor('r', 4, 5)).to.be.undefined;
    })
    it('should return undifined if g input is not number', () => { 
        expect(rgbToHexColor(7, '4', 5)).to.be.undefined;
    })
    it('should return undifined if b input is not number', () => { 
        expect(rgbToHexColor(8, 4, {})).to.be.undefined;
    })
    it('should return undifined if some input is < 0', () => { 
        expect(rgbToHexColor(-1, 4, 5)).to.be.undefined;
    })
    it('should return undifined if some input is float number', () => { 
        expect(rgbToHexColor(3, 4.5, 5)).to.be.undefined;
    })
    it('should return undifined if some input > 255', () => { 
        expect(rgbToHexColor(256, 4, 5)).to.be.undefined;
    })
    it('should return right answer when input is ok', () => {
        expect(rgbToHexColor(4, 5, 6)).to.be.equal('#040506')
    })
    it('should return right answer when input is edge case with zeroes', () => {
        expect(rgbToHexColor(0, 0, 0)).to.be.equal('#000000')
    })
    it('should return right answer when input is edge case with limits', () => {
        expect(rgbToHexColor(255, 255, 255)).to.be.equal('#FFFFFF')
    })
})