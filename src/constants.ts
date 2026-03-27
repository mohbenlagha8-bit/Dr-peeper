export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  flavorProfile: {
    subject: string;
    value: number;
    fullMark: number;
  }[];
  limitedEdition?: boolean;
  seoTitle: string;
  seoDescription: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "original",
    name: "Dr Pepper Original",
    description: "The classic blend of 23 unique flavors. A taste that's truly indescribable and uniquely satisfying.",
    image: "https://picsum.photos/seed/drpepper-original/600/800",
    flavorProfile: [
      { subject: 'Sweet', value: 80, fullMark: 100 },
      { subject: 'Spicy', value: 60, fullMark: 100 },
      { subject: 'Bold', value: 90, fullMark: 100 },
      { subject: 'Smooth', value: 70, fullMark: 100 },
      { subject: 'Zesty', value: 50, fullMark: 100 },
    ],
    seoTitle: "Dr Pepper Original | Unique Blend of 23 Flavors",
    seoDescription: "Experience the original taste of Dr Pepper. A unique blend of 23 flavors that has been a favorite for over a century."
  },
  {
    id: "cherry",
    name: "Dr Pepper Cherry",
    description: "The smooth taste of Dr Pepper with a burst of cherry flavor. Rich, dark, and perfectly balanced.",
    image: "https://picsum.photos/seed/drpepper-cherry/600/800",
    flavorProfile: [
      { subject: 'Sweet', value: 95, fullMark: 100 },
      { subject: 'Spicy', value: 40, fullMark: 100 },
      { subject: 'Bold', value: 85, fullMark: 100 },
      { subject: 'Smooth', value: 80, fullMark: 100 },
      { subject: 'Zesty', value: 45, fullMark: 100 },
    ],
    seoTitle: "Dr Pepper Cherry | Smooth Cherry Soda Flavor",
    seoDescription: "Discover the rich, dark taste of Dr Pepper Cherry. A smooth cherry twist on the classic 23-flavor blend."
  },
  {
    id: "cream-soda",
    name: "Dr Pepper & Cream Soda",
    description: "A delicious combination of Dr Pepper and smooth cream soda. Velvety, creamy, and absolutely indulgent.",
    image: "https://picsum.photos/seed/drpepper-cream/600/800",
    flavorProfile: [
      { subject: 'Sweet', value: 90, fullMark: 100 },
      { subject: 'Spicy', value: 30, fullMark: 100 },
      { subject: 'Bold', value: 75, fullMark: 100 },
      { subject: 'Smooth', value: 100, fullMark: 100 },
      { subject: 'Zesty', value: 20, fullMark: 100 },
    ],
    limitedEdition: true,
    seoTitle: "Dr Pepper & Cream Soda | Velvety Smooth Indulgence",
    seoDescription: "Indulge in the velvety smooth taste of Dr Pepper & Cream Soda. The perfect pairing of classic spice and creamy sweetness."
  },
  {
    id: "zero-sugar",
    name: "Dr Pepper Zero Sugar",
    description: "All the flavor of Dr Pepper, none of the sugar. The bold taste you love, with zero compromises.",
    image: "https://picsum.photos/seed/drpepper-zero/600/800",
    flavorProfile: [
      { subject: 'Sweet', value: 70, fullMark: 100 },
      { subject: 'Spicy', value: 65, fullMark: 100 },
      { subject: 'Bold', value: 95, fullMark: 100 },
      { subject: 'Smooth', value: 65, fullMark: 100 },
      { subject: 'Zesty', value: 55, fullMark: 100 },
    ],
    seoTitle: "Dr Pepper Zero Sugar | Bold Flavor, Zero Sugar",
    seoDescription: "Get the bold taste of Dr Pepper with zero sugar. The same unique 23-flavor blend, now with zero calories."
  }
];
