import React, { useMemo, useState } from "react";

// === CONFIGURACIÓN ===
// Año a mostrar
const YEAR = 2026;

// Utilidades de fechas
const toISO = (d) => d.toISOString().slice(0, 10);
const dateUTC = (y, m, d) => new Date(Date.UTC(y, m - 1, d)); // meses 1-12

// Expande un rango [inicio, fin] (ambos inclusive) a un set de ISO YYYY-MM-DD
const expandRange = (start, end) => {
  const out = [];
  let cur = new Date(start);
  const endD = new Date(end);
  while (cur <= endD) {
    out.push(toISO(cur));
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return out;
};

// Crea un evento de día único
const d = (y, m, day) => toISO(dateUTC(y, m, day));

// Rango cómodo
const r = (y, m1, d1, m2, d2) => [toISO(dateUTC(y, m1, d1)), toISO(dateUTC(y, m2, d2))];

// === DATOS ===
// Notas: Se incluyen matices regionales en la descripción cuando aplica ("según CCAA", "algunos cantones", etc.).
// Las fechas corresponden a 2026.

const DATA = {
  "España": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 7), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 3, 27, 4, 6), label: "Semana Santa (vacaciones escolares)" },
      { range: r(YEAR, 6, 20, 9, 7), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Reyes Magos" },
      { date: d(YEAR, 3, 19), label: "San José (según CCAA)" },
      { date: d(YEAR, 4, 2), label: "Jueves Santo (según CCAA)" },
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua (según CCAA)" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajador" },
      { date: d(YEAR, 6, 24), label: "San Juan (C. Valenciana)" },
      { date: d(YEAR, 7, 25), label: "Santiago Apóstol (algunas CCAA)" },
      { date: d(YEAR, 10, 9), label: "Día de la Comunidad Valenciana" },
      { date: d(YEAR, 10, 12), label: "Fiesta Nacional" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 6), label: "Día de la Constitución" },
      { date: d(YEAR, 12, 8), label: "Inmaculada Concepción" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban (CAT, CVAL, IB)" },
    ],
  },
  "Portugal": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Vacaciones escolares" },
      { range: r(YEAR, 2, 16, 2, 18), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 3, 28, 4, 12), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 13, 9, 10), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 16, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 5), label: "Domingo de Pascua" },
      { date: d(YEAR, 4, 25), label: "Día de la Libertad" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajador" },
      { date: d(YEAR, 6, 4), label: "Corpus Christi" },
      { date: d(YEAR, 6, 10), label: "Día Nacional" },
      { date: d(YEAR, 8, 15), label: "Asunción" },
      { date: d(YEAR, 10, 5), label: "Proclamación de la República" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 1), label: "Restauración de la Independencia" },
      { date: d(YEAR, 12, 8), label: "Inmaculada Concepción" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
    ],
  },
  "Francia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 5), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 21, 3, 9), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 18, 5, 4), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 7, 4, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 17, 11, 1), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 8), label: "Victoria 1945" },
      { date: d(YEAR, 7, 14), label: "Fiesta Nacional" },
      { date: d(YEAR, 8, 15), label: "Asunción" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 11, 11), label: "Armisticio 1918" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
    ],
  },
  "Italia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 7), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 16, 2, 18), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 2, 4, 8), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 1, 6, 2), label: "Puente (vacaciones escolares)" },
      { range: r(YEAR, 6, 11, 9, 6), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 7, 12, 8), label: "Puente Inmaculada (vacaciones escolares)" },
      { range: r(YEAR, 12, 22, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { date: d(YEAR, 4, 5), label: "Domingo de Pascua" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 4, 25), label: "Día de la Liberación" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajador" },
      { date: d(YEAR, 6, 2), label: "Fiesta de la República" },
      { date: d(YEAR, 8, 15), label: "Ferragosto (Asunción)" },
      { date: d(YEAR, 8, 16), label: "Festa del Comerç" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 8), label: "Inmaculada Concepción" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" }
    ],
  },
  "Alemania": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 11), label: "Vacaciones escolares" },
      { range: r(YEAR, 3, 30, 4, 10), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 29, 8, 7), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 5, 10, 17), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 23, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía (BY, BW, ST)" },
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajador" },
      { date: d(YEAR, 6, 4), label: "Corpus Christi (estados católicos)" },
      { date: d(YEAR, 8, 15), label: "Asunción (BY, SL)" },
      { date: d(YEAR, 10, 3), label: "Día de la Unidad Alemana" },
      { date: d(YEAR, 10, 31), label: "Día de la Reforma (Länder protestantes)" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos (BY, BW, NW…)" },
      { date: d(YEAR, 11, 18), label: "Día de Penitencia y Oración (SN)" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Bélgica": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 16, 2, 27), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 6, 4, 17), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 4, 27, 5, 8), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 7, 1, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 26, 11, 6), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 7, 21), label: "Fiesta Nacional" },
      { date: d(YEAR, 8, 15), label: "Asunción" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 11, 11), label: "Armisticio" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
    ],
  },
  "Países Bajos": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Vacaciones escolares" },
      { range: r(YEAR, 2, 16, 2, 27), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 27, 5, 1), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 7, 6, 8, 28), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 12, 10, 23), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 4, 27), label: "Día del Rey" },
      { date: d(YEAR, 5, 14), label: "Ascensión" },
      { date: d(YEAR, 5, 25), label: "Lunes de Pentecostés" },
    ],
  },
  "Austria": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 6), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { date: d(YEAR, 3, 19), label: "San José (algunos Länder)" },
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 5, 14), label: "Ascensión" },
      { date: d(YEAR, 5, 25), label: "Lunes de Pentecostés" },
      { date: d(YEAR, 6, 4), label: "Corpus Christi" },
      { date: d(YEAR, 10, 26), label: "Fiesta Nacional" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 8), label: "Inmaculada" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Suiza": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 5), label: "Vacaciones escolares" },
      { range: r(YEAR, 4, 2, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 4, 20, 5, 1), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 10, 5, 10, 18), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 2), label: "Berchtoldstag" },
      { date: d(YEAR, 1, 6), label: "Reyes (algunos cantones)" },
      { date: d(YEAR, 4, 3), label: "Viernes Santo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajo" },
      { date: d(YEAR, 5, 14), label: "Ascensión" },
      { date: d(YEAR, 5, 25), label: "Lunes de Pentecostés" },
      { date: d(YEAR, 6, 4), label: "Corpus Christi (cantones católicos)" },
      { date: d(YEAR, 8, 1), label: "Fiesta Nacional" },
      { date: d(YEAR, 8, 15), label: "Asunción (cantones católicos)" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 8), label: "Inmaculada (cantones católicos)" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Reino Unido": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 2), label: "Navidad (continuación)" },
      { range: r(YEAR, 3, 30, 4, 10), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 5, 25, 5, 29), label: "Vacaciones escolares" },
      { range: r(YEAR, 7, 22, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 26, 11, 1), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua (ENG, WAL, NI)" },
      { date: d(YEAR, 5, 4), label: "Early May Bank Holiday" },
      { date: d(YEAR, 5, 25), label: "Spring Bank Holiday" },
      { date: d(YEAR, 7, 13), label: "Batalla del Boyne (NI)" },
      { date: d(YEAR, 8, 3), label: "Summer Bank Holiday (SCT)" },
      { date: d(YEAR, 8, 31), label: "Summer Bank Holiday (ENG, WAL, NI)" },
      { date: d(YEAR, 11, 30), label: "San Andrés (SCT)" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 28), label: "Boxing Day (sustitución)" },
    ],
  },
  "Irlanda": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Navidad (continuación)" },
      { range: r(YEAR, 2, 19, 2, 22), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 3, 27, 4, 12), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 7, 1, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 26, 11, 1), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 18, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 2, 2), label: "Santa Brígida" },
      { date: d(YEAR, 3, 17), label: "San Patricio" },
      { date: d(YEAR, 4, 6), label: "Lunes de Pascua" },
      { date: d(YEAR, 5, 4), label: "Early May Bank Holiday" },
      { date: d(YEAR, 6, 1), label: "June Bank Holiday" },
      { date: d(YEAR, 8, 3), label: "Summer Bank Holiday" },
      { date: d(YEAR, 10, 26), label: "October Bank Holiday" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Polonia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 6), label: "Navidad (continuación)" },
      { range: r(YEAR, 2, 16, 2, 20), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 2, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 29, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 23, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua (de Viernes a Lunes)" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 5, 3), label: "Día de la Constitución" },
      { date: d(YEAR, 5, 24), label: "Pentecostés" },
      { date: d(YEAR, 6, 4), label: "Corpus Christi" },
      { date: d(YEAR, 8, 15), label: "Asunción" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 11, 11), label: "Independencia" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "República Checa": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 2), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 1, 30, 1, 30), label: "Vacaciones de semestre" },
      { range: r(YEAR, 7, 1, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 28, 10, 30), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 23, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Restauración de Checoslovaquia" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 5, 8), label: "Día de la Victoria" },
      { date: d(YEAR, 7, 5), label: "Cirilo y Metodio" },
      { date: d(YEAR, 7, 6), label: "Jan Hus" },
      { date: d(YEAR, 9, 28), label: "San Wenceslao" },
      { date: d(YEAR, 10, 28), label: "Fundación del Estado Checoslovaco" },
      { date: d(YEAR, 11, 17), label: "Libertad y Democracia" },
      { range: r(YEAR, 12, 24, 12, 26), label: "Navidad" },
    ],
  },
  "Eslovaquia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 7), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 4, 2, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 7, 1, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 5, 8), label: "Día de la Victoria" },
      { date: d(YEAR, 7, 5), label: "Cirilo y Metodio" },
      { date: d(YEAR, 8, 29), label: "Insurrección Nacional Eslovaca" },
      { date: d(YEAR, 9, 1), label: "Constitución" },
      { date: d(YEAR, 9, 15), label: "Dolores de la Virgen" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 11, 17), label: "Libertad y Democracia" },
      { range: r(YEAR, 12, 24, 12, 26), label: "Navidad" },
    ],
  },
  "Hungría": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 5), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 4, 9, 4, 14), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 6, 15, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 23, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 3, 15), label: "Revolución de 1848" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 8, 20), label: "Día de San Esteban" },
      { date: d(YEAR, 10, 23), label: "Revolución de 1956" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { range: r(YEAR, 12, 25, 12, 26), label: "Navidad" },
    ],
  },
  "Suecia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 6), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 23, 3, 1), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 2, 4, 12), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 12, 8, 16), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 26, 11, 1), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 19, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Fiesta del Trabajo" },
      { date: d(YEAR, 6, 6), label: "Día Nacional" },
      { date: d(YEAR, 6, 20), label: "Midsommar" },
      { date: d(YEAR, 11, 1), label: "Todos los Santos" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Finlandia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 6), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 16, 2, 20), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 2, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 1, 7, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 5, 31, 8, 10), label: "Verano (otras zonas)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Epifanía" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Vappu (Día del Trabajo)" },
      { date: d(YEAR, 6, 20), label: "Midsommar" },
      { date: d(YEAR, 12, 6), label: "Día de la Independencia" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Dinamarca": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 2), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 16, 2, 22), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 3, 30, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 29, 8, 10), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 12, 10, 18), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 8), label: "Día de la Liberación" },
      { date: d(YEAR, 5, 14), label: "Ascensión" },
      { range: r(YEAR, 5, 24, 5, 25), label: "Pentecostés" },
      { date: d(YEAR, 6, 5), label: "Día de la Constitución" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Noruega": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 16, 2, 22), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 3, 30, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 6, 20, 8, 16), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 12, 22, 12, 31), label: "Navidad (vacaciones escolares)" }
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajo" },
      { date: d(YEAR, 5, 17), label: "Día Nacional" },
      { date: d(YEAR, 5, 21), label: "Ascensión" },
      { range: r(YEAR, 5, 31, 6, 1), label: "Pentecostés" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Islandia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 4), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 23, 3, 1), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua (vacaciones escolares)" },
      { range: r(YEAR, 4, 13, 4, 19), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 6, 17, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 19, 10, 25), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 1, 6), label: "Þrettándinn" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajo" },
      { date: d(YEAR, 6, 17), label: "Día Nacional" },
      { date: d(YEAR, 8, 1), label: "Verslunarmannahelgi" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  },
  "Estonia": {
    vacations: [
      { range: r(YEAR, 1, 1, 1, 11), label: "Navidad (vacaciones escolares)" },
      { range: r(YEAR, 2, 23, 3, 1), label: "Invierno (vacaciones escolares)" },
      { range: r(YEAR, 4, 13, 4, 19), label: "Primavera (vacaciones escolares)" },
      { range: r(YEAR, 6, 17, 8, 31), label: "Verano (vacaciones escolares)" },
      { range: r(YEAR, 10, 19, 10, 25), label: "Otoño (vacaciones escolares)" },
      { range: r(YEAR, 12, 21, 12, 31), label: "Navidad (vacaciones escolares)" },
    ],
    holidays: [
      { date: d(YEAR, 1, 1), label: "Año Nuevo" },
      { date: d(YEAR, 2, 24), label: "Día de la Independencia" },
      { range: r(YEAR, 4, 3, 4, 6), label: "Pascua" },
      { date: d(YEAR, 5, 1), label: "Día del Trabajo / Valborg" },
      { date: d(YEAR, 5, 24), label: "Pentecostés" },
      { date: d(YEAR, 8, 20), label: "Restauración de la Independencia" },
      { date: d(YEAR, 12, 25), label: "Navidad" },
      { date: d(YEAR, 12, 26), label: "San Esteban" },
    ],
  }
};

