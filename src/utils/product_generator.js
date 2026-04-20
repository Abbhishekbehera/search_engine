import faker from "@faker-js/faker"

export const generateFakeProduct = (i) => ({
  id: `prod_${i}`,
  productName: faker.commerce.productName(),
  category: faker.commerce.department(),
  description: faker.commerce.productDescription(),
  pricing: Number(faker.commerce.price({ min: 500, max: 100000 })),
  features: Array.from({ length: 4 }, () =>
    faker.commerce.productAdjective()
  ),
});