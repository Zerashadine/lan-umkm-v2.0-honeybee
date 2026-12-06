
/* =========================================
   LAN UMKM - APLIKASI UTAMA
========================================= */

const $ = id => document.getElementById(id);

const STORAGE_KEY = "lan_umkm_data_v2";
const ROLE_KEY = "lan_role";
const ADMIN_EMAILS = [
  "arunaradine@gmail.com",
  "dindaoktaviyana161009@gmail.com"
];

// Beberapa browser membatasi Web Storage saat halaman dibuka lewat file://.
// Aplikasi tetap berjalan; penyimpanan persisten dipakai jika diizinkan.
function readStorage(storageName, key) {
  try {
    return window[storageName].getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(storageName, key, value) {
  try {
    window[storageName].setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function removeStorage(storageName, key) {
  try {
    window[storageName].removeItem(key);
  } catch {}
}

const DEFAULT_PRODUCTS = [
  {id:"1",name:"Indomie Goreng Original",price:3500,stock:50,category:"Mie Instant",image:"assets/products/indomie-goreng.jpg"},
  {id:"2",name:"Indomie Goreng Rendang",price:3500,stock:40,category:"Mie Instant",image:"assets/products/indomie-rendang.jpg"},
  {id:"3",name:"Indomie Goreng Aceh",price:3500,stock:35,category:"Mie Instant",image:"assets/products/indomie-aceh.jpg"},
  {id:"4",name:"Indomie Goreng Ayam Geprek",price:3500,stock:30,category:"Mie Instant",image:"assets/products/indomie-geprek.jpg"},
  {id:"5",name:"Indomie Kuah Soto Mie",price:3500,stock:45,category:"Mie Instant",image:"assets/products/indomie-soto-mie.jpg"},
  {id:"6",name:"Indomie Kuah Ayam Bawang",price:3500,stock:40,category:"Mie Instant",image:"assets/products/indomie-ayam-bawang.jpg"},
  {id:"7",name:"Indomie Kuah Kari Ayam",price:3500,stock:35,category:"Mie Instant",image:"assets/products/indomie-kari-ayam.jpg"},
  {id:"8",name:"Mie Sedaap Goreng Original",price:3500,stock:45,category:"Mie Instant",image:"assets/products/sedaap-goreng.jpg"},
  {id:"9",name:"Mie Sedaap Korean Spicy",price:4000,stock:30,category:"Mie Instant",image:"assets/products/sedaap-korean.jpg"},
  {id:"10",name:"Mie Sedaap Ayam Bakar Limau",price:3500,stock:25,category:"Mie Instant",image:"assets/products/sedaap-limau.jpg"},
  {id:"11",name:"Mie Sedaap Kuah Soto",price:3500,stock:40,category:"Mie Instant",image:"assets/products/sedaap-soto.jpg"},
  {id:"12",name:"Mie Sedaap Kuah Ayam Bawang",price:3500,stock:35,category:"Mie Instant",image:"assets/products/sedaap-ayam-bawang.jpg"},
  {id:"13",name:"Mie Sedaap Kuah Kari Spesial",price:3500,stock:30,category:"Mie Instant",image:"assets/products/sedaap-kari-ayam.jpg"},
  {id:"14",name:"Pop Mie Rasa Ayam",price:5500,stock:25,category:"Mie Instant",image:"assets/products/popmie-ayam.jpg"},
  {id:"15",name:"Pop Mie Rasa Baso",price:5500,stock:25,category:"Mie Instant",image:"assets/products/popmie-baso.jpg"},
  {id:"16",name:"Pop Mie Rasa Soto Ayam",price:5500,stock:20,category:"Mie Instant",image:"assets/products/popmie-soto-ayam.jpg"},
  {id:"17",name:"Pop Mie Rasa Kari Ayam",price:5500,stock:20,category:"Mie Instant",image:"assets/products/popmie-kari-ayam.jpg"},
  {id:"18",name:"Pop Mie Pedas Dower",price:6000,stock:20,category:"Mie Instant",image:"assets/products/popmie-pedas-dower.jpg"},
  {id:"drink-7",name:"Aqua Botol 600 ml",price:3000,stock:60,category:"Minuman",image:"assets/products/aqua-600.jpg"},
  {id:"drink-8",name:"Aqua Botol 1500 ml",price:6500,stock:30,category:"Minuman",image:"assets/products/aqua-1500.jpg"},
  {id:"drink-9",name:"Le Minerale 600 ml",price:3000,stock:50,category:"Minuman",image:"assets/products/leminerale-600.jpg"},
  {id:"drink-10",name:"Teh Botol Sosro 330 ml",price:4000,stock:40,category:"Minuman",image:"assets/products/tehbotol-330.jpg"},
  {id:"drink-11",name:"Teh Pucuk Harum 350 ml",price:3500,stock:45,category:"Minuman",image:"assets/products/tehpucuk-350.jpg"},
  {id:"drink-12",name:"Fruit Tea Apple 350 ml",price:4000,stock:35,category:"Minuman",image:"assets/products/fruittea-apple.jpg"},
  {id:"drink-13",name:"Fruit Tea Blackcurrant 350 ml",price:4000,stock:35,category:"Minuman",image:"assets/products/fruittea-blackcurrant.jpg"},
  {id:"drink-14",name:"Frestea Jasmine 350 ml",price:4000,stock:35,category:"Minuman",image:"assets/products/frestea-jasmine.jpg"},
  {id:"drink-15",name:"Ultramilk Cokelat 250 ml",price:6500,stock:30,category:"Minuman",image:"assets/products/ultramilk-cokelat.jpg"},
  {id:"drink-16",name:"Ultramilk Strawberry 250 ml",price:6500,stock:30,category:"Minuman",image:"assets/products/ultramilk-strawberry.jpg"},
  {id:"drink-17",name:"Cimory Yogurt Original 240 ml",price:8000,stock:25,category:"Minuman",image:"assets/products/cimory-original.jpg"},
  {id:"drink-18",name:"Cimory Yogurt Blueberry 240 ml",price:8000,stock:25,category:"Minuman",image:"assets/products/cimory-blueberry.jpg"},
  {id:"drink-19",name:"Pocari Sweat 350 ml",price:7000,stock:30,category:"Minuman",image:"assets/products/pocarisweat-350.jpg"},
  {id:"drink-20",name:"Golda Coffee Dolce Latte 200 ml",price:4500,stock:40,category:"Minuman",image:"assets/products/golda-coffee.jpg"},
  {id:"drink-21",name:"Good Day Cappuccino 250 ml",price:7500,stock:25,category:"Minuman",image:"assets/products/goodday-botol.jpg"},
  {id:"drink-22",name:"Coca-Cola 390 ml",price:6000,stock:20,category:"Minuman",image:"assets/products/cocacola-390.jpg"},
  {id:"drink-23",name:"Sprite 390 ml",price:6000,stock:20,category:"Minuman",image:"assets/products/sprite-390.jpg"},
  {id:"drink-24",name:"Fanta Strawberry 390 ml",price:6000,stock:20,category:"Minuman",image:"assets/products/fanta-strawberry.jpg"},
  {id:"drink-25",name:"NutriBoost Strawberry 300 ml",price:7500,stock:20,category:"Minuman",image:"assets/products/nutriboost.jpg"},
  {id:"drink-26",name:"Teh Kotak Sosro 200 ml",price:3500,stock:30,category:"Minuman",image:"assets/products/tehkotak-200.jpg"}
];

const PREVIOUS_DEFAULT_PRODUCTS = DEFAULT_PRODUCTS.slice();

DEFAULT_PRODUCTS.push(
  {id:"27",name:"Chitato Sapi Panggang 68g",price:11000,stock:25,category:"Cemilan",image:"assets/products/chitato-sapipanggang.jpg"},
  {id:"28",name:"Chiki Balls Sapi Panggang 55g",price:7000,stock:30,category:"Cemilan",image:"assets/products/chikiballs-sapi.jpg"},
  {id:"29",name:"Chiki Balls Ayam 55g",price:7000,stock:30,category:"Cemilan",image:"assets/products/chikiballs-ayam.jpg"},
  {id:"30",name:"Lays Rumput Laut 68g",price:11500,stock:20,category:"Cemilan",image:"assets/products/lays-rumputlaut.jpg"},
  {id:"31",name:"Qtela Singkong Balado 60g",price:7500,stock:25,category:"Cemilan",image:"assets/products/qtela-balado.jpg"},
  {id:"32",name:"Taro Net Seaweed 65g",price:7000,stock:30,category:"Cemilan",image:"assets/products/taro-net.jpg"},
  {id:"33",name:"Kusuka Singkong Original 60g",price:7500,stock:25,category:"Cemilan",image:"assets/products/kusuka-original.jpg"},
  {id:"34",name:"Oreo Regular 119g",price:10000,stock:25,category:"Cemilan",image:"assets/products/oreo-reg.jpg"},
  {id:"35",name:"Beng Beng Multipack",price:9000,stock:30,category:"Cemilan",image:"assets/products/bengbeng-multipack.jpg"},
  {id:"36",name:"Nabati Wafer Richeese 145g",price:9500,stock:25,category:"Cemilan",image:"assets/products/nabati-richeese.jpg"},
  {id:"37",name:"SilverQueen Milk Chocolate 62g",price:14500,stock:15,category:"Cemilan",image:"assets/products/silverqueen-62.jpg"},
  {id:"38",name:"Yupi Gummy Bear Bungkus 40g",price:6000,stock:35,category:"Cemilan",image:"assets/products/yupi-gummybear.jpg"},
  {id:"39",name:"Yupi Burger Bungkus 40g",price:6000,stock:35,category:"Cemilan",image:"assets/products/yupi-burger.jpg"},
  {id:"40",name:"Yupi Fruity Cocktail 40g",price:6000,stock:30,category:"Cemilan",image:"assets/products/yupi-fruity.jpg"},
  {id:"41",name:"Yupi Neon Stix 40g",price:6000,stock:30,category:"Cemilan",image:"assets/products/yupi-neonstix.jpg"},
  {id:"42",name:"Permen Kopiko Kantong 120g",price:7000,stock:40,category:"Cemilan",image:"assets/products/permen-kopiko.jpg"},
  {id:"43",name:"Permen Relaxa Mint 125g",price:7000,stock:40,category:"Cemilan",image:"assets/products/permen-relaxa.jpg"},
  {id:"44",name:"Permen Super Zuper Bungkus",price:5000,stock:45,category:"Cemilan",image:"assets/products/permen-superzuper.jpg"},
  {id:"45",name:"Permen Kis Mint/Fruit Bungkus",price:5000,stock:40,category:"Cemilan",image:"assets/products/permen-kis.jpg"},
  {id:"46",name:"Mentos Roll",price:5500,stock:35,category:"Cemilan",image:"assets/products/mentos-roll.jpg"}
);

const PREVIOUS_SNACK_CATALOG = DEFAULT_PRODUCTS.slice();

DEFAULT_PRODUCTS.push(
  {id:"47",name:"Good Day Moccacino Sachet",price:2500,stock:50,category:"Minuman Sachet",image:"assets/products/goodday-mocca.jpg"},
  {id:"48",name:"Good Day Coolin Sachet",price:2500,stock:40,category:"Minuman Sachet",image:"assets/products/goodday-coolin.jpg"},
  {id:"49",name:"Kopi Kapal Api Special Mix",price:2000,stock:60,category:"Minuman Sachet",image:"assets/products/kapalapi-mix.jpg"},
  {id:"50",name:"Indocafe Coffeemix 3in1",price:2000,stock:50,category:"Minuman Sachet",image:"assets/products/indocafe-mix.jpg"},
  {id:"51",name:"Torabika Cappuccino",price:2500,stock:45,category:"Minuman Sachet",image:"assets/products/torabika-cappuccino.jpg"},
  {id:"52",name:"Luwak White Coffee",price:2500,stock:40,category:"Minuman Sachet",image:"assets/products/luwak-whitecoffee.jpg"},
  {id:"53",name:"Nescafe Classic Sachet",price:2500,stock:35,category:"Minuman Sachet",image:"assets/products/nescafe-classic.jpg"},
  {id:"54",name:"Chocolatos Drink Cokelat",price:2500,stock:35,category:"Minuman Sachet",image:"assets/products/chocolatos-cokelat.jpg"},
  {id:"55",name:"Chocolatos Drink Matcha",price:2500,stock:35,category:"Minuman Sachet",image:"assets/products/chocolatos-matcha.jpg"},
  {id:"56",name:"Dancow Vanilla Sachet",price:4500,stock:30,category:"Minuman Sachet",image:"assets/products/dancow-vanilla.jpg"},
  {id:"57",name:"Dancow Cokelat Sachet",price:4500,stock:30,category:"Minuman Sachet",image:"assets/products/dancow-cokelat.jpg"},
  {id:"58",name:"Frisian Flag Putih Sachet",price:2000,stock:40,category:"Minuman Sachet",image:"assets/products/frisianflag-putih.jpg"},
  {id:"59",name:"Frisian Flag Cokelat Sachet",price:2000,stock:40,category:"Minuman Sachet",image:"assets/products/frisianflag-cokelat.jpg"},
  {id:"60",name:"Milo Active-Go Sachet",price:3500,stock:35,category:"Minuman Sachet",image:"assets/products/milo-sachet.jpg"},
  {id:"61",name:"Energen Cereal Sachet",price:3000,stock:40,category:"Minuman Sachet",image:"assets/products/energen-sachet.jpg"}
);

const PREVIOUS_SACHET_CATALOG = DEFAULT_PRODUCTS.slice();

DEFAULT_PRODUCTS.push(
  {id:"62",name:"Beras Premium 5 Kg",price:75000,stock:20,category:"Bahan Pokok",image:"assets/products/beras-5kg.jpg"},
  {id:"63",name:"Beras Medium 5 Kg",price:65000,stock:25,category:"Bahan Pokok",image:"assets/products/beras-medium-5kg.webp"},
  {id:"64",name:"Telur Ayam Negeri (Per Butir)",price:2500,stock:100,category:"Bahan Pokok",image:"assets/products/telur-butir.jpg"},
  {id:"65",name:"Minyak Goreng Bimoli 2L",price:38000,stock:25,category:"Bahan Pokok",image:"assets/products/minyak-bimoli-2l.jpg"},
  {id:"66",name:"Minyak Goreng Sania 2L",price:36000,stock:25,category:"Bahan Pokok",image:"assets/products/minyak-sania-2l.jpg"},
  {id:"67",name:"Minyak Goreng Filma 1L",price:18500,stock:30,category:"Bahan Pokok",image:"assets/products/minyak-filma-1l.jpg"},
  {id:"68",name:"Minyak Goreng Minyak Kita 1L",price:16000,stock:40,category:"Bahan Pokok",image:"assets/products/minyak-minyakkita.jpg"},
  {id:"69",name:"Gula Pasir Putih 1 Kg",price:17500,stock:35,category:"Bahan Pokok",image:"assets/products/gula-pasir-1kg.jpg"},
  {id:"70",name:"Gula Merah / Gula Jawa",price:7000,stock:20,category:"Bahan Pokok",image:"assets/products/gula-merah.jpg"},
  {id:"71",name:"Garam Halus Cap Kapal 250g",price:3500,stock:40,category:"Bahan Pokok",image:"assets/products/garam-halus.jpg"},
  {id:"72",name:"Garam Kasar Bungkus",price:3000,stock:30,category:"Bahan Pokok",image:"assets/products/garam-kasar.jpg"},
  {id:"73",name:"Penyedap Rasa Sasa 250g",price:7500,stock:30,category:"Bahan Pokok",image:"assets/products/sasa-250g.jpg"},
  {id:"74",name:"Kaldu Royco Ayam Renceng",price:5500,stock:35,category:"Bahan Pokok",image:"assets/products/royco-ayam.jpg"},
  {id:"75",name:"Kaldu Royco Sapi Renceng",price:5500,stock:35,category:"Bahan Pokok",image:"assets/products/royco-sapi.jpg"},
  {id:"76",name:"Merica Bubuk Ladaku Pack",price:6000,stock:30,category:"Bahan Pokok",image:"assets/products/ladaku-bubuk.jpg"},
  {id:"77",name:"Ketumbar Bubuk Desaku",price:2500,stock:25,category:"Bahan Pokok",image:"assets/products/desaku-ketumbar.jpg"},
  {id:"78",name:"Bumbu Instan Desaku",price:6000,stock:25,category:"Bahan Pokok",image:"assets/products/bumbu-desaku.jpg"},
  {id:"79",name:"Kecap Manis Bango 550ml",price:22000,stock:25,category:"Bahan Pokok",image:"assets/products/kecap-bango-550.jpg"},
  {id:"80",name:"Kecap Manis ABC 520ml",price:19000,stock:25,category:"Bahan Pokok",image:"assets/products/kecap-abc-520.jpg"},
  {id:"81",name:"Saus Sambal ABC 335ml",price:16500,stock:20,category:"Bahan Pokok",image:"assets/products/saussambal-abc.jpg"},
  {id:"82",name:"Saus Tomat ABC 335ml",price:15000,stock:20,category:"Bahan Pokok",image:"assets/products/saustomat-abc.jpg"},
  {id:"83",name:"Sarden Kaleng Kecil",price:11000,stock:30,category:"Bahan Pokok",image:"assets/products/sarden-kecil.jpg"},
  {id:"84",name:"Tepung Terigu Segitiga Biru 1Kg",price:13000,stock:25,category:"Bahan Pokok",image:"assets/products/terigu-segitigabiru.jpg"},
  {id:"85",name:"Tepung Beras Rose Brand 500g",price:8500,stock:25,category:"Bahan Pokok",image:"assets/products/tepungberas-rosebrand.jpg"}
);

const PREVIOUS_BAHAN_CATALOG = DEFAULT_PRODUCTS.slice();

DEFAULT_PRODUCTS.push(
  {id:"86",name:"Minyak Kayu Putih Cap Lang 60ml",price:22000,stock:25,category:"Obat & Perawatan",image:"assets/products/kayuputih-caplang.webp"},
  {id:"87",name:"Minyak Tawon CC 30ml",price:35000,stock:15,category:"Obat & Perawatan",image:"assets/products/minyak-tawon.jpg"},
  {id:"88",name:"Tolak Angin Cair (Sachet)",price:4000,stock:50,category:"Obat & Perawatan",image:"assets/products/tolak-angin.jpg"},
  {id:"89",name:"Entrostop Tablet (Strip)",price:5000,stock:30,category:"Obat & Perawatan",image:"assets/products/entrostop.jpg"},
  {id:"90",name:"Promag Tablet (Strip)",price:9000,stock:30,category:"Obat & Perawatan",image:"assets/products/promag.jpg"},
  {id:"91",name:"Polysilane Tablet",price:11000,stock:20,category:"Obat & Perawatan",image:"assets/products/polysilane.jpg"},
  {id:"92",name:"Bodrex Tablet (Strip)",price:4000,stock:40,category:"Obat & Perawatan",image:"assets/products/bodrex.jpg"},
  {id:"93",name:"Panadol Extra (Strip)",price:12000,stock:25,category:"Obat & Perawatan",image:"assets/products/panadol.webp"},
  {id:"94",name:"Hansaplast Plaster Kain",price:7500,stock:35,category:"Obat & Perawatan",image:"assets/products/hansaplast.webp"},
  {id:"95",name:"Koyo Cabe / Salonpas",price:6000,stock:40,category:"Obat & Perawatan",image:"assets/products/koyocabe.jpg"},
  {id:"96",name:"Betadine Antiseptik 15ml",price:20000,stock:20,category:"Obat & Perawatan",image:"assets/products/betadine.jpg"},
  {id:"97",name:"Baygon Semprot 600ml",price:38000,stock:15,category:"Obat & Perawatan",image:"assets/products/baygon.jpg"},
  {id:"98",name:"Cotton Buds Pembersih Telinga",price:6000,stock:25,category:"Obat & Perawatan",image:"assets/products/cottonbuds.jpg"},
  {id:"99",name:"Kapas Selection 50g",price:10000,stock:25,category:"Obat & Perawatan",image:"assets/products/kapas-selection.jpg"},
  {id:"100",name:"Vicks Inhaler",price:18000,stock:20,category:"Obat & Perawatan",image:"assets/products/vicks-inhaler.jpg"},
  {id:"101",name:"Pembalut Softex Daun Sirih",price:16000,stock:25,category:"Obat & Perawatan",image:"assets/products/softex-daunsirih.jpg"},
  {id:"102",name:"Pembalut Charm Safe Night 35cm",price:18000,stock:20,category:"Obat & Perawatan",image:"assets/products/charm-night.jpg"},
  {id:"103",name:"Sabun Muka Shinzui 100ml",price:19000,stock:20,category:"Obat & Perawatan",image:"assets/products/shinzui-facewash.jpg"},
  {id:"104",name:"Ponds Men Facial Wash 100ml",price:27000,stock:20,category:"Obat & Perawatan",image:"assets/products/pondsmen-bright.jpg"},
  {id:"105",name:"Garnier Men Acno Fight 100ml",price:28000,stock:20,category:"Obat & Perawatan",image:"assets/products/garniermen-acno.jpg"},
  {id:"106",name:"Glow & Lovely Cream 20g",price:14000,stock:25,category:"Obat & Perawatan",image:"assets/products/glowandlovely.jpg"},
  {id:"107",name:"Pasta Gigi Pepsodent 120g",price:13000,stock:30,category:"Obat & Perawatan",image:"assets/products/pepsodent-120g.jpg"},
  {id:"108",name:"Sikat Gigi Pepsodent Isi 3",price:15000,stock:25,category:"Obat & Perawatan",image:"assets/products/sikatgigi-isi3.jpg"},
  {id:"109",name:"Shampo Sunsilk Black Shine 160ml",price:21000,stock:25,category:"Obat & Perawatan",image:"assets/products/sunsilk-160ml.jpg"},
  {id:"110",name:"Shampo Pantene 160ml",price:26000,stock:20,category:"Obat & Perawatan",image:"assets/products/pantene-160ml.jpg"},
  {id:"111",name:"Sabun Batang Lifebuoy 75g",price:4500,stock:40,category:"Obat & Perawatan",image:"assets/products/lifebuoy-batang.jpg"},
  {id:"112",name:"Sabun Cair Biore Guard 250ml",price:19000,stock:25,category:"Obat & Perawatan",image:"assets/products/biore-pouch.jpg"},
  {id:"113",name:"Citra Hand & Body Lotion 230ml",price:24000,stock:20,category:"Obat & Perawatan",image:"assets/products/citra-lotion.jpg"},
  {id:"114",name:"Deodorant Roll-On Rexona",price:18000,stock:25,category:"Obat & Perawatan",image:"assets/products/rexona-deodorant.jpg"},
  {id:"115",name:"Cussons Baby Powder 200g",price:12000,stock:20,category:"Obat & Perawatan",image:"assets/products/cussons-powder.jpg"}
);

const DEFAULT_PRODUCT_IMAGE = "assets/products/default-product.svg";
function defaultData() {
  return {
    products: DEFAULT_PRODUCTS.map(p => ({...p})),
    orders: [],
    settings: {
      storeName: "Toko Nana Yana",
      storeNote: "",
      cashier: "Admin",
      dark: false,
      background: "pastel-1",
      music: "drop-dead",
      musicMuted: true
    }
  };
}

function loadData() {
  try {
    const saved = readStorage("localStorage", STORAGE_KEY);
    if (!saved) return defaultData();

    const data = JSON.parse(saved);
    const legacyDemoNames = ["Aqua 600 ml", "Indomie Goreng", "Susu Ultra Milk", "Roti Tawar", "Sabun Mandi", "Es Krim", "Telur per butir", "Beras 1 kg", "Minyak Goreng 1 Liter", "Gula 1 kg"];
    const isLegacyDemo = Array.isArray(data.products) &&
      data.products.length === legacyDemoNames.length &&
      data.products.every((product, index) => product.id === String(index + 1) && product.name === legacyDemoNames[index]);
    const isLegacyNoodleCatalog = Array.isArray(data.products) &&
      data.products.length === 18 &&
      data.products.every((product, index) => product.id === DEFAULT_PRODUCTS[index].id && product.name === DEFAULT_PRODUCTS[index].name);
    const isPreviousImageCatalog = Array.isArray(data.products) &&
      data.products.length === PREVIOUS_DEFAULT_PRODUCTS.length &&
      data.products.every((product, index) => product.id === PREVIOUS_DEFAULT_PRODUCTS[index].id && product.name === PREVIOUS_DEFAULT_PRODUCTS[index].name);
    const isPreviousSnackCatalog = Array.isArray(data.products) &&
      data.products.length === PREVIOUS_SNACK_CATALOG.length &&
      data.products.every((product, index) => product.id === PREVIOUS_SNACK_CATALOG[index].id && product.name === PREVIOUS_SNACK_CATALOG[index].name);
    const isPreviousSachetCatalog = Array.isArray(data.products) &&
      data.products.length === PREVIOUS_SACHET_CATALOG.length &&
      data.products.every((product, index) => product.id === PREVIOUS_SACHET_CATALOG[index].id && product.name === PREVIOUS_SACHET_CATALOG[index].name);
    const isPreviousBahanCatalog = Array.isArray(data.products) &&
      data.products.length === PREVIOUS_BAHAN_CATALOG.length &&
      data.products.every((product, index) => product.id === PREVIOUS_BAHAN_CATALOG[index].id && product.name === PREVIOUS_BAHAN_CATALOG[index].name);
    return {
      ...defaultData(),
      ...data,
      products: isLegacyDemo
        ? DEFAULT_PRODUCTS.map(product => ({...product}))
        : isLegacyNoodleCatalog
          ? DEFAULT_PRODUCTS.map(product => {
              const savedProduct = data.products.find(item => item.id === product.id);
              return savedProduct ? {...product, ...savedProduct, image: savedProduct.image || product.image} : {...product};
            })
          : isPreviousImageCatalog
            ? DEFAULT_PRODUCTS.map((product, index) => ({...product, ...data.products[index], image: product.image}))
            : isPreviousSnackCatalog
              ? DEFAULT_PRODUCTS.map((product, index) => ({...product, ...(data.products[index] || {}), image: product.image}))
              : isPreviousSachetCatalog
                ? DEFAULT_PRODUCTS.map((product, index) => ({...product, ...(data.products[index] || {}), image: product.image}))
                : isPreviousBahanCatalog
                  ? DEFAULT_PRODUCTS.map((product, index) => ({...product, ...(data.products[index] || {}), image: product.image}))
          : (data.products || defaultData().products),
      settings: {
        ...defaultData().settings,
        ...(data.settings || {})
      }
    };
  } catch {
    return defaultData();
  }
}

let appData = loadData();
let cart = {};
let currentRole = readStorage("sessionStorage", ROLE_KEY) ||
  new URLSearchParams(location.search).get("role") || "";
let currentOrderId = "";
let activeCategory = "Semua";
let showAllProducts = false;
let visibleProductLimit = 20;
let qrScanner = null;

// Pilihan unggulan berdasarkan produk yang umum dibeli; urutannya bisa
// disesuaikan nanti dengan data penjualan toko yang sebenarnya.
const POPULAR_PRODUCT_IDS = {
  "Mie Instant": ["1", "8", "6", "14", "16"],
  "Minuman": ["drink-7", "drink-11", "drink-10", "drink-19", "drink-22"],
  "Minuman Sachet": ["49", "50", "47", "51", "60"],
  "Cemilan": ["34", "35", "38", "42", "27"],
  "Bahan Pokok": ["64", "68", "69", "79", "74"],
  "Obat & Perawatan": ["86", "88", "90", "92", "111"]
};
const POPULAR_CATEGORY_ORDER = Object.keys(POPULAR_PRODUCT_IDS);

// Daftar 3 lagu instrumen (urutan pertama menjadi lagu default)
const musicList = {
  "drop-dead": "assets/music/drop-dead.mp3",
  "stay": "assets/music/stay.mp3",
  "birds-of-a-feather": "assets/music/birds-of-a-feather.mp3"
};
const MUSIC_TRACKS = musicList;
let currentTrack = readStorage("localStorage", "selectedMusic") || "drop-dead";
const MUSIC_PREFERENCE_KEY = "lan_music_playback";
const MUSIC_TIME_KEY = "currentTime";
const LEGACY_MUSIC_TIME_KEY = "lan_music_time";

function persistMusicState(playing) {
  writeStorage("localStorage", "selectedMusic", currentTrack);
  writeStorage("localStorage", "musicPlaying", String(playing));
  writeStorage("localStorage", MUSIC_PREFERENCE_KEY, playing ? "playing" : "paused");
}

function restoreMusicPosition(audio) {
  const restore = () => {
    const position = Number(readStorage("localStorage", MUSIC_TIME_KEY) ?? readStorage("localStorage", LEGACY_MUSIC_TIME_KEY));
    if (position > 0 && Number.isFinite(audio.duration)) audio.currentTime = position % audio.duration;
  };
  if (audio.readyState) restore();
  else audio.addEventListener("loadedmetadata", restore, {once:true});
  if (!audio.dataset.timeTracking) {
    audio.dataset.timeTracking = "true";
    let lastSavedAt = 0;
    const savePosition = () => {
      const now = Date.now();
      if (now - lastSavedAt < 3000 && audio.currentTime > 0) return;
      lastSavedAt = now;
      writeStorage("localStorage", MUSIC_TIME_KEY, String(audio.currentTime));
      writeStorage("localStorage", LEGACY_MUSIC_TIME_KEY, String(audio.currentTime));
    };
    audio.addEventListener("timeupdate", savePosition);
    audio.addEventListener("pause", savePosition);
    window.addEventListener("pagehide", savePosition);
  }
}

function playMusicFile(audio, trackId) {
  const source = MUSIC_TRACKS[trackId];
  if (!source) return Promise.reject(new Error(`Pilihan lagu tidak dikenal: ${trackId}`));
  audio.src = source;
  audio.load();
  restoreMusicPosition(audio);
  return audio.play();
}

function isMusicEnabled() {
  const state = readStorage("localStorage", "musicPlaying");
  if (state !== null) return state === "true";
  const preference = readStorage("localStorage", MUSIC_PREFERENCE_KEY);
  if (preference === "paused") return false;
  if (preference === "playing") return true;
  return appData.settings.musicMuted === false;
}

function bindMusicErrorReporting(audio = $("bg-audio")) {
  if (!audio || audio.dataset.errorReportingBound) return;
  audio.dataset.errorReportingBound = "true";
  audio.addEventListener("error", () => {
    const code = audio.error?.code;
    let path = audio.currentSrc || audio.src || audio.querySelector("source")?.src || "";
    try { path = new URL(path, location.href).pathname; } catch {}
    const status = code === 4
      ? `Format audio atau jalur tidak didukung: ${path}`
      : `Gagal memuat audio (${code || "error"}): ${path}`;
    updateMusicUI(false, status);
  });
}

function updateMusicUI(isPlaying, status = "") {
  const loginButton = $("loginMusicToggle");
  const settingsButton = $("musicToggle");
  const quickButton = $("quickMusicToggle");
  if (loginButton) {
    loginButton.textContent = isPlaying ? "⏸ Jeda musik latar" : "▶ Putar musik latar";
    loginButton.setAttribute("aria-label", isPlaying ? "Jeda musik latar" : "Putar musik latar");
  }
  if (settingsButton) settingsButton.textContent = isPlaying ? "⏸ Jeda musik" : "▶ Putar musik";
  if (quickButton) {
    quickButton.textContent = isPlaying ? "♫" : "♫";
    quickButton.title = isPlaying ? "Jeda musik" : "Putar musik";
    quickButton.setAttribute("aria-label", quickButton.title);
    quickButton.classList.toggle("is-playing", isPlaying);
  }
  if ($("loginMusicStatus")) $("loginMusicStatus").textContent = status;
  if ($("musicStatus")) $("musicStatus").textContent = status;
}

async function startBackgroundMusic(userInitiated = false) {
  const audio = $("bg-audio");
  if (!audio) return false;
  if (!userInitiated && !isMusicEnabled()) return false;
  const selected = MUSIC_TRACKS[currentTrack]
    ? currentTrack
    : (MUSIC_TRACKS[appData.settings.music] ? appData.settings.music : "drop-dead");
  currentTrack = selected;
  appData.settings.music = selected;
  audio.volume = 0.32;
  bindMusicErrorReporting(audio);
  if (userInitiated) persistMusicState(true);
  try {
    await playMusicFile(audio, MUSIC_TRACKS[selected] ? selected : "drop-dead");
    persistMusicState(true);
    appData.settings.musicMuted = false;
    saveData();
    updateMusicUI(true, "Musik sedang diputar");
    return true;
  } catch (error) {
    persistMusicState(false);
    appData.settings.musicMuted = true;
    saveData();
    const status = error?.name === "NotAllowedError"
      ? "Browser menahan pemutaran. Ketuk tombol Putar musik untuk mencoba lagi."
      : `Musik gagal diputar (${error?.name || "error"}). Periksa file MP3 di assets/music.`;
    updateMusicUI(false, status);
    return false;
  }
}

function toggleBackgroundMusic() {
  const audio = $("bg-audio");
  if (!audio) return;
  if (audio.paused) {
    void startBackgroundMusic(true);
    return;
  }
  audio.pause();
  appData.settings.musicMuted = true;
  persistMusicState(false);
  writeStorage("localStorage", MUSIC_TIME_KEY, String(audio.currentTime));
  saveData();
  updateMusicUI(false, "Musik dijeda");
}

function saveData() {
  writeStorage("localStorage", STORAGE_KEY, JSON.stringify(appData));
}

function formatMoney(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(number) || 0).replace(/\u00a0/g, " ");
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

function isDashboard() {
  return location.pathname.toLowerCase().endsWith("dashboard.html");
}

/* =========================================
   LOGIN
========================================= */

function initLogin() {
  const customerForm = $("customerLoginForm");
  const adminForm = $("adminLoginForm");

  if (!customerForm || !adminForm) return;

  const tabs = document.querySelectorAll(".role-tab");
  document.body.classList.toggle("dark", Boolean(appData.settings.dark));
  currentTrack = MUSIC_TRACKS[readStorage("localStorage", "selectedMusic")]
    ? readStorage("localStorage", "selectedMusic")
    : (MUSIC_TRACKS[appData.settings.music] ? appData.settings.music : "drop-dead");
  const loginAudio = $("bg-audio");
  if (loginAudio) {
    loginAudio.preload = "none";
    loginAudio.volume = 0.32;
    loginAudio.src = MUSIC_TRACKS[currentTrack];
    bindMusicErrorReporting(loginAudio);
  }
  updateMusicUI(false, isMusicEnabled()
    ? "Ketuk tombol Putar musik latar untuk memulai."
    : "Musik dijeda.");
  $("loginMusicToggle")?.addEventListener("click", toggleBackgroundMusic);
  const slides = [...document.querySelectorAll(".login-slideshow .slide")];
  const dots = [...document.querySelectorAll(".slide-dots i")];
  if (slides.length > 1) {
    let activeSlide = 0;
    setInterval(() => {
      slides[activeSlide].classList.remove("active");
      dots[activeSlide]?.classList.remove("active");
      activeSlide = (activeSlide + 1) % slides.length;
      slides[activeSlide].classList.add("active");
      dots[activeSlide]?.classList.add("active");
    }, 10000);
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const admin = tab.dataset.role === "admin";

      customerForm.hidden = admin;
      adminForm.hidden = !admin;

      $("loginFeedback").textContent = "";
    });
  });

  if (new URLSearchParams(location.search).get("access") === "admin") {
    document.querySelector('[data-role="admin"]')?.click();
    $("loginFeedback").textContent = window.supabaseClient
      ? "Sesi Admin berakhir. Silakan login kembali."
      : "Login Admin memerlukan URL dan publishable key Supabase.";
  }

  customerForm.addEventListener("submit", event => {
    event.preventDefault();

    currentRole = "customer";
    writeStorage("sessionStorage", ROLE_KEY, currentRole);

    location.href = "dashboard.html?role=customer";
  });

  adminForm.addEventListener("submit", async event => {
    event.preventDefault();

    const email = $("adminEmail").value.trim();
    const password = $("adminPassword").value;
    const feedback = $("loginFeedback");

    if (!ADMIN_EMAILS.includes(email.toLowerCase())) {
      feedback.textContent = "Email ini tidak terdaftar sebagai Admin.";
      return;
    }

    if (!window.supabaseClient) {
      feedback.textContent =
        "Supabase belum dikonfigurasi. Periksa supabase-config.js.";
      return;
    }

    feedback.textContent = "Memeriksa akun admin...";

    try {
      const { data, error } =
        await window.supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (error) throw error;

      const { data: profile, error: profileError } =
        await window.supabaseClient
          .from("profiles")
          .select("role")
          .eq("id", data.user.id)
          .single();

      if (profileError) throw profileError;

      if (profile.role !== "admin") {
        await window.supabaseClient.auth.signOut();
        throw new Error("Akun bukan Admin.");
      }

      currentRole = "admin";
      sessionStorage.setItem("lan_role", "admin");

      location.href = "dashboard.html";

    } catch (error) {
      feedback.textContent =
        error.message || "Login gagal. Periksa akun dan password.";
    }
  });
}

/* =========================================
   WAKTU WIB
========================================= */

function updateClock() {
  const clock = $("liveClock");
  if (!clock) return;

  clock.textContent =
    new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(new Date()).replaceAll(".", ":") + " WIB";
}

/* =========================================
   PENGATURAN TEMA
========================================= */

function applySettings() {
  document.body.classList.toggle(
    "dark",
    Boolean(appData.settings.dark)
  );

  document.querySelectorAll("[data-theme]").forEach(button => {
    const active = button.dataset.theme === (appData.settings.dark ? "dark" : "light");
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  const backgrounds = {
    "pastel-1": "linear-gradient(135deg,#fff6ec 0%,#e9faff 52%,#eef1ff 100%)",
    "pastel-2": "linear-gradient(135deg,#e5f8ff 0%,#f4eaff 52%,#ffe9f0 100%)",
    "pastel-3": "linear-gradient(135deg,#f8e8f5 0%,#e5f3ff 52%,#fff3dd 100%)",
    "shop-1": "linear-gradient(135deg,#fff6ec 0%,#e9faff 52%,#eef1ff 100%)",
    "shop-2": "linear-gradient(135deg,#fff6ec 0%,#e9faff 52%,#eef1ff 100%)"
  };
  const shopHeaders = {
    "shop-1": "assets/toko-1.jpeg",
    "shop-2": "assets/toko-2.jpeg"
  };
  const background = backgrounds[appData.settings.background] || backgrounds["pastel-1"];
  const selectedHeader = shopHeaders[appData.settings.background] || shopHeaders["shop-1"];
  const header = `url("${selectedHeader.replace("assets/", "")}"), url("${selectedHeader}")`;
  document.documentElement.style.setProperty("--page-gradient", background);
  document.documentElement.style.setProperty("--header-image", header);
  document.querySelectorAll("[data-background]").forEach(button => {
    const active = button.dataset.background === (appData.settings.background || "pastel-1");
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if ($("headerStoreName")) {
    $("headerStoreName").textContent =
      appData.settings.storeName;
  }

  updateTodayTotal();
}

function updateTodayTotal() {
  if (!$("todayTotal")) return;
  if (currentRole !== "admin") {
    const selectedTotal = Object.entries(cart).reduce((sum, [id, quantity]) => {
      const product = appData.products.find(item => item.id === id);
      return sum + (product ? product.price * quantity : 0);
    }, 0);
    $("todayTotal").textContent = formatMoney(selectedTotal);
    const label = document.querySelector(".summary-label");
    if (label) label.textContent = "Total Belanja Dipilih";
    return;
  }
  const label = document.querySelector(".summary-label");
  if (label) label.textContent = "Total Transaksi Hari Ini";

  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta"
  }).format(new Date());

  const total = appData.orders
    .filter(order => {
      if (order.status !== "PAID") return false;

      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Jakarta"
      }).format(new Date(order.paidAt || order.createdAt)) === today;
    })
    .reduce((sum, order) => sum + order.total, 0);

  $("todayTotal").textContent = formatMoney(total);
}

/* =========================================
   KATALOG PRODUK
========================================= */

function renderProducts() {
  const container = $("productList");
  if (!container) return;

  const keyword = ($("searchInput")?.value || "")
    .toLowerCase()
    .trim();
  const products = appData.products.filter(product => {
    const categoryMatch =
      activeCategory === "Semua" ||
      product.category === activeCategory;

    const searchMatch =
      `${product.name} ${product.category}`.toLowerCase().includes(keyword);

    return categoryMatch && searchMatch;
  });

  if (!products.length) {
    container.classList.remove("popular-view");
    container.innerHTML =
      '<p class="empty-state">Barang tidak ditemukan.</p>';
    syncProductViewButton();
    return;
  }

  const renderCard = product => `
    <article class="product-card">

      <div class="product-image">
        <img src="${safeText(product.image || DEFAULT_PRODUCT_IMAGE)}" alt="${safeText(product.name)}" onerror="this.onerror=null;this.src='${DEFAULT_PRODUCT_IMAGE}'">
      </div>

      <div class="product-info">

        <span class="product-cat-badge">${safeText(product.category)}</span>
        <strong>${safeText(product.name)}</strong>

        <span class="product-price">${formatMoney(product.price)}</span>

        <div class="product-footer">
          <small>${safeText(product.stock)} tersedia</small>
          <button class="add-btn" data-add="${safeText(product.id)}" ${product.stock <= 0 ? "disabled" : ""} aria-label="Tambah ${safeText(product.name)}">+</button>
        </div>

      </div>

    </article>
  `;

  const popularView = !showAllProducts && !keyword;
  container.classList.toggle("popular-view", popularView);

  if (popularView) {
    const categories = activeCategory === "Semua"
      ? POPULAR_CATEGORY_ORDER.filter(category => appData.products.some(product => product.category === category))
      : [activeCategory];

    container.innerHTML = categories.map(category => {
      const categoryProducts = appData.products.filter(product => product.category === category);
      const byId = new Map(categoryProducts.map(product => [String(product.id), product]));
      const pinned = (POPULAR_PRODUCT_IDS[category] || [])
        .map(id => byId.get(id))
        .filter(Boolean);
      const selected = [...pinned];
      const selectedIds = new Set(selected.map(product => String(product.id)));
      const fill = categoryProducts
        .filter(product => !selectedIds.has(String(product.id)))
        .sort((a, b) => Number(b.stock) - Number(a.stock));

      for (const product of fill) {
        if (selected.length >= 5) break;
        selected.push(product);
      }

      return `
        <section class="popular-category">
          <div class="popular-category-heading">
            <h3>${safeText(category)}</h3>
            <span>5 pilihan populer</span>
          </div>
          <div class="popular-product-grid">${selected.slice(0, 5).map(renderCard).join("")}</div>
        </section>
      `;
    }).join("");
  } else {
    const visibleProducts = products.slice(0, visibleProductLimit);
    const remaining = products.length - visibleProducts.length;
    container.innerHTML = visibleProducts.map(renderCard).join("");
    if (remaining > 0) {
      container.insertAdjacentHTML("beforeend", `
        <button class="load-more-products" id="loadMoreProducts" type="button">
          <span>Lihat selengkapnya</span>
          <small>${Math.min(20, remaining)} produk lagi</small>
        </button>
      `);
      $("loadMoreProducts").addEventListener("click", () => {
        visibleProductLimit += 20;
        renderProducts();
      });
    }
  }

  container.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => {
      addToCart(button.dataset.add);
    });
  });

  syncProductViewButton();
}