const COUNTRIES = Object.keys(DATA);

// === COMPONENTES UI ===
function Legend() {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Tipo de Festividad</h3>
      <div className="flex items-center gap-3">
        <span className="inline-block h-3 w-3 rounded-sm bg-orange-500"></span>
        <span className="text-sm text-gray-700">Festivo</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="inline-block h-3 w-3 rounded-sm bg-yellow-300 border border-yellow-500"></span>
        <span className="text-sm text-gray-700">Vacaciones escolares</span>
      </div>
    </div>
  );
}

const monthNames = [
  "Enero","Febrero","Marzo","Abril","Mayo","Junio",
  "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
];

const weekNames = ["L","M","X","J","V","S","D"]; // Lunes a Domingo

function buildMonthMatrix(year, monthIndex0) {
  // Devuelve un array de 42 celdas (6 semanas x 7 días) con Date o null
  const first = new Date(Date.UTC(year, monthIndex0, 1));
  const firstWeekday = (first.getUTCDay() + 6) % 7; // L=0 ... D=6
  const daysInMonth = new Date(Date.UTC(year, monthIndex0 + 1, 0)).getUTCDate();
  const cells = Array(42).fill(null);
  let day = 1;
  for (let i = firstWeekday; i < firstWeekday + daysInMonth; i++) {
    cells[i] = new Date(Date.UTC(year, monthIndex0, day++));
  }
  return cells;
}

