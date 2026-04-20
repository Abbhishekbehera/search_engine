import app from './app.js';
import { connectPinecone } from './config/pinecone.js';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const port = process.env.PORT || 3000;

const startServer = async () => {
  try {
    console.log('Starting server...');

    const index = await connectPinecone();

    app.locals.pineconeIndex = index;

    console.log('✅ Pinecone index initialized');

    app.listen(port, () => {
      console.log(`🚀 Server is running on port ${port}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();