function syncProductViewButton() {
  const button = $("showAllBtn");
  if (button) {
    button.textContent = showAllProducts ? "Produk Populer ↑" : "Lihat Semua ›";
    button.setAttribute("aria-label", showAllProducts ? "Kembali ke produk populer" : "Lihat semua produk");
  }

  const title = $("productSectionTitle");
  const subtitle = $("productSectionSubtitle");
  if (title) {
    title.textContent = showAllProducts
      ? "Semua Produk"
      : activeCategory === "Semua" ? "Produk Populer" : `Populer: ${activeCategory}`;
  }
  if (subtitle) {
    subtitle.textContent = showAllProducts
      ? `Menampilkan hingga 20 produk${activeCategory === "Semua" ? " per tahap" : ` · ${activeCategory}`}`
      : activeCategory === "Semua"
        ? "5 pilihan populer dari setiap kategori"
        : "5 pilihan populer di kategori ini";
  }
}

/* =========================================
   FILTER KATEGORI
========================================= */

function initCategories() {
  document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      visibleProductLimit = 20;

      document.querySelectorAll("[data-category]").forEach(item => {
        item.classList.toggle("active", item === button);
      });

      renderProducts();
    });
  });

  $("showAllBtn")?.addEventListener("click", () => {
    showAllProducts = !showAllProducts;
    activeCategory = "Semua";
    visibleProductLimit = 20;

    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.category === "Semua"
      );
    });

    if ($("searchInput")) $("searchInput").value = "";
    renderProducts();
  });

  $("searchInput")?.addEventListener("input", () => {
    const hasKeyword = Boolean($("searchInput").value.trim());
    showAllProducts = hasKeyword;
    visibleProductLimit = 20;
    renderProducts();
  });

  $("clearSearch")?.addEventListener("click", () => {
    if ($("searchInput")) $("searchInput").value = "";
    showAllProducts = false;
    visibleProductLimit = 20;
    renderProducts();
  });
}

