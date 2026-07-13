// Curated Unsplash furniture photos. All free under the Unsplash License.
// Pass through next/image (configured in next.config.ts).

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMG = {
  // Hero — local product cut-out (transparent/white bg). Drop the file at
  // /public/hero-sofa.png. Next/Image serves it as-is since unoptimized is on.
  heroInterior: "/hero-sofa.png",
  heroSofa: u("1555041469-a586c61ea9bc", 1400), // cream curved sofa, warm light
  // Featured products
  featuredLamps: u("1513506003901-1e6a229e2d15", 1000), // pair of warm lamps
  featuredChair: u("1567538096630-e0c55bd6374c", 1000), // wood lounge chair
  // Product grid
  productSofa: u("1567016526105-22da7c13161a", 800),
  productChair1: u("1592078615290-033ee584e267", 800), // sculptural chair
  productTable: u("1532372576444-dda954194ad0", 800), // round wood table
  productStool: u("1604578762246-41134e37f9cc", 800),
  productLamp: u("1513506003901-1e6a229e2d15", 800),
  productChair2: u("1581539250439-c96689b516dd", 800),
  // Flash sale collage
  flashA: u("1513519245088-0e12902e5a38", 600), // tall lamp
  flashB: u("1493663284031-b7e3aefcae8e", 600), // floor lamp
  flashC: u("1532372320572-cda25653a26d", 600), // vase
  // Testimonial portrait
  portrait: u("1544005313-94ddf0286df2", 400),
};