function useCalendarData(country) {
  return useMemo(() => {
    const cfg = DATA[country];
    const holidays = new Map(); // iso -> [labels]
    const vacations = new Map(); // iso -> [labels]

    // Festivos (día único o por rango)
    cfg.holidays.forEach((h) => {
      if (h.date) {
        const key = h.date;
        holidays.set(key, [...(holidays.get(key) || []), h.label]);
      } else if (h.range) {
        const days = expandRange(h.range[0], h.range[1]);
        days.forEach((iso) => {
          holidays.set(iso, [...(holidays.get(iso) || []), h.label]);
        });
      }
    });

    // Vacaciones por rango
    cfg.vacations.forEach((v) => {
      const days = expandRange(v.range[0], v.range[1]);
      days.forEach((iso) => {
        vacations.set(iso, [...(vacations.get(iso) || []), v.label]);
      });
    });

    return { holidays, vacations };
  }, [country]);
}

function DayCell({ date, holidays, vacations, showHolidays, showVacations }) {
  if (!date) return <div className="h-9" />;
  const iso = toISO(date);
  const isHoliday = holidays.has(iso);
  const isVacation = vacations.has(iso);
  const labels = [
    ...(isHoliday ? holidays.get(iso) : []),
    ...(isVacation ? vacations.get(iso) : []),
  ];

  const visibleHoliday = showHolidays && isHoliday;
  const visibleVacation = showVacations && isVacation;

  const marker = visibleHoliday || visibleVacation;

  return (
    <div className="relative h-9 text-sm text-gray-700 flex items-center justify-center">
      <span className="z-10">{date.getUTCDate()}</span>
      {marker && (
        <div
          className={
            "absolute inset-0 flex items-center justify-center" +
            " " +
            (visibleHoliday && visibleVacation
              ? ""
              : visibleHoliday
              ? ""
              : "")
          }
          title={labels.join(" • ")}
        >
          {/* Fondo circular para el marcador */}
          <span
            className={
              "h-6 w-6 rounded-full opacity-90 " +
              (visibleHoliday && visibleVacation
                ? "bg-gradient-to-br from-orange-500 to-yellow-300 border border-orange-600"
                : visibleHoliday
                ? "bg-orange-500"
                : "bg-yellow-300 border border-yellow-500")
            }
          />
        </div>
      )}
    </div>
  );
}

