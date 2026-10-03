const movieData = [
  {
    id: 1,
    img: "img/awarapan-banner.avif",
    title: "Awarapan 2",
    language: { eng: "", hindi: "Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 186.35,
      },
      {
        type: "Prime",
        price: 239.64,
      },
      {
        type: "Prime Plus",
        price: 290.48,
      },
    ],
  },
  {
    id: 2,
    img: "img/spider_man_banner.jpg",
    title: "Spider man brand new day",
    language: { eng: "English", hindi: " Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 255.06,
      },
      {
        type: "Prime",
        price: 286.39,
      },
      {
        type: "Prime Plus",
        price: 310.48,
      },
    ],
  },
  {
    id: 3,
    img: "img/batwara_banner.avif",
    title: "Batwara 1947",
    language: { eng: "", hindi: " Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 180.45,
      },
      {
        type: "Prime",
        price: 236.56,
      },
      {
        type: "Prime Plus",
        price: 298.6,
      },
    ],
  },
  {
    id: 4,
    img: "img/the_end_of_oak_banner.avif",
    title: "The end of oak street",
    language: { eng: "English", hindi: " Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 230.41,
      },
      {
        type: "Prime",
        price: 269.36,
      },
      {
        type: "Prime Plus",
        price: 290.25,
      },
    ],
  },
  {
    id: 5,
    img: "img/insidious_banner.jpg",
    title: "Insidious out of the Further",
    language: { eng: "English", hindi: " Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 190.25,
      },
      {
        type: "Prime",
        price: 242.1,
      },
      {
        type: "Prime Plus",
        price: 279.58,
      },
    ],
  },
  {
    id: 6,
    img: "img/judaa.avif",
    title: "Judaa",
    language: { eng: "", hindi: "", pb: "Punjabi" },
    seat: [
      {
        type: "Classic",
        price: 237.98,
      },
      {
        type: "Prime",
        price: 277.45,
      },
      {
        type: "Prime Plus",
        price: 319.47,
      },
    ],
  },
  {
    id: 7,
    img: "img/paw_patrol.jpg",
    title: "Paw Patrol The Dino Movie",
    language: { eng: "English", hindi: " Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 170.5,
      },
      {
        type: "Prime",
        price: 192.77,
      },
      {
        type: "Prime Plus",
        price: 240.15,
      },
    ],
  },
  {
    id: 8,
    img: "img/yaar_jigree.avif",
    title: "Yaar Jigree Kasooti Degree",
    language: { eng: "", hindi: "", pb: " Punjabi" },
    seat: [
      {
        type: "Classic",
        price: 245.6,
      },
      {
        type: "Prime",
        price: 265.89,
      },
      {
        type: "Prime Plus",
        price: 290.41,
      },
    ],
  },
  {
    id: 9,
    img: "img/toxic.jpg",
    title: "Toxic A Fairy Tale For Grown ups",
    language: { eng: "", hindi: "Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 239.58,
      },
      {
        type: "Prime",
        price: 279.06,
      },
      {
        type: "Prime Plus",
        price: 298.08,
      },
    ],
  },
  {
    id: 10,
    img: "img/7_dogs.avif",
    title: "7 Dogs",
    language: { eng: "", hindi: "Hindi", pb: "" },
    seat: [
      {
        type: "Classic",
        price: 252.03,
      },
      {
        type: "Prime",
        price: 264.09,
      },
      {
        type: "Prime Plus",
        price: 298.75,
      },
    ],
  },
];

