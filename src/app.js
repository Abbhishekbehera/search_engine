import express from 'express'
import productRoutes from './routes/product_routes.js'

const app = express()

app.use(express.json())

// app.get('/', (req, res) => {
//   res.json({ message: 'SearchEngine API is running' })
// })

// Register product routes
app.use('/api/products', productRoutes)

export default app
