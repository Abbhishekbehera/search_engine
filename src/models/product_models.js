import { v4 as uuidv4 } from 'uuid';

export class Product {
  constructor({
    id,
    productName,
    category,
    description = "",
    pricing,
    features = [],
  }) {
    // ✅ Auto-generate UUID if not provided
    this.id = id || uuidv4();

    this.productName = productName?.trim();
    this.category = category?.trim();
    this.description = description?.trim();
    this.pricing = Number(pricing);
    this.features = Array.isArray(features) ? features : [features];
  }

  getPineconeMetadata() {
    return {
      productName: this.productName,
      category: this.category,
      description: this.description,
      pricing: this.pricing,
      features: this.features,
    };
  }

  toSearchableString() {
    return `
      Product Name: ${this.productName}.
      Category: ${this.category}.
      Description: ${this.description}.
      Key Features: ${this.features.join(", ")}.
      Price: ₹${this.pricing}.
    `.replace(/\s+/g, " ").trim();
  }

  validate() {
    if (!this.id) throw new Error("Product ID is required");

    if (!this.productName || this.productName.length < 2) {
      throw new Error("Valid Product Name is required");
    }

    if (!this.category) {
      throw new Error("Product Category is required");
    }

    if (isNaN(this.pricing) || this.pricing < 0) {
      throw new Error("Valid pricing is required");
    }

    if (!Array.isArray(this.features)) {
      throw new Error("Features must be an array");
    }

    return true;
  }
}

export default Product;