🛍️ FashionMart

FashionMart is a full-stack e-commerce web application built with React (Vite) for the frontend and Node.js/Express + MongoDB for the backend.
It allows users to browse products, sign up/login, and manage their shopping cart.

🚀 Features

User authentication (Signup/Login)

Browse and view products

Add/remove items from cart

Cart badge with item count

Responsive design with Tailwind CSS

Backend API with Express + MongoDB

🛠️ Tech Stack

Frontend

React (Vite)

React Router DOM

Tailwind CSS

Lucide React Icons

Backend

Node.js

Express.js

MongoDB + Mongoose

📂 Project Structure
fashionMart/
│
├── fashionMart_Frontend/   # Frontend code (React + Vite)
│   ├── src/
│   │   ├── pages/          # Pages (Signup, Login, etc.)
│   │   ├── components/     # Reusable components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── fashionMart_Backend/    # Backend code (Express + MongoDB)
│   ├── models/             # Database models
│   ├── routes/             # API routes
│   ├── server.js           # Entry point
│   ├── package.json
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the repo
git clone https://github.com/yourusername/fashionMart.git
cd fashionMart

2️⃣ Backend Setup
cd fashionMart_Backend
npm install


Create a .env file inside fashionMart_Backend/:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key


Run the backend:

npm run dev


By default runs on http://localhost:5000

3️⃣ Frontend Setup
cd ../fashionMart_Frontend
npm install


Run the frontend:

npm run dev


By default runs on http://localhost:5173

🛒 Usage

Visit http://localhost:5173

Signup/Login

Browse products

Add items to cart

View cart with dynamic badge count

🤝 Contributing

Contributions are welcome!

Fork the repo

Create a feature branch

Submit a pull request

📜 License

This project is licensed under the MIT License.