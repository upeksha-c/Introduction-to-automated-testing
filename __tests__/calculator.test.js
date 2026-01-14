import {add} from '../src/calculator.js';

describe('Add', () => {
    it('Add two numbers', () => {
        expect(add(2,3)).toBe(5);
    });

    it('Add boundary values', () => {
        expect(add(0,10)).toBe(10);
    });

    it('Add not a number to a', () => {
        expect(() => add('a', 4)).toThrow('add expects two numbers')
    });

    it('Add not a number to b', () => {
        expect(() => add(4, 'c')).toThrow('add expects two numbers')
    });

    it('Add NaN for a', () => {
        expect(() => add(NaN, 4)).toThrow('add cannot accept NaN values')
    });

    it('Add NaN for b', () => {
        expect(() => add(4, NaN)).toThrow('add cannot accept NaN values')
    });

    it('Throw an error if input a is less than 0', () => {
        expect(() => add(-1, 5)).toThrow('add expects numbers between 0 and 10')
    });

    it('Throw an error when a is greater than 10', ()=>  {
        expect(() => add(16, 6)).toThrow('add expects numbers between 0 and 10')
    });

    it('Throw an error if b is less than 0', () => {
        expect(() => add(6,-4)).toThrow('add expects numbers between 0 and 10')
    });

    it('Throw an error if b is greater than 10', () => {
        expect(() => add(6,18)).toThrow('add expects numbers between 0 and 10')
    });

})