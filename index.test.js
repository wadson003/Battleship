import {
    capitalize,
    reserveString,
    calculator,
    ceaserCipher,
    analyzeArray,
} from './index';

test('capitalize premier caractere', () =>{
    expect(capitalize('hello')).toBe('Hello');
});

test('reserveString inverse la chaine', () =>{
    expect(reserveString('hello')).toBe('olleh');
});

test('calculator operations de base', () =>{
    expect(calculator.add(2, 3)).toBe(5);
    expect(calculator.subtract(5,2)).toBe(3);
    expect(calculator.divide(10, 2)).toBe(5);
    expect(calculator.multiply(3, 4)).toBe(12);
})

test('ceaserCipher chiffrement complet', () => {
    expect(ceaserCipher('xyz', 3)).toBe('abc')
    expect(ceaserCipher('HeLLo', 3)).toBe('khOOr')
    expect(ceaserCipher('Hello, World!', 3)).toBe('khoor, zruog!');
});

test('analyseArray analyse le tableau', () =>{
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6,
    });
});