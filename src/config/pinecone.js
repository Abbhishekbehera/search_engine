import { Pinecone } from '@pinecone-database/pinecone';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

if (!process.env.pinecone_db_secret_key) {
  console.error('ERROR: pinecone_db_secret_key not found');
  process.exit(1);
}

const pinecone = new Pinecone({
  apiKey: process.env.pinecone_db_secret_key,
});

export const INDEX_NAME = process.env.index_name;

export const connectPinecone = async () => {
  try {
    const listIndexes = await pinecone.listIndexes();

    const existingIndex = listIndexes.indexes?.find(
      (idx) => idx.name === INDEX_NAME
    );

    if (!existingIndex) {
      console.log("⚠️ Creating index (384)...");

      await pinecone.createIndex({
        name: INDEX_NAME,
        dimension: 384,
        metric: 'cosine',
        spec: {
          serverless: {
            cloud: 'aws',
            region: 'us-east-1',
          },
        },
      });

      console.log("⏳ Waiting for index to be ready...");

      let isReady = false;
      while (!isReady) {
        const desc = await pinecone.describeIndex(INDEX_NAME);
        isReady = desc.status?.ready;

        if (!isReady) {
          await new Promise((res) => setTimeout(res, 2000));
        }
      }

      console.log("✅ Index is ready");
    } else {
      console.log("✅ Index already exists");
    }

    return pinecone.Index(INDEX_NAME); // ✅ CORRECT METHOD

  } catch (error) {
    console.error('❌ Pinecone error:', error);
    process.exit(1);
  }
};

export default pinecone;