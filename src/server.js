const express = require("express");
const dotenv = require("dotenv");
const { swaggerUi, specs } = require("./src/config/swagger");

dotenv.config();

const app = express();
app.use(express.json());

// Swagger Docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

// Routes
const walletRoutes = require("./src/routes/walletRoutes");
app.use("/api/v1/wallet", walletRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
