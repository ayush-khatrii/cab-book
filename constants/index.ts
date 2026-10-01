import { Cab } from "@/types";

export const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Cabs",
    path: "/cabs",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];
export const cabs: Cab[] = [
  {
    id: 1,
    name: "XL6",
    image: "/xl6-black.png",
    background: "/city-road.png",
    seats: "6+1",
    selfDrive: true,
    hotSelling: true,
    type: "SUV",
    passengers: "6 person",
    pricePerKm: 15,
    selfDrivePrice: 4000,
  },
  {
    id: 2,
    name: "Ertiga",
    image: "/ertiga-black.png",
    background: "/city-road.png",
    seats: "6+1",
    passengers: "6 person",
    type: "SUV",
    pricePerKm: 13,
    selfDrive: true,
    selfDrivePrice: 3000,
  },
  {
    id: 3,
    name: "Innova",
    image: "/innova-black.png",
    background: "/city-road.png",
    seats: "6+1",
    type: "INNOVA",
    passengers: "7 person",
    pricePerKm: 18,
  },
  {
    id: 4,
    name: "Swift",
    image: "/swift-black.png",
    background: "/city-road.png",
    seats: "3+1",
    passengers: "4 person",
    selfDrivePrice: 3000,
    selfDrive: true,
    hotSelling: true,
    type: "HATCHBACK",
    pricePerKm: 11,
  },
  {
    id: 5,
    name: "Swift Dzire",
    image: "/desire-black.png",
    background: "/city-road.png",
    seats: "3+1",
    passengers: "4 person",
    type: "SEDAN",
    pricePerKm: 11,
  },
  {
    id: 6,
    name: "Celerio",
    image: "/celerio-black.png",
    background: "/city-road.png",
    seats: "3+1",
    passengers: "4 person",
    type: "HATCHBACK",
    pricePerKm: 10,
    selfDrive: true,
    selfDrivePrice: 2000,
    hotSelling: true,
    isNew: true,
  },
];
export const packages = [
  {
    id: "1",
    timeTravel: "8hr/80kms",
  },
  {
    id: "2",
    timeTravel: "12hr/120kms",
  },
];

export const cabRoutes = [
  {
    id: 1,
    from: "Gandhidham",
    to: "Ahmedabad Airport",
    description:
      "Need to catch a flight? Let us take you from Gandhidham to Ahmedabad Airport safely and on time.",
    image: "/ahm-airport.png",
  },
  {
    id: 2,
    from: "Gandhidham",
    to: "Rajkot",
    description:
      "Planning a quick trip to Rajkot? Sit back and relax — we’ll handle the driving.",
    image: "/rajkot.jpg",
  },
  {
    id: 3,
    from: "Ahmedabad",
    to: "Rajkot",
    description:
      "Traveling between Ahmedabad and Rajkot? Enjoy a smooth, comfy cab ride without the hassle.",
    image: "/ahmedabad.jpg",
  },
  {
    id: 4,
    from: "Bhuj",
    to: "Ahmedabad",
    description:
      "Going from Bhuj to Ahmedabad? Book your ride in seconds and leave the rest to us.",
    image: "/bhuj-img.jpg",
  },
  {
    id: 5,
    from: "Bhuj",
    to: "Rajkot",
    description:
      "Need a cab to Rajkot from Bhuj? Quick, easy, and always on time.",
    image: "/rajkot.jpg",
  },
];

