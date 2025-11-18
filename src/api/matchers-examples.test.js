

// ===== 1. toBe y not.toBe =====
describe('toBe y not.toBe', () => {
  test('3 ejemplos de toBe - compara valores primitivos', () => {
    // Ejemplo 1: Números
    expect(10).toBe(10);
    
    // Ejemplo 2: Strings
    expect("Hola Mundo").toBe("Hola Mundo");
    
    // Ejemplo 3: Booleanos
    expect(true).toBe(true);
  });

  test('3 ejemplos de not.toBe - verifica desigualdad', () => {
    // Ejemplo 1: Números diferentes
    expect(5 + 3).not.toBe(7);
    
    // Ejemplo 2: Strings diferentes
    expect("JavaScript").not.toBe("Java");
    
    // Ejemplo 3: Booleanos diferentes
    expect(1 === 1).not.toBe(false);
  });

  test('toBe con variables', () => {
    const nombre = "Ana";
    const edad = 25;
    const esEstudiante = true;
    
    expect(nombre).toBe("Ana");
    expect(edad).toBe(25);
    expect(esEstudiante).toBe(true);
  });
});

// ===== 2. toEqual =====
describe('toEqual', () => {
  test('3 ejemplos de toEqual - compara objetos y arrays', () => {
    // Ejemplo 1: Objetos
    const usuario = {
      nombre: "Carlos",
      edad: 30,
      ciudad: "Madrid"
    };
    expect(usuario).toEqual({
      nombre: "Carlos",
      edad: 30,
      ciudad: "Madrid"
    });

    // Ejemplo 2: Arrays
    const frutas = ["manzana", "banana", "naranja"];
    expect(frutas).toEqual(["manzana", "banana", "naranja"]);

    // Ejemplo 3: Objeto complejo
    const empresa = {
      nombre: "Tech Corp",
      empleados: 50,
      departamentos: ["IT", "Ventas", "Marketing"],
      fundacion: 2020
    };
    expect(empresa).toEqual({
      nombre: "Tech Corp",
      empleados: 50,
      departamentos: ["IT", "Ventas", "Marketing"],
      fundacion: 2020
    });
  });

  test('toEqual vs toBe - diferencia importante', () => {
    const obj1 = { valor: 10 };
    const obj2 = { valor: 10 };
    
    // toEqual pasa - compara contenido
    expect(obj1).toEqual(obj2);
    
    // toBe falla - compara referencia en memoria
    // expect(obj1).toBe(obj2); // Esto fallaría
  });

  test('toEqual con arrays anidados', () => {
    const matriz = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ];
    
    expect(matriz).toEqual([
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9]
    ]);
  });
});

// ===== 3. toBeTruthy y toBeFalsy =====
describe('toBeTruthy y toBeFalsy', () => {
  test('3 ejemplos de toBeTruthy - valores que se comportan como true', () => {
    // Ejemplo 1: Números diferentes de 0
    expect(1).toBeTruthy();
    expect(-1).toBeTruthy();
    expect(100).toBeTruthy();

    // Ejemplo 2: Strings no vacíos
    expect("Hola").toBeTruthy();
    expect(" ").toBeTruthy(); // Espacio cuenta como string no vacío
    expect("0").toBeTruthy(); // String "0" es truthy

    // Ejemplo 3: Objetos y arrays
    expect({}).toBeTruthy();
    expect([]).toBeTruthy();
    expect([1, 2, 3]).toBeTruthy();
  });

  test('3 ejemplos de toBeFalsy - valores que se comportan como false', () => {
    // Ejemplo 1: Valores falsos primitivos
    expect(false).toBeFalsy();
    expect(0).toBeFalsy();
    expect("").toBeFalsy();

    // Ejemplo 2: null y undefined
    expect(null).toBeFalsy();
    expect(undefined).toBeFalsy();
    expect(NaN).toBeFalsy();

    // Ejemplo 3: Cero como número y string vacío
    expect(0).toBeFalsy();
    expect(-0).toBeFalsy();
    expect("").toBeFalsy();
  });

  test('Casos especiales de truthy/falsy', () => {
    // Truthy
    expect("false").toBeTruthy(); // String no vacío
    expect([]).toBeTruthy(); // Array vacío
    expect({}).toBeTruthy(); // Objeto vacío
    
    // Falsy
    expect(0).toBeFalsy();
    expect(null).toBeFalsy();
    expect(undefined).toBeFalsy();
  });
});

// ===== EJEMPLOS ADICIONALES =====
describe('Ejemplos prácticos combinados', () => {
  function procesarDatos(entrada) {
    if (!entrada) {
      return { error: "Datos inválidos", success: false };
    }
    
    return {
      datos: entrada.toUpperCase(),
      longitud: entrada.length,
      success: true
    };
  }

  test('Procesamiento de datos con diferentes matchers', () => {
    // Test 1: Entrada válida
    const resultado1 = procesarDatos("hola");
    expect(resultado1.success).toBeTruthy();
    expect(resultado1.datos).toBe("HOLA");
    expect(resultado1.longitud).toBe(4);
    expect(resultado1).toEqual({
      datos: "HOLA",
      longitud: 4,
      success: true
    });

    // Test 2: Entrada vacía
    const resultado2 = procesarDatos("");
    expect(resultado2.success).toBeFalsy();
    expect(resultado2.error).toBe("Datos inválidos");
    expect(resultado2).not.toEqual({
      datos: "HOLA",
      longitud: 4,
      success: true
    });

    // Test 3: Entrada null
    const resultado3 = procesarDatos(null);
    expect(resultado3.success).not.toBeTruthy();
    expect(resultado3.success).toBeFalsy();
  });
});