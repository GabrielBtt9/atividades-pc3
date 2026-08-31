import {conversor} from './conversor.js';

const Conversor = new conversor();

console.log("25° = ",Conversor.celsiusParaFahrenheit(25));
console.log("10 km = ",Conversor.quilometrosParaMilhas(10));
console.log("150 minutos = ",Conversor.minutosParaHoras(150));