/* =========================================
   KERANJANG
========================================= */

function addToCart(id) {
  const product = appData.products.find(p => p.id === id);

  if (!product || product.stock <= 0) return;

  const quantity = cart[id] || 0;

  if (quantity >= product.stock) {
    alert("Stok barang tidak mencukupi.");
    return;
  }

  cart[id] = quantity + 1;

  renderCart();
}

function renderCart() {
  const container = $("cartItems");
  if (!container) return;

  const entries = Object.entries(cart)
    .filter(([, quantity]) => quantity > 0);

  let total = 0;
  let count = 0;

  entries.forEach(([id, quantity]) => {
    const product = appData.products.find(p => p.id === id);

    if (product) {
      total += product.price * quantity;
      count += quantity;
    }
  });

  if (!entries.length) {
    container.innerHTML =
      '<p class="empty-state">Keranjang masih kosong.</p>';
  } else {
    container.innerHTML = entries.map(([id, quantity]) => {
      const product = appData.products.find(p => p.id === id);

      if (!product) return "";

      return `
        <div class="cart-row">

          <div>
            <strong>${safeText(product.name)}</strong>
            <br>
            <span class="muted">
              ${formatMoney(product.price)} × ${quantity}
            </span>
          </div>

          <div class="qty-controls">

            <button data-dec="${id}">−</button>

            <b>${quantity}</b>

            <button data-inc="${id}">+</button>

          </div>

        </div>
      `;
    }).join("");
  }

  container.querySelectorAll("[data-dec]").forEach(button => {
    button.onclick = () => {
      const id = button.dataset.dec;

      cart[id]--;

      if (cart[id] <= 0) delete cart[id];

      renderCart();
    };
  });

  container.querySelectorAll("[data-inc]").forEach(button => {
    button.onclick = () => addToCart(button.dataset.inc);
  });

  $("cartTotal").textContent = formatMoney(total);
  $("cartCount").textContent = count + " barang dipilih";
  updateTodayTotal();
}

