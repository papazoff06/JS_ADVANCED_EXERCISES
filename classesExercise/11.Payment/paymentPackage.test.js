import {expect} from 'chai';
import {PaymentPackage} from './paymentPackage.js';

describe("PaymentPackage", function() {
    it("check with valid name input", function() {
        let pack1 = new PaymentPackage('Pesho', 19);
        expect(pack1.name).to.be.equal('Pesho')
    });

    it("check with invalid name empty string", function() {
        expect(() => new PaymentPackage('', 19).to.throw('Name must be a non-empty string'))
    });

    it("check with invalid value like string", function() {
        expect(() => new PaymentPackage('Zarko', '7').to.throw('Value must be a non-negative number'))
    });

    it("check name setter with valid value like string", function() {
        expect(() => new PaymentPackage('Zarko', '7')._name.to.be.equal('Zarko'))
    });

    it("check name setter with valid property", function() {
        let name1 = new PaymentPackage('hi', 11);
        name1.name = 'Zarko';
        expect(name1.name).to.be.equal('Zarko');
    });

    it("check name setter with invalid property", function() {
        let name1 = new PaymentPackage('hi', 11);
        
        expect(() => name1.name = ['Zarko']).to.throw('Name must be a non-empty string');
    });

    it("check name setter with invalid property", function() {
        let name1 = new PaymentPackage('hi', 11);
        
        expect(() => name1.name = '').to.throw('Name must be a non-empty string');
    });
    


    it("check name setter with invalid value like number", function() {
        let value = new PaymentPackage('hi', 11);
        expect(() => value.name = 8).to.throw('Name must be a non-empty string');
    });

    it("check value setter with invalid value like number below zero", function() {
        let value1 = new PaymentPackage('hi', 11);
        expect(() => value1.value = -8).to.throw('Value must be a non-negative number');
    });

     it("check value setter with invalid value like string below zero", function() {
        let value1 = new PaymentPackage('hi', 11);
        expect(() => value1.value = 'Tony').to.throw('Value must be a non-negative number');
    });

     it("check value setter with valid", function() {
        let value1 = new PaymentPackage('hi', 11);
        value1.value = 8;
        expect(value1.value).to.be.equal(8);
    });

    it("check value setter with valid edge case", function() {
        let value1 = new PaymentPackage('hi', 11);
        value1.value = 0;
        expect(value1.value).to.be.equal(0);
    });


    it("check VAT setter with valid", function() {
        let vat1 = new PaymentPackage('hi', 11);
        vat1.VAT = 7;
        expect(vat1.VAT).to.be.equal(7);
    });

    it("check VAT setter with valid edgecase 0", function() {
        let vat1 = new PaymentPackage('hi', 11);
        vat1.VAT = 0;
        expect(vat1.VAT).to.be.equal(0);
    });

    it("check VAT setter with invalid value like number below zero", function() {
        let vat2 = new PaymentPackage('hi', 11);
        expect(() => vat2.VAT = -8).to.throw('VAT must be a non-negative number');
    });    

    it("check VAT setter with invalid value like string", function() {
        let vat3 = new PaymentPackage('Lili', 11);
        expect(() => vat3.VAT = '8').to.throw('VAT must be a non-negative number');
    });

    it("check VAT setter with valid input", function() {
        let vat1 = new PaymentPackage('hi', 11);
        expect(vat1.VAT).to.be.equal(20);
        });

    it("check active setter with valid input", function() {
        let active1 = new PaymentPackage('hi', 11);
        expect(active1.active).to.be.equal(true);
        });

        

    it("check active setter with invalid value like non boolean", function() {
        let active1 = new PaymentPackage('Lili', 11);
        expect(() => active1.active = 7).to.throw('Active status must be a boolean');
    });



    it("check toString with active true", function() {
        let test = new PaymentPackage('Tony', 17);
        expect(test.toString()).to.be.equal('Package: Tony\n- Value (excl. VAT): 17\n- Value (VAT 20%): 20.4');
        });

    it("check toString output with active false", function() {
        let test = new PaymentPackage('Tony', 17);
        test.active = false;
        expect(test.toString()).to.be.equal('Package: Tony (inactive)\n- Value (excl. VAT): 17\n- Value (VAT 20%): 20.4');
        });
});
