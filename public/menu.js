/*
  Sister Sips Coffee Co. — everything that changes lives in this file.

  Prices, sizes and add-ons were copied from the Hotplate store on Dec 29, 2026.
  Drinks, treats and cocoa that are not on Hotplate come from the Instagram menus.
  Reviews are quoted from the Reviews highlight on Instagram.
  Change a price here and it updates everywhere on the site.
*/

const SHOP = {
  // The storefront link always shows the current drop, so it does not go stale.
  orderUrl: "https://www.hotplate.com/sistersipscoffee.co",
  instagramUrl: "https://www.instagram.com/sistersipscoffee.co",
  messageUrl: "https://ig.me/m/sistersipscoffee.co",
  timeZone: "America/New_York",

  // 24-hour clock. null means closed.
  hours: [
    { day: "Sunday", open: null, close: null },
    { day: "Monday", open: 6, close: 16 },
    { day: "Tuesday", open: 6, close: 16 },
    { day: "Wednesday", open: 6, close: 16 },
    { day: "Thursday", open: 6, close: 16 },
    { day: "Friday", open: 8, close: 15 },
    { day: "Saturday", open: 8, close: 15 },
  ],

  // Choices offered in the order window.
  payments: ["Cash", "Card", "Apple Pay", "Cash App"],
  orderDays: 6, // how many open days ahead people can pick
  orderStep: 30, // minutes between pickup times

  // First day of the Valentine's menu (year, month, day).
  valentinesStart: "2027-01-15",
};

// Photos are served from the shop's own Hotplate account. See README.md.
const PHOTO_BASE = "https://2g5xmdu6hp.ucarecd.net/";
const photo = (id, width) =>
  `${PHOTO_BASE}${id}/-/scale_crop/${width}x${Math.round((width * 4) / 3)}/center/-/format/auto/-/quality/smart/`;

// Every add-on Hotplate offers, with its price.
const EXTRAS = {
  shot: { label: "Extra espresso shot", price: 1.25 },
  caramel: { label: "Caramel drizzle", price: 0.25 },
  chocolate: { label: "Chocolate drizzle", price: 0.25 },
  white: { label: "White chocolate drizzle", price: 0.25 },
  condensed: { label: "Sweetened condensed milk", price: 0.25 },
  dulce: { label: "Dulce de leche drizzle", price: 0.25 },
  brulee: { label: "Extra brûlée sauce", price: 0.25 },
  pudding: { label: "Extra banana pudding", price: 2 },
  foam: { label: "Extra cold foam", price: 0 },
};

const MILKS = [
  { label: "Whole milk", price: 0 },
  { label: "Oat milk", price: 1 },
  { label: "Almond milk", price: 1 },
];
// Brown Sugar Dream comes with oat milk, so oat costs nothing extra there.
const OAT_FIRST = [
  { label: "Oat milk", price: 0 },
  { label: "Whole milk", price: 0 },
  { label: "Almond milk", price: 1 },
];

const DRIZZLES = ["caramel", "chocolate", "white", "condensed"];

// Shown under the sizes of every drink that has "cereal" in its moods.
const CEREAL_NOTE = "The 18 oz comes with a dome lid, so you can eat the cereal and sip the latte at once.";

