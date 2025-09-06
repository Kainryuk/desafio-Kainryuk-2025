import { AbrigoAnimais } from "./abrigo-animais.js";

describe('Abrigo de Animais', () => {
  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(resultado.lista[0]).toBe('Fofo - abrigo');
    expect(resultado.lista[1]).toBe('Rex - pessoa 1');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER', 'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');
    expect(resultado.lista[0]).toBe('Bola - abrigo');
    expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
    expect(resultado.lista[2]).toBe('Mimi - abrigo');
    expect(resultado.lista[3]).toBe('Rex - abrigo');
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // Ajustado: Limite de 3 animais com brinquedos que permitam subsequências
  test('Deve respeitar o limite de 3 animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'LASER,RATO,BOLA,CAIXA,NOVELO', // Subsequência para Bebe (LASER,RATO,BOLA), Rex (RATO,BOLA), Bola (CAIXA,NOVELO)
      'RATO,NOVELO', // Pessoa 2 com menos brinquedos
      'Rex,Bebe,Bola,Fofo'
    );
    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Bebe - pessoa 1');
    expect(resultado.lista).toContain('Bola - pessoa 1');
    expect(resultado.lista).toContain('Fofo - abrigo'); // 4º animal vai para abrigo
    expect(resultado.lista.length).toBe(4);
    expect(resultado.erro).toBeFalsy();
  });

  // Mantido: Loco requer companhia
  test('Deve rejeitar Loco sem companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', // Pessoa 1 tem brinquedos de Loco
      'RATO,NOVELO', // Pessoa 2 não cobre
      'Loco'
    );
    expect(resultado.lista).toContain('Loco - abrigo'); // Sem companhia, vai para abrigo
    expect(resultado.lista.length).toBe(1);
    expect(resultado.erro).toBeFalsy();
  });

  // Ajustado: Gatos com matches simultâneos vão para abrigo
  test('Deve impedir que gatos dividam brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', // Pessoa 1 match Mimi
      'BOLA,LASER', // Pessoa 2 match Fofo
      'Mimi,Fofo'
    );
    expect(resultado.lista).toContain('Mimi - abrigo'); // Ambos têm condições, vai para abrigo
    expect(resultado.lista).toContain('Fofo - abrigo');
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  });

  // Mantido: Brinquedos duplicados
  test('Deve rejeitar brinquedos duplicados', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,RATO,BOLA', // Duplicado
      'RATO,NOVELO',
      'Rex,Fofo'
    );
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  // Mantido: Animais duplicados na ordem
  test('Deve rejeitar animais duplicados na ordem', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,NOVELO',
      'Rex,Rex,Fofo'
    );
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });
});