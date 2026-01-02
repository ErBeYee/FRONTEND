const user1 = {
  nama: "ucup",
  age: 18,
  addres: "defok",
};

const user2 = new Object();
user2.nama = "ucap";
user2.umur = 17;
user2.addres = "bekasi";

for (const key in user1) {
    console.log(user1[key]);
    
}