// constants/prices.ts
export const priceMatrix = {
  //  ahm - gimb : suv 4700 , sedan 3700, hatchback 3700
  //  self drive : suv 4000 , sedan 3000,
  AHMEDABAD_AIRPORT: {
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 4700,
        SEDAN: 3700,
        HATCHBACK: 3700,
      },
    },
  },
  GANDHIDHAM: {
    AHMEDABAD_AIRPORT: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
      },
    },
    BHACHAU: {
      "ONE-WAY": {
        SUV: 2500,
        SEDAN: 2000,
        HATCHBACK: 2000,
      },
    },
    MUNDRA: {
      "ONE-WAY": {
        SUV: 2000,
        SEDAN: 1500,
        HATCHBACK: 1500,
      },
    },
    BHUJ: {
      "ONE-WAY": {
        SUV: 2000,
        SEDAN: 1500,
        HATCHBACK: 1500,
      },
    },
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
        INNOVA: 7000,
      },
    },
    RAJKOT: {
      "ONE-WAY": {
        SUV: 4000,
        SEDAN: 3000,
        HATCHBACK: 3000,
      },
    },
    JAMNAGAR: {
      "ONE-WAY": {
        SUV: 5500,
        SEDAN: 4500,
        HATCHBACK: 4500,
      },
    },
    SOMNATH: {
      "ONE-WAY": {
        SUV: 8500,
        SEDAN: 7500,
        HATCHBACK: 7500,
      },
    },
    DWARKA: {
      "ONE-WAY": {
        SUV: 8500,
        SEDAN: 7500,
        HATCHBACK: 7500,
      },
    },
    JUNAGADH: {
      "ONE-WAY": {
        SUV: 5700,
        SEDAN: 4700,
        HATCHBACK: 4700,
      },
    },
    PALANPUR: {
      "ONE-WAY": {
        SUV: 5000,
        SEDAN: 4000,
        HATCHBACK: 4000,
      },
    },
    BARODA: {
      "ONE-WAY": {
        SUV: 5500,
        SEDAN: 4500,
        HATCHBACK: 4500,
      },
    },
    SURAT: {
      "ONE-WAY": {
        SUV: 12000,
        SEDAN: 11000,
        HATCHBACK: 11000,
      },
    },
    BHAVNAGAR: {
      "ONE-WAY": {
        SUV: 7100,
        SEDAN: 6100,
        HATCHBACK: 6100,
      },
    },
  },
  BHACHAU: {
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 2500,
        SEDAN: 2000,
        HATCHBACK: 2000,
      },
    },
  },
  MUNDRA: {
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 2000,
        SEDAN: 1500,
        HATCHBACK: 1500,
      },
    },
  },
  BHUJ: {
    MUNDRA: {
      "ONE-WAY": {
        SUV: 2000,
        SEDAN: 1500,
        HATCHBACK: 1500,
      },
    },
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 5000,
        SEDAN: 4000,
        HATCHBACK: 4000,
      },
    },
    RAJKOT: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
      },
    },
    BHAVNAGAR: {
      "ONE-WAY": {
        SUV: 7000,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
    DWARKA: {
      "ONE-WAY": {
        SUV: 9500,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
    SOMNATH: {
      "ONE-WAY": {
        SUV: 9000,
        SEDAN: 8000,
        HATCHBACK: 8000,
      },
    },
    JUNAGADH: {
      "ONE-WAY": {
        SUV: 6100,
        SEDAN: 5100,
        HATCHBACK: 5100,
      },
    },
    SURAT: {
      "ONE-WAY": {
        SUV: 14000,
        SEDAN: 13000,
        HATCHBACK: 13000,
      },
    },
    BARODA: {
      "ONE-WAY": {
        SUV: 6000,
        SEDAN: 5000,
        HATCHBACK: 5000,
      },
    },
    PALANPUR: {
      "ONE-WAY": {
        SUV: 5600,
        SEDAN: 4600,
        HATCHBACK: 4600,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 2000,
        SEDAN: 1500,
        HATCHBACK: 1500,
      },
    },
  },
  NARAYAN_SAROVAR: {
    NARAYAN_SAROVAR: {
      "ONE-WAY": {
        SUV: 9500,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
  },
  AHMEDABAD: {
    NARAYAN_SAROVAR: {
      "ONE-WAY": {
        SUV: 9600,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
        INNOVA: 7000,
      },
    },
    RAJKOT: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    BARODA: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    SURAT: {
      "ONE-WAY": {
        SUV: 5800,
        SEDAN: 4800,
        HATCHBACK: 4800,
      },
    },
    JAMNAGAR: {
      "ONE-WAY": {
        SUV: 5000,
        SEDAN: 4000,
        HATCHBACK: 4000,
      },
    },
    BHAVNAGAR: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
      },
    },
    SOMNATH: {
      "ONE-WAY": {
        SUV: 9500,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
    DWARKA: {
      "ONE-WAY": {
        SUV: 9700,
        SEDAN: 8700,
        HATCHBACK: 8700,
      },
    },
    PALANPUR: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    JUNAGADH: {
      "ONE-WAY": {
        SUV: 6000,
        SEDAN: 5000,
        HATCHBACK: 5000,
      },
    },
  },
  RAJKOT: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 4000,
        SEDAN: 3000,
        HATCHBACK: 3000,
      },
    },
  },
  JAMNAGAR: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 5000,
        SEDAN: 4000,
        HATCHBACK: 4000,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 5500,
        SEDAN: 4500,
        HATCHBACK: 4500,
      },
    },
  },
  SOMNATH: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 9500,
        SEDAN: 8500,
        HATCHBACK: 8500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 8500,
        SEDAN: 7500,
        HATCHBACK: 7500,
      },
    },
  },
  DWARKA: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 9700,
        SEDAN: 8700,
        HATCHBACK: 8700,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 8500,
        SEDAN: 7500,
        HATCHBACK: 7500,
      },
    },
  },
  JUNAGADH: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 6000,
        SEDAN: 5000,
        HATCHBACK: 5000,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 5700,
        SEDAN: 4700,
        HATCHBACK: 4700,
      },
    },
  },
  PALANPUR: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 5000,
        SEDAN: 4000,
        HATCHBACK: 4000,
      },
    },
  },
  BARODA: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 3500,
        SEDAN: 2500,
        HATCHBACK: 2500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 5500,
        SEDAN: 4500,
        HATCHBACK: 4500,
      },
    },
  },
  SURAT: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 5800,
        SEDAN: 4800,
        HATCHBACK: 4800,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 12000,
        SEDAN: 11000,
        HATCHBACK: 11000,
      },
    },
  },
  BHAVNAGAR: {
    AHMEDABAD: {
      "ONE-WAY": {
        SUV: 4500,
        SEDAN: 3500,
        HATCHBACK: 3500,
      },
    },
    GANDHIDHAM: {
      "ONE-WAY": {
        SUV: 5600,
        SEDAN: 4600,
        HATCHBACK: 4600,
      },
    },
  },
} as const;

export const localPriceMatrix = {
  "8hr,80/km": {
    SUV: 3500,
    SEDAN: 2500,
    HATCHBACK: 2500,
  },
  "12hr,120/km": {
    SUV: 4200,
    SEDAN: 3200,
    HATCHBACK: 3200,
  },
};
