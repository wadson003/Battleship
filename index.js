export function capitalize(str){
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}
    export function reserveString(str){
        return str.split('').reserve().join('');
    }

    export const calculator = {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        divide: (a, b) => (b !== 0 ? a/b : null),
        multiply: (a, b) => a * b,
    };

    export function ceaserCipher(str, shift){
        const shiftChar = (char) => {
            const code = char.charCodeAt(0);
            if(code >= 65 && code <= 90){
                return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65)

            }
            if(code >= 97 && code <= 122){
                return String.fromCharCode(((code - 97 + shift ) % 26 + 26)% 26 + 97 )
            }
            return char;
        };
        return str.split('').map(shiftChar).join('')
    }
    export function analyzeArray(arr){
        if (!arr || arr.length === 0) return null;
        const sum = arr.reduce((acc, curr) => acc + curr, 0);
        return{
            average: sum / arr.length,
            min: Math.min(...arr),
            max: Math.max(...arr),
            length: arr.length,
        };
    }
