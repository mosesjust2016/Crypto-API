const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Crypto Wallet API",
      version: "1.0.0",
      description: "API for Solana wallet, trading and cashout",
    },
    servers: [
      {
        url: "http://localhost:5000/api/v1",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // files with swagger annotations
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };
