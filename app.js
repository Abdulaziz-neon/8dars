// class Avtobus {
//   constructor(raqam, yonalish, orinlar) {
//     this.raqam = raqam;           
//     this.yonalish = yonalish;     
//     this.orinlar = orinlar;        
//     this.bandOrinlar = 0;          
//   }

//   malumot() {
//     return `Raqam: ${this.raqam}, Yonalish: ${this.yonalish}, 
//     Orinlar: ${this.orinlar}, Band orinlar: ${this.bandOrinlar}`;
//   }

//   orinBandQilish() {
//     if (this.bandOrinlar < this.orinlar) {
//       this.bandOrinlar++;
//       return "Orin muvaffaqiyatli band qilindi.";
//     } else {
//       return "Bosh orin yoq!";
//     }
//   }

//   bandniBekorQilish() {
//     if (this.bandOrinlar > 0) {
//       this.bandOrinlar--;
//       return "Band orin bekor qilindi.";
//     } else {
//       return "Bekor qiladigan orin yoq!";
//     }
//   }
// }


// class AvtobusTizimi {
//   constructor() {
//     this.avtobuslar = [];
//   }

//   qoshish(avtobus) {
//     this.avtobuslar.push(avtobus);
//   }

//   royxat() {
//     return this.avtobuslar.map(a => a.malumot()).join("\n");
//   }

//   yonalishBoyichaQidir(yonalish) {
//     return this.avtobuslar.filter(a => a.yonalish === yonalish);
//   }

//   orinBandQil(raqam) {
//     let avtobus = this.avtobuslar.find(a => a.raqam === raqam);
//     if (avtobus) {
//       return avtobus.orinBandQilish();
//     }
//     return "Avtobus topilmadi!";
//   }

//   bandniBekorQil(raqam) {
//     let avtobus = this.avtobuslar.find(a => a.raqam === raqam);
//     if (avtobus) {
//       return avtobus.bandniBekorQilish();
//     }
//     return "Avtobus topilmadi!";
//   }
// }


// let tizim = new AvtobusTizimi();

// let avtobus1 = new Avtobus(1, "Toshkent - Samarqand", 40);
// let avtobus2 = new Avtobus(2, "Toshkent - Buxoro", 35);

// tizim.qoshish(avtobus1);
// tizim.qoshish(avtobus2);

// console.log(tizim.royxat());

// console.log(tizim.orinBandQil(1));
// console.log(tizim.orinBandQil(1));
// console.log(tizim.bandniBekorQil(1));

// console.log(tizim.yonalishBoyichaQidir("Toshkent - Buxoro"));





/////////////////////////////////////////////////////////



// class Mahsulot {
//   constructor(id, nom, narx, soni) {
//     this.id = id;
//     this.nom = nom;
//     this.narx = narx;
//     this.soni = soni;
//   }

//   malumot() {
//     return `ID: ${this.id}, Nomi: ${this.nom}, Narxi: ${this.narx}, Omborda: ${this.soni}`;
//   }

//   yangilash(qiymat) {
//     this.soni += qiymat;
//     return `Mahsulot miqdori yangilandi: ${this.soni}`;
//   }
// }


// class BuyurtmaElement {
//   constructor(mahsulot, miqdor) {
//     this.mahsulot = mahsulot; 
//     this.miqdor = miqdor;     
//   }

//   narxHisobi() {
//     return this.mahsulot.narx * this.miqdor;
//   }
// }


// class Buyurtma {
//   constructor(id) {
//     this.id = id;
//     this.elementlar = [];
//   }

//   qoshish(element) {
//     this.elementlar.push(element);
//   }

//   umumiySumma() {
//     let jami = 0;
//     for (let el of this.elementlar) {
//       jami += el.narxHisobi();
//     }
//     return jami;
//   }
// }


// class Dokon {
//   constructor() {
//     this.mahsulotlar = [];
//     this.buyurtmalar = [];
//   }

//   mahsulotQoshish(mahsulot) {
//     this.mahsulotlar.push(mahsulot);
//   }

//   mahsulotRoyxati() {
//     return this.mahsulotlar.map(m => m.malumot()).join("\n");
//   }

//   buyurtmaYarat(id) {
//     let b = new Buyurtma(id);
//     this.buyurtmalar.push(b);
//     return b;
//   }
// }


// let dokon = new Dokon();

// let m1 = new Mahsulot(1, "Olma", 5000, 100);
// let m2 = new Mahsulot(2, "Anor", 8000, 50);

// dokon.mahsulotQoshish(m1);
// dokon.mahsulotQoshish(m2);

// console.log("Mahsulotlar:");
// console.log(dokon.mahsulotRoyxati());

// let b1 = dokon.buyurtmaYarat(101);
// b1.qoshish(new BuyurtmaElement(m1, 3));
// b1.qoshish(new BuyurtmaElement(m2, 2));

// console.log("Buyurtma umumiy summa:", b1.umumiySumma());
