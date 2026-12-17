🚀 ReadyToUse UI Components

Build faster. Design smarter. Ship beautiful interfaces.

ReadyToUse UI Components is a modern, developer-friendly UI component library that helps developers discover, preview, customize, and reuse ready-made UI components without building everything from scratch.

Browse a collection of modern UI elements, inspect their implementation, and copy reusable code directly into your projects.

---

✨ Features

- Extensive Component Library: Explore 400+ generated UI components across multiple categories.
- Live Component Preview: Inspect components before integrating them into your projects.
- Ready-to-Copy Code: Copy React + Tailwind CSS or pure HTML/CSS implementations.
- Smart Search: Quickly find components using keyword-based search.
- Category Filtering: Browse components by their respective categories.
- Tag-Based Discovery: Discover related components through popular tags.
- Bookmark System: Save your favorite components for quick access.
- Dark & Light Themes: Switch between themes for a comfortable browsing experience.
- Sorting Options: Sort components by popularity, newest additions, or alphabetical order.
- Infinite Scrolling: Load components dynamically while browsing.
- Usage Statistics: Track component popularity and copy counts.
- Responsive Interface: Enjoy a consistent experience across different screen sizes.

🛠️ Tech Stack

Technology| Purpose
React.js| Frontend development
Vite| Frontend build tool
Tailwind CSS| Styling and responsive design
Zustand| State management
TanStack Query| Server-state management and caching
Framer Motion| Animations
Lucide React| Icons
Node.js| Backend runtime
Express.js| REST API development
MongoDB| Database
Mongoose| Database modeling
Helmet| Security headers
Express Rate Limit| API request protection

📂 Project Structure

ReadyToUseUiComponents/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── store/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── seed/
│   │   ├── generators/
│   │   └── seedComponents.js
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── package.json
├── package-lock.json
└── README.md

⚙️ Getting Started

Follow these instructions to run the project locally.

Prerequisites

Make sure you have installed:

- Node.js (LTS recommended)
- npm
- MongoDB (local installation or MongoDB Atlas)
- Git

1. Clone the Repository

git clone https://github.com/AdarshPawade/ReadyToUseUiComponents.git

2. Navigate to the Project

cd ReadyToUseUiComponents

3. Install Dependencies

Install dependencies for the root project, frontend, and backend:

npm run install:all

4. Configure Environment Variables

Create a ".env" file inside the "server" directory.

PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/readytouse
NODE_ENV=development
CLIENT_URL=http://localhost:5173

Replace the MongoDB URI with your MongoDB Atlas connection string if you are using Atlas.

5. Seed the Database

Populate the component collection using the component generators:

npm run seed

6. Start the Application

Open two terminals from the project root.

Terminal 1 – Backend

npm run server

Terminal 2 – Frontend

npm run client

7. Open in Browser

Frontend: http://localhost:5173
Backend:  http://localhost:5000

---

🔌 API Documentation

The backend exposes REST API endpoints for retrieving components, statistics, tags, and tracking component copies.

Base URL

http://localhost:5000/api

Available Endpoints

Method| Endpoint| Description
GET| "/health"| Check server status
GET| "/components"| Fetch components
GET| "/components/:slug"| Fetch a single component
PATCH| "/components/:id/copy"| Increment copy count
GET| "/stats"| Retrieve platform statistics
GET| "/tags"| Retrieve popular tags

Component Filtering

The components endpoint supports query parameters:

GET /api/components?category=buttons

GET /api/components?search=gradient

GET /api/components?tag=modern&sort=copies&page=1&limit=24

Supported sorting options:

- "copies" – Most copied first.
- "newest" – Newest first.
- "az" – Alphabetical order.

---

🔒 Security Features

Security is an important part of the backend architecture.

- HTTP security headers using Helmet.
- Configurable CORS origin restrictions.
- Request sanitization against NoSQL injection and HTTP parameter pollution.
- API rate limiting to reduce excessive requests.
- Restricted request body size.
- Input validation for component identifiers.
- Centralized error handling without exposing internal stack traces.

---

🎯 Project Goals

The main objective of ReadyToUse UI Components is to reduce repetitive frontend development work.

Instead of spending time creating common UI elements from scratch, developers can:

1. Discover an existing component.
2. Preview its appearance.
3. Inspect its implementation.
4. Copy the required code.
5. Integrate it into their own application.

The platform aims to make frontend development faster, more accessible, and more efficient.

---

🤝 Contributing

Contributions, suggestions, and improvements are welcome!

1. Fork this repository.
2. Create a new branch.

git checkout -b feature/your-feature-name

3. Commit your changes.

git commit -m "Add: your feature description"

4. Push your branch.

git push origin feature/your-feature-name

5. Open a Pull Request.

---

📜 License

This project is licensed under the MIT License.

See the repository's license file for details.

---

👨‍💻 Author

Adarsh Pawade

GitHub: "@AdarshPawade" (https://github.com/AdarshPawade)

---

⭐ If you find this project useful, consider giving the repository a star!

Made with ❤️ to help developers build faster.