function MonthCard({ year, monthIndex0, holidays, vacations, showHolidays, showVacations }) {
  const cells = buildMonthMatrix(year, monthIndex0);
  return (
    <div className="rounded-2xl border border-gray-200 shadow-sm p-4 bg-white">
      <h4 className="text-center font-semibold text-gray-800 mb-2">{monthNames[monthIndex0]}</h4>
      <div className="grid grid-cols-7 text-xs text-gray-500 mb-1">
        {weekNames.map((w) => (
          <div key={w} className="h-6 flex items-center justify-center">{w}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((dt, i) => (
          <DayCell
            key={i}
            date={dt}
            holidays={holidays}
            vacations={vacations}
            showHolidays={showHolidays}
            showVacations={showVacations}
          />
        ))}
      </div>
    </div>
  );
}

export default function CalendarFestivosVacaciones() {
  const [country, setCountry] = useState("España");
  const [showHolidays, setShowHolidays] = useState(true);
  const [showVacations, setShowVacations] = useState(true);

  const { holidays, vacations } = useCalendarData(country);

  return (
    <div className="min-h-screen w-full bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Calendario de festivos y vacaciones de mercados emisores</h1>
          <p className="text-sm text-gray-500">Año {YEAR}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-6">
          {/* Panel lateral */}
          <aside className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm h-max">
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Localización</h3>
                <label className="text-xs text-gray-500">País</label>
                <div className="mt-1 relative">
                  <select
                    className="w-full rounded-xl border-gray-300 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-sm p-2"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">Tipo de Festividad</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-orange-600 focus:ring-orange-500"
                      checked={showHolidays}
                      onChange={(e) => setShowHolidays(e.target.checked)}
                    />
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block h-3 w-3 rounded-sm bg-orange-500"></span>
                      Festivo
                    </span>
                  </label>
                  <label className="flex items-center gap-3 text-sm text-gray-700">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-400"
                      checked={showVacations}
                      onChange={(e) => setShowVacations(e.target.checked)}
                    />
                    <span className="inline-flex items-center gap-2">
                      <span className="inline-block h-3 w-3 rounded-sm bg-yellow-300 border border-yellow-500"></span>
                      Vacaciones escolares
                    </span>
                  </label>
                </div>
              </div>

              <Legend />

              <div className="text-xs text-gray-500 pt-2 border-t">* Algunas fechas son regionales (se indica en la etiqueta del día).</div>
            </div>
          </aside>

          {/* Calendario */}
          <main>
            <h2 className="text-xl font-semibold text-gray-900 mb-4">{country} – {YEAR}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <MonthCard
                  key={i}
                  year={YEAR}
                  monthIndex0={i}
                  holidays={holidays}
                  vacations={vacations}
                  showHolidays={showHolidays}
                  showVacations={showVacations}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
