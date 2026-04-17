import { quadrado, areaTriangulo, dezporcento } from "../calculadora/novasoperacoes.js"

test("Testar a função quadrado", ()=>{
    // expectativa de retorno 15
    let resultado = quadrado(5)
    expect(resultado).toBe(25)
} )

test("Testar a função areaTriangulo", ()=>{
    // expectativa de retorno 15
    let resultado = areaTriangulo(10, 5)
    expect(resultado).toBe(25)
} ) 

test("Testar a função de dez por cento ", ()=>{
    // expectativa de retorno 15
    let resultado = dezporcento(100)
    expect(resultado).toBe(10)
} )

