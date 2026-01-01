export type Gift = {
  id: 1 | 2 | 3 | 4;
  name: string;
  image: string;
  prizeImage: string;
};

export const GIFTS: Gift[] = [
  {
    id: 1,
    name: "Earbuds",
    image: "/gifts/gift1.svg",
    prizeImage: "/product/earbuds.jpeg",
  },
  {
    id: 2,
    name: "Pressure Cooker",
    image: "/gifts/gift2.svg",
    prizeImage: "/product/pressurecooker.jpg",
  },
  {
    id: 3,
    name: "Smart Watch",
    image: "/gifts/gift3.svg",
    prizeImage: "/product/smartwatch.jpg",
  },
  {
    id: 4,
    name: "Toaster",
    image: "/gifts/gift4.svg",
    prizeImage: "/product/toaster.jpeg",
  },
];
