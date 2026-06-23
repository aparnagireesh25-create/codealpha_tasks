// 1. Import the tools we need
const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client'); // Import Prisma
require('dotenv').config();

// 2. Initialize Express and Prisma
const app = express();
const prisma = new PrismaClient(); // This acts as our database connection manager

// 3. Enable Middleware
app.use(cors());
app.use(express.json());

// 4. Test Route
app.get('/', (req, res) => {
    res.send("Your CodeAlpha E-Commerce Server is running successfully!");
});

// 5. NEW ROUTE: Fetch all products from our database
// When our frontend requests http://localhost:5000/api/products, this runs!
app.get('/api/products', async (req, res) => {
    try {
        // Look into the database and pull all rows from the Product table
        const products = await prisma.product.findMany();
        // Send the product list back as JSON data
        res.json(products);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: "Something went wrong fetching products." });
    }
});

// 6. Define the port and start the server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});    