/* =========================================
   MEMBUAT TRANSAKSI
========================================= */

function createOrder() {
  const buyer = $("buyerName").value.trim();

  const entries = Object.entries(cart)
    .filter(([, quantity]) => quantity > 0);

  if (!entries.length) {
    alert("Keranjang masih kosong.");
    return;
  }

  if (!buyer) {
    alert("Silakan isi nama pembeli terlebih dahulu.");
    $("buyerName").focus();
    return;
  }

  const items = entries.map(([id, quantity]) => {
    const product = appData.products.find(p => p.id === id);

    return {
      productId: id,
      name: product.name,
      price: product.price,
      qty: quantity,
      subtotal: product.price * quantity
    };
  });

  for (const item of items) {
    const product = appData.products.find(
      p => p.id === item.productId
    );

    if (!product || product.stock < item.qty) {
      alert("Stok " + item.name + " tidak mencukupi.");
      return;
    }
  }

  const total = items.reduce(
    (sum, item) => sum + item.subtotal, 0
  );

  const paidInput = Number($("paidAmount").value) || 0;

  if (paidInput > 0 && paidInput < total) {
    alert("Uang pembayaran masih kurang.");
    return;
  }

  const dateCode = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta"
  }).format(new Date()).replaceAll("-", "");

  const order = {
    id: "LAN-" + dateCode + "-" +
      Math.random().toString(36).substring(2, 8).toUpperCase(),

    buyer,
    items,
    total,
    paid: paidInput || total,
    change: Math.max(0, (paidInput || total) - total),
    status: "PENDING",
    createdAt: new Date().toISOString()
  };

  appData.orders.push(order);
  saveData();

  currentOrderId = order.id;
  cart = {};

  renderCart();
  showPaymentQR(order);
}

