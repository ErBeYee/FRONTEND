/**
 * array
 * Membuat array dengan
 * 1. []
 * 2. ()
 */

const fruits = ["apel", "anggur", "jeruk"];
const animals = Array("kucing", "ayam", "kebo");

fruits.push("salak"); // nambah ke belakanng
animals.unshift("ikan"); // nambha ke paling depan

fruits.pop() //hapus dari depan
animals.shift() //hapus dari belakang

fruits.forEach((fr) => console.log(fr));
console.log("\n"); //nambha baris baru pakai \n
animals.forEach((anml) => console.log(anml));


const fruitsUpper = fruits.map((fr) => fr.toUpperCase()) // toUpperCase adalah untuk membuat semua hruf menajdi kapital toLowerCase kebalikannya
console.log(fruitsUpper);

const longNmaFruits = fruits.filter((fr) => fr.length > 5)
console.log(longNmaFruits);

const combine = [...animals, ...fruits]
const findItems = combine.find((item) => item === "apel")
console.log(findItems);
console.log(combine.includes("apel"));

