import { divide } from "../src/calculator.js";

describe('Divide', () => {
    //Positive test cases
    it('divide two valid numbers', () => {
        expect(divide(6, 2)).toBe(3);
    });

    //Negative test cases
    it('divide by not a number', () => {
        expect(() => divide(6, 'a')).toThrow('Both arguments must be numbers');
    });
    it('"a" is not a number', () => {
        expect(() => divide('k', 2)).toThrow('Both arguments must be numbers');
    })

    it('Divide NaN for a', () => {
        expect(() => divide(NaN, 4)).toThrow('Arguments cannot be NaN');
    });    
        
    it('Divide NaN for b', () => {
        expect(() => divide(4, NaN)).toThrow('Arguments cannot be NaN');
    });

    it('Divide by zero', () => {
        expect(() => divide(6,0)).toThrow('Division by zero is not allowed');
    });
    

    
});