/* =========================================
   QR TRANSAKSI
========================================= */

function showPaymentQR(order) {
  const qrContainer = $("qrCode");
  qrContainer.innerHTML = "";

  const qrData = JSON.stringify({
    app: "LAN UMKM",
    orderId: order.id,
    total: order.total
  });

  if (window.QRCode) {
    new QRCode(qrContainer, {
      text: qrData,
      width: 210,
      height: 210,
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    qrContainer.textContent = "QR tidak dapat dimuat.";
  }

  $("qrOrderId").textContent = order.id;
  $("qrAmount").textContent = formatMoney(order.total);

  $("paymentDialog").showModal();
}

/* =========================================
   KONFIRMASI PEMBAYARAN ADMIN
========================================= */

function confirmPayment(id) {
  const order = appData.orders.find(item => item.id === id);

  if (!order) {
    $("adminMessage").textContent =
      "ID transaksi tidak ditemukan.";
    return;
  }

  if (order.status === "PAID") {
    $("adminMessage").textContent =
      "Transaksi ini sudah LUNAS.";
    return;
  }

  for (const item of order.items) {
    const product = appData.products.find(
      p => p.id === item.productId
    );

    if (!product || product.stock < item.qty) {
      $("adminMessage").textContent =
        "Stok tidak mencukupi untuk transaksi ini.";
      return;
    }
  }

  order.items.forEach(item => {
    const product = appData.products.find(
      p => p.id === item.productId
    );

    product.stock -= item.qty;
  });

  order.status = "PAID";
  order.paidAt = new Date().toISOString();

  saveData();
  renderAll();

  renderReceipt(order);
  renderPendingOrders();

  if ($("adminDialog").open) $("adminDialog").close();
  $("receiptDialog").showModal();
}

/* =========================================
   STRUK DIGITAL
========================================= */

function renderReceipt(order) {
  const date = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Jakarta",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(order.paidAt || order.createdAt));

  $("receiptContent").innerHTML = `

    <h3>${safeText(appData.settings.storeName)}</h3>

    <p class="center">
      ${safeText(appData.settings.storeNote || "Struk Kasir Digital")}
    </p>

    <p class="center"><b>PEMBAYARAN LUNAS</b></p>

    <div class="receipt-rule"></div>

    <p>No: ${safeText(order.id)}</p>
    <p>Waktu: ${date} WIB</p>
    <p>Pembeli: ${safeText(order.buyer)}</p>
    <p>Kasir: ${safeText(appData.settings.cashier)}</p>

    <div class="receipt-rule"></div>

    ${order.items.map(item => `
      <p><b>${safeText(item.name)}</b></p>

      <div class="receipt-line">
        <span>${item.qty} × ${formatMoney(item.price)}</span>
        <span>${formatMoney(item.subtotal)}</span>
      </div>
    `).join("")}

    <div class="receipt-rule"></div>

    <div class="receipt-line">
      <b>TOTAL</b>
      <b>${formatMoney(order.total)}</b>
    </div>

    <div class="receipt-line">
      <span>Uang dibayar</span>
      <span>${formatMoney(order.paid)}</span>
    </div>

    <div class="receipt-line">
      <span>Kembalian</span>
      <span>${formatMoney(order.change)}</span>
    </div>

    <div class="receipt-rule"></div>

    <p class="center">
      Terima kasih telah berbelanja di sini
    </p>

    <p class="center">LAN UMKM</p>

  `;
}

/* =========================================
   STOK BARANG
========================================= */

function renderStock() {
  const container = $("stockList");
  if (!container) return;

  const lowStockCount = appData.products.filter(product => Number(product.stock) <= 5).length;
  const totalStock = appData.products.reduce((sum, product) => sum + (Number(product.stock) || 0), 0);
  const summary = $("stockSummary");
  if (summary) summary.innerHTML = `
    <div><strong>${appData.products.length}</strong><span>Detail Produk</span></div>
    <div><strong>${new Set(appData.products.map(product => product.category)).size}</strong><span>Jenis Produk</span></div>
    <div><strong>${totalStock}</strong><span>Total Semua Stok</span></div>
    <div class="${lowStockCount ? "low-stock" : ""}"><strong>${lowStockCount}</strong><span>Stok Menipis</span></div>`;

  container.innerHTML = appData.products.map(product => `
    <div class="stock-row">

      <div>
        <b><img src="${safeText(product.image || DEFAULT_PRODUCT_IMAGE)}" alt="${safeText(product.name)}" onerror="this.onerror=null;this.src='${DEFAULT_PRODUCT_IMAGE}'"> ${safeText(product.name)}</b>
        ${Number(product.stock) <= 5 ? '<small class="stock-warning">Stok tersisa sedikit</small>' : ""}
        <br>
        <span class="muted">
          ${formatMoney(product.price)} · Stok ${product.stock}
        </span>
      </div>

      <div class="stock-controls">

        <button data-stock="-1" data-id="${product.id}">−</button>

        <button data-stock="1" data-id="${product.id}">+</button>

        <button data-edit="${product.id}">✎</button>

        <button data-delete="${product.id}">×</button>

      </div>

    </div>
  `).join("");

  container.querySelectorAll("[data-stock]").forEach(button => {
    button.onclick = () => {
      const product = appData.products.find(
        p => p.id === button.dataset.id
      );

      product.stock = Math.max(
        0,
        product.stock + Number(button.dataset.stock)
      );

      saveData();
      renderAll();
    };
  });

  container.querySelectorAll("[data-edit]").forEach(button => {
    button.onclick = () => openProductForm(button.dataset.edit);
  });

  container.querySelectorAll("[data-delete]").forEach(button => {
    button.onclick = () => {
      if (!confirm("Hapus produk ini?")) return;

      const id = button.dataset.delete;

      appData.products = appData.products.filter(
        p => p.id !== id
      );

      delete cart[id];

      saveData();
      renderAll();
    };
  });
}

/* =========================================
   TAMBAH / EDIT PRODUK
========================================= */

function openProductForm(id = "") {
  const product = appData.products.find(p => p.id === id);

  $("productDialogTitle").textContent =
    product ? "Edit Produk" : "Tambah Produk";

  $("editProductId").value = product?.id || "";
  $("productName").value = product?.name || "";
  $("productCategory").value = product?.category || "Minuman";
  $("productPrice").value = product?.price ?? "";
  $("productStock").value = product?.stock ?? "";
  $("productEmoji").value = product?.emoji || "";

  $("productDialog").showModal();
}

function saveProduct(event) {
  event.preventDefault();

  const id = $("editProductId").value;

  const product = {
    id: id || "p" + Date.now(),
    name: $("productName").value.trim(),
    category: $("productCategory").value,
    price: Number($("productPrice").value),
    stock: Number($("productStock").value),
    image: appData.products.find(p => p.id === id)?.image || "",
    emoji: $("productEmoji").value.trim() || "🛍️"
  };

  if (!product.name || product.price < 0 || product.stock < 0) {
    alert("Periksa kembali data produk.");
    return;
  }

  const index = appData.products.findIndex(p => p.id === id);

  if (index >= 0) {
    appData.products[index] = product;
  } else {
    appData.products.push(product);
  }

  saveData();

  $("productDialog").close();

  renderAll();
}

/* =========================================
   RIWAYAT TRANSAKSI
========================================= */

function renderHistory() {
  const container = $("historyList");
  if (!container) return;

  const orders = appData.orders
    .filter(order => order.status === "PAID")
    .slice()
    .reverse();

  if (!orders.length) {
    container.innerHTML =
      '<p class="empty-state">Belum ada transaksi lunas.</p>';
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="history-row">

      <div>
        <b>${safeText(order.buyer)}</b>
        <br>
        <span class="muted">${safeText(order.id)}</span>
      </div>

      <div class="center">
        <b>${formatMoney(order.total)}</b>
        <br>
        <span class="success-text">LUNAS</span>
      </div>

    </div>
  `).join("");
}

/* =========================================
   EKSPOR RIWAYAT CSV
========================================= */

function exportHistory() {
  const rows = [
    ["ID Transaksi", "Pembeli", "Total", "Status"],
    ...appData.orders
      .filter(order => order.status === "PAID")
      .map(order => [
        order.id,
        order.buyer,
        order.total,
        order.status
      ])
  ];

  const csv = rows.map(row =>
    row.map(value =>
      '"' + String(value).replaceAll('"', '""') + '"'
    ).join(",")
  ).join("\n");

  const blob = new Blob(["\ufeff" + csv], {
    type: "text/csv;charset=utf-8"
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "riwayat-lan-umkm.csv";
  link.click();

  URL.revokeObjectURL(url);
}

/* =========================================
   NAVIGASI
========================================= */

function setPage(page) {
  const sections = {
    home: "homeSection",
    transaction: "transactionSection",
    stock: "stockSection",
    history: "historySection",
    scan: "scanSection",
    settings: "settingsSection"
  };

  Object.values(sections).forEach(id => {
    $(id)?.classList.add("hidden");
  });

  $(sections[page])?.classList.remove("hidden");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  if (page === "transaction") renderCart();
  if (page === "scan") renderPendingOrders();
  if (page !== "scan") stopScanner();

  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderPendingOrders() {
  const container = $("pendingOrders");
  if (!container) return;
  const pending = appData.orders.filter(order => order.status !== "PAID");
  container.innerHTML = pending.length ? pending.map(order => `
    <article class="pending-order"><div><b>${safeText(order.buyer || "Pelanggan")}</b>
    <small>${safeText(order.id)} · ${formatMoney(order.total)}</small></div>
    <button class="btn-small" data-pending-id="${safeText(order.id)}" type="button">Konfirmasi</button></article>`).join("") : '<p class="empty-state">Tidak ada pesanan menunggu.</p>';
  container.querySelectorAll("[data-pending-id]").forEach(button => button.onclick = () => {
    $("manualOrderId").value = button.dataset.pendingId;
    confirmPayment(button.dataset.pendingId);
  });
}

/* =========================================
   PEMINDAI QR ADMIN
========================================= */

async function startScanner() {
  if (!window.Html5Qrcode) {
    $("adminMessage").textContent =
      "Pemindai tidak tersedia. Masukkan ID transaksi manual.";
    return;
  }

  try {
    qrScanner = new Html5Qrcode("qrReader");

    await qrScanner.start(
      {facingMode: "environment"},
      {fps: 10, qrbox: {width: 220, height: 220}},
      decoded => {
        let id = decoded;

        try {
          id = JSON.parse(decoded).orderId || decoded;
        } catch {}

        $("manualOrderId").value = id;

        stopScanner();

        $("adminMessage").textContent =
          "QR berhasil dibaca. Silakan konfirmasi pembayaran.";
      },
      () => {}
    );

  } catch (error) {
    $("adminMessage").textContent =
      "Kamera tidak bisa dibuka. Periksa izin kamera atau masukkan ID manual.";
  }
}

async function lookupReceiptImage(file) {
  const result = $("receiptLookupResult");
  if (!file || !result) return;
  if (!window.Html5Qrcode) { result.textContent = "Pemindai gambar tidak tersedia."; return; }
  const reader = new Html5Qrcode("receiptLookupResult");
  let message = "QR tidak terbaca. Coba gunakan gambar yang lebih jelas.";
  try {
    const decoded = await reader.scanFile(file, true);
    let id = decoded;
    try { id = JSON.parse(decoded).orderId || decoded; } catch {}
    const order = appData.orders.find(item => item.id === id || decoded.includes(item.id));
    message = order
      ? `Pesanan ${order.id} · ${order.status === "PAID" ? "LUNAS" : "Menunggu konfirmasi"} · ${formatMoney(order.total)}`
      : `QR terbaca (${id}), tetapi pesanan tidak ditemukan pada perangkat ini.`;
  } catch {}
  finally { try { reader.clear(); } catch {} result.textContent = message; }
}

async function stopScanner() {
  if (!qrScanner) return;

  try {
    if (qrScanner.isScanning) {
      await qrScanner.stop();
    }

    qrScanner.clear();
  } catch {}

  qrScanner = null;
}

/* =========================================
   SEMUA TAMPILAN
========================================= */

function renderAll() {
  applySettings();
  renderProducts();
  renderCart();
  renderStock();
  renderHistory();
}

/* =========================================
   PENGATURAN
========================================= */

function initSettings() {
  if (!$("settingsSection")) return;

  if ($("settingStoreName")) {
    $("settingStoreName").value = appData.settings.storeName;
    $("settingStoreNote").value = appData.settings.storeNote;
    $("settingCashier").value = appData.settings.cashier;
  }

  document.querySelectorAll("[data-theme]").forEach(button => {
    button.onclick = () => {
      appData.settings.dark = button.dataset.theme === "dark";
      saveData();
      applySettings();
    };
  });

  document.querySelectorAll("[data-background]").forEach(button => {
    button.onclick = () => {
      appData.settings.background = button.dataset.background;
      saveData();
      applySettings();
    };
  });

  const music = $("bg-audio");
  const musicSelect = $("musicSelect");
  const musicToggle = $("musicToggle");
  const musicStatus = $("musicStatus");
  if (music && musicSelect && musicToggle) {
    currentTrack = MUSIC_TRACKS[readStorage("localStorage", "selectedMusic")] ? readStorage("localStorage", "selectedMusic") : (MUSIC_TRACKS[appData.settings.music] ? appData.settings.music : "drop-dead");
    appData.settings.music = currentTrack;
    musicSelect.value = currentTrack;
    music.preload = "none";
    music.src = MUSIC_TRACKS[currentTrack];
    music.volume = 0.32;
    restoreMusicPosition(music);
    bindMusicErrorReporting(music);
    updateMusicUI(false, isMusicEnabled()
      ? "Ketuk tombol Putar musik untuk memulai."
      : "Musik dijeda.");
    musicSelect.onchange = () => {
      const shouldPlay = isMusicEnabled();
      currentTrack = musicSelect.value;
      appData.settings.music = currentTrack;
      writeStorage("localStorage", "selectedMusic", currentTrack);
      removeStorage("localStorage", MUSIC_TIME_KEY);
      removeStorage("localStorage", LEGACY_MUSIC_TIME_KEY);
      saveData();
      if (shouldPlay) void startBackgroundMusic(true);
      else updateMusicUI(false, "Pilihan lagu disimpan; musik dijeda");
    };
    musicToggle.onclick = toggleBackgroundMusic;
    $("quickMusicToggle")?.addEventListener("click", toggleBackgroundMusic);
  }

  $("settingsLogoutBtn")?.addEventListener("click", () => $("logoutBtn")?.click());
  document.querySelectorAll('.account-actions a[href="index.html"]').forEach(link => {
    link.addEventListener("click", () => removeStorage("sessionStorage", ROLE_KEY));
  });

  if ($("saveSettingsBtn")) $("saveSettingsBtn").onclick = () => {
    appData.settings.storeName =
      $("settingStoreName").value.trim() || "Toko Nana Yana";

    appData.settings.storeNote =
      $("settingStoreNote").value.trim();

    appData.settings.cashier =
      $("settingCashier").value.trim() || "Kasir";

    saveData();
    renderAll();

    alert("Pengaturan berhasil disimpan.");
  };

  if ($("resetDataBtn")) $("resetDataBtn").onclick = () => {
    if (!confirm("Kembalikan data demo ke awal?")) return;

    appData = defaultData();
    cart = {};

    saveData();
    initSettings();
    renderAll();
  };
}

/* =========================================
   DASHBOARD
========================================= */

async function initDashboard() {
  if (!currentRole) {
    location.href = "index.html";
    return;
  }

  if (currentRole === "admin") {
    if (!window.supabaseClient) {
      removeStorage("sessionStorage", ROLE_KEY);
      location.href = "index.html?access=admin";
      return;
    }

    try {
      const {data: {user}, error: authError} =
        await window.supabaseClient.auth.getUser();

      if (authError || !user || !ADMIN_EMAILS.includes(user.email?.toLowerCase())) {
        throw new Error("Sesi Admin tidak valid.");
      }

      const {data: profile, error: profileError} =
        await window.supabaseClient
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .single();

      if (profileError || profile?.role !== "admin") {
        throw new Error("Akun belum memiliki hak Admin.");
      }
    } catch {
      try {
        await window.supabaseClient.auth.signOut();
      } catch {}
      removeStorage("sessionStorage", ROLE_KEY);
      location.href = "index.html?access=admin";
      return;
    }

    document.querySelectorAll(".admin-only").forEach(element => {
      element.classList.remove("hidden");
    });
    document.querySelectorAll(".customer-only").forEach(element => element.classList.add("hidden"));

    $("roleLabel").textContent = "Admin";
  } else {
    document.querySelectorAll(".admin-only").forEach(element => {
      element.classList.add("hidden");
    });
    document.querySelectorAll(".customer-only").forEach(element => element.classList.remove("hidden"));

    $("roleLabel").textContent = "Pelanggan";
  }

  $("logoutBtn").onclick = async () => {
    if (currentRole === "admin" && window.supabaseClient) {
      await window.supabaseClient.auth.signOut();
    }

    removeStorage("sessionStorage", ROLE_KEY);
    location.href = "index.html";
  };

  initCategories();

  $("checkoutBtn").onclick = createOrder;

  $("emptyCartBtn").onclick = () => {
    cart = {};
    renderCart();
  };

  $("addProductBtn")?.addEventListener("click", () => {
    openProductForm();
  });

  $("productForm").addEventListener("submit", saveProduct);

  $("exportHistoryBtn").onclick = exportHistory;

  $("confirmPaymentBtn").onclick = () => {
    const id = $("manualOrderId").value.trim();
    if (id) confirmPayment(id);
  };

  $("startScannerBtn").onclick = startScanner;
  $("stopScannerBtn").onclick = stopScanner;
  $("refreshOrdersBtn").onclick = renderPendingOrders;
  $("addStockProductBtn").onclick = () => openProductForm();
  $("receiptImageInput").onchange = event => lookupReceiptImage(event.target.files?.[0]);

  $("adminDialog").addEventListener("close", stopScanner);

  $("printReceiptBtn").onclick = () => window.print();

  $("shareReceiptBtn").onclick = async () => {
    const text = $("receiptContent").innerText;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Struk LAN UMKM",
          text
        });
      } catch {}
    } else {
      await navigator.clipboard?.writeText(text);
      alert("Struk berhasil disalin.");
    }
  };

  $("copyOrderBtn").onclick = async () => {
    await navigator.clipboard?.writeText(currentOrderId);
    alert("ID transaksi berhasil disalin.");
  };

  document.querySelectorAll("[data-close]").forEach(button => {
    button.onclick = () => {
      $(button.dataset.close).close();
    };
  });

  document.querySelectorAll(".nav-item").forEach(button => {
    button.onclick = () => setPage(button.dataset.page);
  });

  initSettings();

  renderAll();
  renderPendingOrders();
  updateClock();

  setInterval(updateClock, 15000);
}

/* =========================================
   MENJALANKAN APLIKASI
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  if (isDashboard()) {
    initDashboard();
  } else {
    initLogin();
  }
});
