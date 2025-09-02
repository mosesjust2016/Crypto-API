🚀 Solana Crypto API

A backend API for building a crypto wallet application with support for Solana (SOL).
This project allows users to:

🔑 Create wallets

💰 View balances

📤 Send SOL transactions

💸 Airdrop SOL (Devnet only)

💵 Trade & Cashout (future implementation)

The project is built using Express.js, MySQL, Docker, and documented with Swagger/OpenAPI.

📂 Project Structure

 ```
solana-crypto-api/
├── src/
│   ├── config/            # DB & Solana configuration
│   ├── controllers/       # API route controllers
│   ├── middleware/        # Auth & middleware
│   ├── models/            # Database models
│   ├── routes/            # Express routes
│   ├── utils/             # Helper utilities
│   ├── app.js             # Express app setup
│   ├── swagger.js         # Swagger setup
│   └── server.js          # Entry point
├── docker-compose.yml     # Docker services (API + MySQL)
├── Dockerfile             # API container
├── package.json           # Dependencies
├── README.md              # Project documentation
└── .env                   # Environment variables
```

⚙️ Features

Wallet Management

Create a Solana wallet for each user

Securely store public/private keys (with encryption)

Balance & Transactions

Get wallet balance

Send SOL to another wallet

Request SOL airdrops (Devnet only)

Authentication

JWT-based user authentication

Documentation

Swagger/OpenAPI auto-generated docs

Docker Support

API + MySQL run in Docker containers

🛠️ Tech Stack

Backend: Express.js

Database: MySQL (with Sequelize ORM)

Blockchain: Solana Web3.js SDK

Auth: JWT

Docs: Swagger (OpenAPI 3.0)

Deployment: Docker

🚀 Getting Started
1️⃣ Clone Repository

    git clone https://github.com/mosesjust2016/Crypto-API.git
    cd Crypto-API

2️⃣ Configure Environment

    Create a .env file:

    PORT=5000
    DB_HOST=db
    DB_USER=root
    DB_PASSWORD=yourpassword
    DB_NAME=solana_db
    JWT_SECRET=supersecretjwt
    SOLANA_NETWORK=devnet

3️⃣ Run with Docker

    docker-compose up --build


API: http://localhost:5000

Swagger Docs: http://localhost:5000/api-docs


4️⃣ Run Locally (without Docker)

    npm install
    npm run dev

📖 API Endpoints

| Method | Endpoint              | Description                       |
| ------ | --------------------- | --------------------------------- |
| POST   | `/api/auth/register`  | Register new user                 |
| POST   | `/api/auth/login`     | Login & get JWT                   |
| POST   | `/api/wallet/create`  | Create wallet                     |
| GET    | `/api/wallet`         | Get wallet details                |
| GET    | `/api/wallet/balance` | Get SOL balance                   |
| POST   | `/api/wallet/send`    | Send SOL                          |
| POST   | `/api/wallet/airdrop` | Request SOL airdrop (Devnet only) |



📘 Swagger Docs

Once running, access Swagger UI at:
👉 http://localhost:5000/api-docs



🔮 Roadmap

✅ Wallet management

✅ Balance & transaction support

✅ Docker + Swagger integration

🚧 Trading (Buy/Sell SOL)

🚧 Cashout to Fiat (Bank/Mobile Money APIs)


🤝 Contributing

Fork this repo

Create a feature branch (git checkout -b feature-name)

Commit changes (git commit -m "Add feature")

Push (git push origin feature-name)

Open a Pull Request

📜 License

MIT License.
