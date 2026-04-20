import express from 'express';
import Product from '../models/product_models.js';
import { generateEmbedding } from '../utils/embed.js';

const router = express.Router();

router.post('/create-product', async (req, res) => {
    try {
        const index = req.app.locals.pineconeIndex;

        if (!index) {
            throw new Error('Pinecone index not initialized');
        }

        const product = new Product(req.body);
        product.validate();

        const text = product.toSearchableString();
        const vector = await generateEmbedding(text);

        console.log("VECTOR LENGTH:", vector.length);
        console.log("UPSERT PAYLOAD:", {
            id: product.id,
            vectorLength: vector?.length,
            metadata: product.getPineconeMetadata(),
        });
        await index.upsert({
            records: [
                {
                    id: String(product.id),
                    values: vector,
                    metadata: product.getPineconeMetadata(),
                },
            ],
            namespace: "",
        });
        res.status(200).json({
            success: true,
            data: { productId: product.id },
            message: 'Product indexed successfully',
        });

    } catch (err) {
        console.error(err);
        res.status(400).json({
            success: false,
            error: { message: err.message },
        });
    }
});

router.get('/product/:id', async (req, res) => {
    try {
        const index = req.app.locals.pineconeIndex;

        const result = await index.fetch({
            ids: [req.params.id],
        });

        res.status(200).json({
            success: true,
            data: result,
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: { message: err.message },
        });
    }
});

export default router;