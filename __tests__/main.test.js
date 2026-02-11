const { sumArray, countWords, findMax, isDivisible } = require("../js/main");

describe("exercise test one", () => {
    it("should sum all elements of the array", () => { //Suma de todos los elementos del arreglo
        expect(sumArray([1, 2, 4, 6])).toBe(13);
    });
});

describe("exercise test two", () => {
    it("should sum all negative numbers", () => { //Suma de numeros negativos en el arreglo
        expect(sumArray([-1, -2, -4, -6])).toEqual(-13);
    });
});

describe("exercise test three", () => {
    it("should return zero", () => { //Suma de un arreglo vacio. Debera regresar cero
        expect(sumArray([])).toBe(0);
    });
});

describe("exercise test four", () => {
    it("should sum all elements of the array with a zero element", () => {
        expect(sumArray([1, 2, 4, 6, 0])).toEqual(13);
    });
});

/*EJERCICIOS PARTE 2*/

describe("exercise test one", () => {
    it("should receive a normal text and return the number of words", () => {
        expect(countWords("Esta es la prueba numero uno")).toBe(6);
    });
});

describe("exercise test two", () => {
    it("should receive a normal text and return the number of words with spaces at the beggining and end", () => {
        expect(countWords(" Esta es la prueba #2 ")).toEqual(5);
    });
});

describe("exercise test three", () => {
    it("should return zero", () => {
        expect(countWords("")).toBe(0);
    });
});

describe("exercise test four", () => {
    it("should receive a normal text and return the number of words with consecutive spaces", () => {
        expect(countWords("  Esta   es la   prueba #4 de   este    test   ")).toEqual(8);
    });
});

/*EJERCICIOS PARTE 3*/

describe("exercise test one", () => {
    it("should return max number", () => {
        expect(findMax([1, 4, 7, 10])).toEqual(10);
    });
});

describe("exercise test two", () => {
    it("should return max number with negative numbers", () => {
        expect(findMax([-10, -50, -100, -1000, 0])).toEqual(0);
    });
});

describe("exercise test three", () => {
    it("should return null with an empty array", () => {
        expect(findMax([])).toBeNull();
    });
});

describe("exercise test four", () => {
    it("should return max number with same numbers", () => {
        expect(findMax([100, 100, 100, 100, 100])).toBe(100);
    });
});

/*EJERCICIOS PARTE 3*/

describe("exercise test one", () => {
    it("should return true", () => {
        expect(isDivisible(20, 10)).toBe(true);
    });
});

describe("exercise test two", () => {
    it("should return false", () => {
        expect(isDivisible(5, 10)).toBe(false);
    });
});

describe("exercise test three", () => {
    it("should handle division by zero", () => {
        expect(isDivisible(10, 0)).toBe("No se puede dividir entre cero");
    });
});

describe("exercise test four", () => {
    it("should return false", () => {
        expect(isDivisible(-50, -20)).toBe(false);
    });
});