const theaterData = [
  // ==================== LUDHIANA ====================
  {
    city: "Ludhiana",
    state: "Punjab",
    theaters: [
      {
        name: "PVR Pavilion Mall",
        address:
          "3rd Floor, Pavilion Mall, Near Fountain Chowk, Ludhiana, Punjab 141001",
      },
      {
        name: "PVR Silver Arc",
        address:
          "Silver Arc Mall, 622, Ferozepur Road, Gurdev Nagar, Ludhiana, Punjab 141001",
      },
      {
        name: "PVR Avon",
        address:
          "Avon City Mall, 755, Ferozepur Road, Gurdev Nagar, Ludhiana, Punjab 141001",
      },
    ],
  },

  // ==================== AMRITSAR ====================
  {
    city: "Amritsar",
    state: "Punjab",
    theaters: [
      {
        name: "Cinepolis Nexus Amritsar",
        address:
          "Alpha One, Level 2, G.T. Road, Maqbool Pura, Amritsar, Punjab 143006",
      },
      {
        name: "INOX VR Ambarsar",
        address:
          "5th Floor, VR Mall, Circular Road, Basant Avenue, Amritsar, Punjab 143001",
      },
      {
        name: "PVR SCT",
        address: "Mahan Singh Gate Road, City Centre, Amritsar, Punjab 143001",
      },
    ],
  },

  // ==================== JALANDHAR ====================
  {
    city: "Jalandhar",
    state: "Punjab",
    theaters: [
      {
        name: "PVR MBD",
        address:
          "4th Floor, MBD Neopolis Mall, Jalandhar Cantt-Jandiala Road, Sehdev Market, Jalandhar, Punjab 144001",
      },
      {
        name: "INOX Reliance Mall",
        address:
          "3rd Floor, Reliance Mall, Chotti Baradari Part-2, Puda, Jalandhar, Punjab 144001",
      },
      {
        name: "PVR Curo",
        address:
          "Curo High Street, 66 Feet Road, Punjabi Bagh Extension, Jalandhar, Punjab 144022",
      },
    ],
  },

  // ==================== MOHALI ====================
  {
    city: "Mohali",
    state: "Punjab",
    theaters: [
      {
        name: "PVR CP67 Mall",
        address: "CP67 Mall, Sector 67, Sahibzada Ajit Singh Nagar, Punjab",
      },
      {
        name: "PVR Mohali Walk",
        address: "Sector 62, Mohali, Punjab",
      },
      {
        name: "INOX Dhillon Plaza",
        address: "Dhillon Plaza, Chhatbir Road, Punjab",
      },
    ],
  },

  // ==================== PATIALA ====================
  {
    city: "Patiala",
    state: "Punjab",
    theaters: [
      {
        name: "PVR VRC",
        address: "VRC City Multiplex Mall, Patiala, Punjab",
      },
      {
        name: "Miraj Cinemas Spectra Mall",
        address: "Spectra Mall, Patiala, Punjab",
      },
      {
        name: "Cineplex Patiala",
        address: "Patiala, Punjab",
      },
    ],
  },

  // ==================== BATHINDA ====================
  {
    city: "Bathinda",
    state: "Punjab",
    theaters: [
      {
        name: "Cinepolis Mittal City",
        address: "Goniana Road, Bathinda, Punjab",
      },
      {
        name: "Cinepolis Green City Square",
        address:
          "3rd Floor, Green City Square, Near AIIMS Hospital, Dabwali Road, Bathinda, Punjab 151001",
      },
      {
        name: "Cinemore Cinemas",
        address:
          "3rd Floor, City Center Mall, Opposite Children Park, Civil Lines, Bathinda, Punjab 151001",
      },
    ],
  },

  // ==================== PATHANKOT ====================
  {
    city: "Pathankot",
    state: "Punjab",
    theaters: [
      {
        name: "PVR Novelty Mall",
        address: "Dalhousie Road, Mamun, Pathankot, Punjab 145001",
      },
      {
        name: "Grand Cinemaz",
        address:
          "4th Floor, City Centre Mall, Dalhousie Road, Pathankot, Punjab 145001",
      },
      {
        name: "MSP AB Cinemas",
        address: "Pathankot, Punjab",
      },
    ],
  },

  // ==================== HOSHIARPUR ====================
  {
    city: "Hoshiarpur",
    state: "Punjab",
    theaters: [
      {
        name: "Miraj Cinemas J's Eminent Mall",
        address:
          "JS Eminent Mall, Sutheri Road, Manavta Nagar, Hoshiarpur, Punjab 146001",
      },
    ],
  },

  // ==================== KHANNA ====================
  {
    city: "Khanna",
    state: "Punjab",
    theaters: [
      {
        name: "PVR The Celebration Mall",
        address:
          "3rd Floor, The Celebration Bazaar, Dream City Road, DLF Phase 5, Sector 54, Khanna, Punjab 141401",
      },
      {
        name: "Microcineplex Cinemas",
        address: "Khanna, Punjab",
      },
    ],
  },

  // ==================== BATALA ====================
  {
    city: "Batala",
    state: "Punjab",
    theaters: [
      {
        name: "BH Aurex Cinemas",
        address:
          "BH Square, Jalandhar-Amritsar Bypass Road, Batala, Punjab 143505",
      },
    ],
  },
];

