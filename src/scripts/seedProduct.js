import { faker } from "@faker-js/faker";
import { v4 as uuidv4 } from "uuid";

const API_URL = "http://localhost:3000/api/products/create-product";

// ✅ Generate fake product with UUID
const generateFakeProduct = () => ({
  id: uuidv4(), // 🔥 UUID instead of prod_1
  productName: faker.commerce.productName(),
  category: faker.commerce.department(),
  description: faker.commerce.productDescription(),
  pricing: Number(faker.commerce.price({ min: 500, max: 100000 })),
  features: Array.from({ length: 4 }, () =>
    faker.commerce.productAdjective()
  ),
});

// ✅ Delay helper
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const seedProducts = async () => {
  console.log("🚀 Seeding 500 products with UUID...\n");

  let success = 0;
  let failed = 0;

  for (let i = 1; i <= 500; i++) {
    const product = generateFakeProduct();

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error?.message || "Request failed");
      }

      console.log(`✅ ${i}: ${product.productName} (${product.id})`);
      success++;

    } catch (err) {
      console.error(`❌ ${i}: Failed`, err.message);
      failed++;
    }

    // 🔥 Prevent overload (important for embedding model)
    await delay(100);
  }

  console.log("\n🎯 Done!");
  console.log(`✅ Success: ${success}`);
  console.log(`❌ Failed: ${failed}`);
};

seedProducts();