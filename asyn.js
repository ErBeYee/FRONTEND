function rebusAir() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("rebus air");
    }, 3000);
  });
}

function maskMie() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("masak mie");
    }, 5000);
  });
}

function maknMIe() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("makan mie");
    }, 4000);
  });
}

// rebusAir()
//   .then((outrebus) => {
//     console.log(outrebus);
//     return maskMie();
//   })
//   .then((outmasak) => {
//     console.log(outmasak);
//     return maknMIe;
//   })
//   .then((outmkan) => {
//     console.log(outmkan);
//   })
//   .catch((error) => {
//     console.log(`gagal ${error}`);
//   });

async function buatMie() {
  try {
    const outrebus = await rebusAir();
    console.log(outrebus);

    const outMasak = await maskMie();
    console.log(outMasak);

    const outMkan = await maknMIe();
    console.log(outMkan);
  } catch (error) {
    console.log(`gagal ${error}`);
  }
}
buatMie();
