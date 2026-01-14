export function add(a, b) {
    if (typeof a !== 'number' || typeof b !== 'number') {
        throw new TypeError('add expects two numbers');
    }

    if (Number.isNaN(a) || Number.isNaN(b)) {
        throw new TypeError("add cannot accept NaN values");
    }

    if (a<0 || a>10) {
        throw new RangeError("add expects numbers between 0 and 10");
    }

    if (b<0 || b>10) {
        throw new RangeError("add expects numbers between 0 and 10");
    }

    return a + b;
}

export function divide(a, b) {
    if (typeof a !== "number" || typeof b !== "number") {
        throw new TypeError("Both arguments must be numbers");
    }
    if (Number.isNaN(a) || Number.isNaN(b)) {
        throw new TypeError("Arguments cannot be NaN");
    }
    if (b === 0) {
        throw new RangeError("Division by zero is not allowed");
    }
    return a / b;
}