const foodData = [
  {
    id: 1,
    name: "Regular Combo Salted",
    img: "img/food-img/Regular-Combo-Salted.jpg",
    price: 840,
    type: "veg",
  },
  {
    id: 2,
    name: "Regular Combo Cheese",
    img: "img/food-img/Regular-Combo-Cheese.jpg",
    price: 710,
    type: "veg",
  },
  {
    id: 3,
    name: "Regular Combo Caramel",
    img: "img/food-img/Regular-Combo-Cheese.jpg",
    price: 710,
    type: "veg",
  },
  {
    id: 4,
    name: "Medium Combo Salted",
    img: "img/food-img/Medium-Combo-Salted.jpg",
    price: 1060,
    type: "veg",
  },
  {
    id: 5,
    name: "Medium Combo Cheese",
    img: "img/food-img/Medium-Combo-Cheese.jpg",
    price: 1140,
    type: "veg",
  },
  {
    id: 6,
    name: "Medium Combo Caramel",
    img: "img/food-img/Medium-Combo-Caramel.jpg",
    price: 1269,
    type: "veg",
  },
  {
    id: 7,
    name: "Regular Popcorn Salted",
    img: "img/food-img/Regular-Popcorn-Salted.jpg",
    price: 599,
    type: "veg",
  },
  {
    id: 8,
    name: "Regular Popcorn Cheese",
    img: "img/food-img/Regular-Popcorn-Cheese.jpg",
    price: 630,
    type: "veg",
  },
  {
    id: 9,
    name: "Regular Popcorn Caramel",
    img: "img/food-img/Regular-Popcorn-Caramel.jpg",
    price: 665,
    type: "veg",
  },
  {
    id: 10,
    name: "Pepsi Regular",
    img: "img/food-img/Pepsi-Regular.jpg",
    price: 300,
    type: "veg",
  },
  {
    id: 11,
    name: "Pepsi Medium",
    img: "img/food-img/Pepsi-Medium.jpg",
    price: 350,
    type: "veg",
  },
  {
    id: 12,
    name: "Large Pepsi",
    img: "img/food-img/Large-Pepsi.jpg",
    price: 479,
    type: "veg",
  },
  {
    id: 13,
    name: "Nescafe Cappuccino",
    img: "img/food-img/Nescafe-Cappuccino.jpg",
    price: 499,
    type: "veg",
  },
  {
    id: 14,
    name: "Nescafe Black Coffee",
    img: "img/food-img/Nescafe-Black-Coffee.jpg",
    price: 329,
    type: "veg",
  },
  {
    id: 15,
    name: "Nescafe Cardamom Tea",
    img: "img/food-img/Nescafe-Cardamom-Tea.jpg",
    price: 450,
    type: "veg",
  },
  {
    id: 16,
    name: "Nescafe Latte",
    img: "img/food-img/Nescafe-Latte.jpg",
    price: 549,
    type: "veg",
  },
  {
    id: 17,
    name: "Crispy Panner Burger",
    img: "img/food-img/Crispy-Panner-Burger.jpg",
    price: 369,
    type: "veg",
  },
  {
    id: 18,
    name: "Veggie Mint Chutney Burger",
    img: "img/food-img/Veggie-Mint-Chutney-Burger.jpg",
    price: 460,
    type: "veg",
  },
  {
    id: 19,
    name: "Garden Fresh Veggie Sandwich In Foccacia",
    img: "img/food-img/Garden-Fresh-Veggie-Sandwich-In-Foccacia.jpg",
    price: 589,
    type: "veg",
  },
  {
    id: 20,
    name: "Panner Tikka Sandwich",
    img: "img/food-img/Panner-Tikka-Sandwich.jpg",
    price: 589,
    type: "veg",
  },
  {
    id: 21,
    name: "bq-Grilled-Chicken-Burger",
    img: "img/food-img/Bbq-Grilled-Chicken-Burger.jpg",
    price: 389,
    type: "nonVeg",
  },
  {
    id: 22,
    name: "Chicken Tikka Sandwich",
    img: "img/food-img/Chicken-Tikka-Sandwich.jpg",
    price: 459,
    type: "nonVeg",
  },
  {
    id: 23,
    name: "Spicy Chicken Sandwich in Foccacia",
    img: "img/food-img/Spicy-Chicken-Sandwich-in-Foccacia.jpg",
    price: 530,
    type: "nonVeg",
  },
  {
    id: 24,
    name: "Spicy Grilled Chicken Burger",
    img: "img/food-img/Spicy-Grilled-Chicken-Burger.jpg",
    price: 399,
    type: "nonVeg",
  },
];

export { movieData };
export { theaterData };
export { foodData };