const sum = require('./math');

test('debe sumar 1 + 2 y ser igual a 3', () => {
    const result = sum(1, 2);
    expect(result).toBe(3);
});

test('debe sumar -10 + 5 y ser igual a -5', () => {
    expect(sum(-10, 5)).toBe(-5);
});

test('debe sumar números decimales correctamente', () => {
    expect(sum(1.5, 2.3)).toBeCloseTo(3.8);
});

test('debe retornar un objeto con el resultado y el estado', () => {
    const data = {
        result: sum(10, 5),
        success: true
    };
    expect(data).toEqual({
        result: 15,
        success: true
    });
});

// Ejemplos adicionales
test('ejemplo de not.toBe con suma', () => {
    expect(sum(2, 2)).not.toBe(5);
});

test('ejemplo de toBeTruthy con resultado mayor a 0', () => {
    const resultado = sum(5, 3);
    expect(resultado > 0).toBeTruthy();
});

test('ejemplo de toBeFalsy con comparación incorrecta', () => {
    const resultado = sum(1, 1);
    expect(resultado === 3).toBeFalsy();
});