// large = what the 20 oz adds to the 16 oz price. 18 oz always adds $1.
const DRINKS = [
  {
    id: "caramel-brulee",
    menu: "signature",
    name: "Caramel Brûlée Latte",
    photo: "b775b54c-6206-4505-9085-9ba5bec610e5",
    price: 5,
    large: 3,
    text: "Fresh espresso and homemade caramel brûlée sauce under cold foam, with a crunchy brûlée topping. Iced or hot.",
    moods: ["caramel"],
    extras: ["shot", ...DRIZZLES, "brulee", "foam"],
  },
  {
    id: "dulce-kiss",
    menu: "signature",
    name: "Dulce Kiss Latte",
    photo: "43599710-3a65-4ef5-ade9-4d037b3be8b6",
    price: 5,
    large: 3,
    text: "Tres leches cake as a latte: sweet, milky espresso, vanilla cold foam and a caramel drizzle.",
    moods: ["caramel"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "banana-creme",
    menu: "signature",
    name: "The Banana Crème Cloud",
    photo: "97a8a4fa-3d93-4d2f-a3f6-83a0472b7c3f",
    price: 5,
    large: 3,
    text: "Banana and vanilla espresso with a scoop of real banana pudding on top, plus cold foam and crushed vanilla wafers.",
    moods: ["banana"],
    extras: ["shot", ...DRIZZLES, "pudding", "foam"],
  },
  {
    id: "strawberry-shortcake",
    menu: "signature",
    name: "Strawberry Shortcake",
    photo: "4f04a8cb-9115-4ec9-ad7b-66305fc6d3bf",
    price: 5,
    large: 3,
    text: "Homemade strawberry purée, espresso and milk, finished with cheesecake cold foam and graham crumble.",
    moods: ["strawberry"],
    extras: ["shot", ...DRIZZLES, "foam"],
    extraPrices: { foam: 0.25 },
  },
  {
    id: "brown-sugar-dream",
    menu: "signature",
    name: "Brown Sugar Dream",
    photo: "6e447dd2-04d0-49b2-83c5-21ed599273ed",
    price: 5,
    large: 3,
    milks: OAT_FIRST,
    text: "Espresso shaken over ice with homemade brown sugar syrup and cinnamon, then topped with oat milk.",
    moods: ["cinnamon", "espresso"],
    extras: ["shot", ...DRIZZLES],
  },
  {
    id: "fruity-pebble",
    menu: "signature",
    name: "Fruity Pebble Latte",
    photo: "99df6dc3-4f75-4ae9-b8fd-9363af28dc99",
    price: 5,
    large: 3,
    text: "Saturday-morning cereal in a cup: fruity syrup, espresso, sweet cold foam and a handful of Fruity Pebbles.",
    moods: ["cereal"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "biscoff",
    menu: "signature",
    name: "Biscoff Cookie Butter Latte",
    photo: "9fbecf70-9982-4498-b0bd-fd1e617e0bc6",
    price: 5,
    large: 3,
    text: "Homemade cookie butter syrup, cookie butter cold foam, crushed Biscoff and a whole cookie on top.",
    moods: ["cookies"],
    extras: ["shot", ...DRIZZLES],
  },
  {
    id: "coco-cloud",
    menu: "signature",
    name: "Coco Cloud Latte",
    photo: "dc6938c4-a80f-492e-a9d0-61fc011bacbd",
    price: 5,
    large: 3,
    text: "Chocolate all the way down: chocolate espresso, chocolate cold foam, a drizzled cup and Cocoa Puffs.",
    moods: ["chocolate", "cereal"],
    extras: ["shot", ...DRIZZLES, "foam"],
  },
  {
    id: "cinnamilk",
    menu: "signature",
    name: "Cinnamilk Latte",
    photo: "ad2414ca-6f54-455e-bbd8-5c2ed66baa18",
    price: 5,
    large: 2,
    text: "Brown sugar, cinnamon and vanilla with cold foam and Cinnamon Toast Crunch on top.",
    moods: ["cinnamon", "cereal"],
    extras: ["shot", ...DRIZZLES, "foam"],
  },
  {
    id: "banana-bread",
    menu: "signature",
    name: "Banana Bread Latte",
    photo: "ae08c1ea-ea7d-49c1-a687-c436b1b695ef",
    price: 5,
    large: 3,
    text: "Warm banana bread flavor with cinnamon and brown sugar, finished with a little banana bread.",
    moods: ["banana", "cinnamon"],
    extras: [...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "frosted-kiss",
    menu: "holiday",
    name: "The Frosted Kiss Latte",
    photo: "cf081e54-465a-42c0-84f6-f4420548fe4a",
    price: 6,
    large: 2,
    text: "Vanilla cold foam piled with crunchy cereal and a snowfall of powdered sugar.",
    moods: ["cereal"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "gingerbread",
    menu: "holiday",
    name: "Gingerbread Latte",
    photo: "dbe272c4-e288-4c57-b6cf-8dfa7f0f8615",
    price: 6,
    large: 2,
    text: "Brown sugar, cinnamon and gingerbread, with your pick of a Biscoff or gingerbread cookie.",
    moods: ["cookies", "cinnamon"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "santas-cookies",
    menu: "holiday",
    name: "Santa’s Cookies & Milk",
    photo: "42931482-bb16-4f72-b827-a6827611c7e1",
    price: 6,
    large: 2,
    text: "Vanilla espresso and milk in a chocolate-lined cup, under cold foam and Cookie Crisp.",
    moods: ["cookies", "chocolate", "cereal"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
  {
    id: "cozy-fireside",
    menu: "holiday",
    name: "Cozy Fireside Marshmallow",
    photo: "2d009cee-3f43-42d0-a35a-b87e7fdcc3af",
    price: 6,
    large: 2,
    text: "A double shot with brown sugar and cinnamon, marshmallow cold foam and toasted marshmallows.",
    moods: ["espresso", "cinnamon"],
    extras: ["shot", ...DRIZZLES, "foam"],
  },
  {
    id: "sugar-cookie",
    menu: "holiday",
    name: "Sugar Cookie Latte",
    photo: "27b54316-572c-41a6-acf5-3cbec6f7735f",
    price: 6,
    large: 2,
    text: "Sugar cookie syrup and espresso with sugar cookie cold foam and festive sprinkles.",
    moods: ["cookies"],
    extras: ["shot", ...DRIZZLES, "dulce", "foam"],
  },
];

const VALENTINES = [
  {
    group: "Lattes",
    items: [
      { name: "The Cupid’s Latte", text: "White chocolate mocha with homemade strawberry cold foam." },
      { name: "Strawberry Kiss Latte", text: "Fresas con crema, reimagined: strawberry, espresso and strawberry cream cold foam." },
    ],
  },
  {
    group: "Refreshers",
    items: [
      { name: "Strawberry Kiss", text: "Sweet strawberry over ice with a smooth, creamy cold foam." },
      { name: "Strawberry Sunburst", text: "Strawberry açaí and bright lemonade over ice." },
      { name: "Mango Tango", text: "Mango purée with dragonfruit pieces. Get it as dragonfruit or mango dragonfruit." },
    ],
  },
];

const TREATS = [
  { id: "classic-pudding", name: "Classic Banana Pudding", detail: "8 oz", price: 5, text: "Vanilla bean custard, fresh bananas, vanilla wafers and house-whipped cream." },
  { id: "biscoff-pudding", name: "Biscoff Banana Pudding", detail: "8 oz", price: 6, text: "The classic, swirled with cookie butter and finished with cookie crumble." },
];

const COCOA = {
  text: "Made in small batches with 72% dark chocolate and kept warm. Have it classic, or pick a flavor and pile on the toppings.",
  flavors: ["Biscoff", "Gingerbread", "S’mores", "Oreo"],
};

// Customers' own words, without their names. Only add quotes that are real.
const REVIEWS = {
  featured: "sooo my drink didn’t make it home & it’s a 25 minute ride",
  short: ["This is dangerously good!!!!", "10/10 with Delivery too", "my friend loved the coffee!!!", "Delicious! Loved both"],
};

// Slideshow in "Meet your barista", in this order. The files are in the photos folder.
const BARISTA_PHOTOS = [
  { file: "barista-portrait.webp", alt: "Mireldis Kiara, smiling in a white dress beside a bouquet of red roses" },
  { file: "barista-selfie.webp", alt: "Your barista’s selfie in a white bucket hat, with the words “Lo que yo hago es arte”" },
  { file: "barista-three-lattes.webp", alt: "Three iced lattes with red velvet bows in a carrier, held outdoors" },
  { file: "barista-two-lattes.webp", alt: "Two holiday lattes in a carrier in front of a Christmas tree" },
  { file: "barista-cookie-latte.webp", alt: "A cookie-topped latte with a red velvet bow, held up to a Christmas tree" },
  { file: "barista-coco-cloud.webp", alt: "A Coco Cloud latte piled with chocolate cereal, held up to a Christmas tree" },
];

const MOODS = [
  { id: "caramel", label: "Caramel" },
  { id: "cookies", label: "Cookies" },
  { id: "chocolate", label: "Chocolate" },
  { id: "strawberry", label: "Strawberries" },
  { id: "banana", label: "Banana" },
  { id: "cinnamon", label: "Cinnamon" },
  { id: "cereal", label: "Cereal" },
  { id: "espresso", label: "More coffee" },
];
