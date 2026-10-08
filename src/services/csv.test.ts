import { describe, it, expect } from 'vitest';
import { parseCSV, parseCSVRows } from './csv';

describe('parseCSVRows', () => {
  it('separa campos simples', () => {
    expect(parseCSVRows('a,b,c\n1,2,3')).toEqual([
      ['a', 'b', 'c'],
      ['1', '2', '3'],
    ]);
  });

  it('respeta comas dentro de comillas', () => {
    expect(parseCSVRows('"Rappi, Inc.",Bogotá')).toEqual([['Rappi, Inc.', 'Bogotá']]);
  });

  it('convierte las comillas dobles escapadas en una sola', () => {
    expect(parseCSVRows('"Dijo ""hola""",x')).toEqual([['Dijo "hola"', 'x']]);
  });

  it('mantiene los saltos de línea dentro de un campo entre comillas', () => {
    expect(parseCSVRows('"línea 1\nlínea 2",x\ny,z')).toEqual([
      ['línea 1\nlínea 2', 'x'],
      ['y', 'z'],
    ]);
  });

  it('acepta finales de línea CRLF y CR, también dentro de campos', () => {
    expect(parseCSVRows('a,b\r\n"1\r\n2",3\r4,5\r\n')).toEqual([
      ['a', 'b'],
      ['1\n2', '3'],
      ['4', '5'],
    ]);
  });

  it('quita el BOM inicial', () => {
    expect(parseCSVRows('\uFEFFName\nReact')).toEqual([['Name'], ['React']]);
  });

  it('ignora líneas en blanco pero conserva filas con campos vacíos', () => {
    expect(parseCSVRows('a,b\n\n,\n')).toEqual([
      ['a', 'b'],
      ['', ''],
    ]);
  });

  it('devuelve un array vacío para texto vacío', () => {
    expect(parseCSVRows('')).toEqual([]);
  });
});

describe('parseCSV', () => {
  it('indexa cada fila por las cabeceras', () => {
    expect(parseCSV('Name,Proficiency\nInglés,Profesional')).toEqual([
      { Name: 'Inglés', Proficiency: 'Profesional' },
    ]);
  });

  it('rellena con cadena vacía los valores que faltan', () => {
    expect(parseCSV('a,b,c\n1')).toEqual([{ a: '1', b: '', c: '' }]);
  });

  it('recorta espacios en cabeceras y valores', () => {
    expect(parseCSV(' a , b \n 1 , 2 ')).toEqual([{ a: '1', b: '2' }]);
  });

  it('devuelve un array vacío si solo hay cabecera', () => {
    expect(parseCSV('First Name,Last Name')).toEqual([]);
  });
});
