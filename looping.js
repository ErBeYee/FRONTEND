/**
 * LOOPING FOR
 *  -niali awa
 *  -niali akhir
 *  -increment/decrement
 */

for (let i = 0; i < 10; i++) {
  console.log(`Loopingan Ke-${i}`);
}

/**
 * LOOPING WHILE
 * - Mengulangi perintah selama kondisi terpenuhi
 * - dicek terlebih dahulu baru dijalan kan
 */

let nilai = 0;
while (nilai < 10) {
  console.log(nilai);
  nilai++;
}

/**
 * LOOPING DO WHILE
 * - Mengulangi perintah selama kondisi terpenuhi
 * - dijalankan dlu baru dicek
 */
let input;
let password = "admin";
do {
  input = prompt("Masukkan PW");
} while (input != password);
