# 🤖 MultiAgentX — AI-Powered Multi-Agent Collaboration Platform

<div align="center">

[![Stars](https://img.shields.io/github/stars/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=ffd700)](https://github.com/RajChaudhary7706/MultiAgentX/stargazers)
[![Forks](https://img.shields.io/github/forks/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=00ffcc)](https://github.com/RajChaudhary7706/MultiAgentX/network/members)
[![Issues](https://img.shields.io/github/issues/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=ff6b6b)](https://github.com/RajChaudhary7706/MultiAgentX/issues)
[![Last Commit](https://img.shields.io/github/last-commit/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=9b5de5)](https://github.com/RajChaudhary7706/MultiAgentX/commits/main)
[![Repo Size](https://img.shields.io/github/repo-size/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=f15bb5)](https://github.com/RajChaudhary7706/MultiAgentX)
[![License](https://img.shields.io/github/license/RajChaudhary7706/MultiAgentX?style=for-the-badge&color=fee440)](LICENSE)

**MultiAgentX** is a next-generation microservices-based platform designed for automated task planning, collaboration, and orchestration across specialized autonomous AI agents. Built with robustness, security, and scalability in mind.

[Explore Docs](#-architecture) • [Report Bug](https://github.com/RajChaudhary7706/MultiAgentX/issues) • [Request Feature](https://github.com/RajChaudhary7706/MultiAgentX/issues)

</div>

---

## 📖 Table of Contents

- [🤖 Project Title & Description](#-multiagentx--ai-powered-multi-agent-collaboration-platform)
- [📖 Overview](#-overview)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [🏗️ Architecture](#️-architecture)
- [📁 Folder Structure](#-folder-structure)
- [🚀 Installation & Setup](#-installation--setup)
- [🔐 Environment Variables](#-environment-variables)
- [🔌 API Endpoints](#-api-endpoints)
- [🗄️ Database Design](#️-database-design)
- [🔄 Project Request Workflow](#-project-request-workflow)
- [📝 Logging Strategy](#-logging-strategy)
- [🚀 Docker & Redis Orchestration](#-docker--redis-orchestration)
- [🛡️ Security Best Practices](#️-security-best-practices)
- [📸 Screenshots](#-screenshots)
- [🚢 Deployment](#-deployment)
- [🎯 Future Improvements](#-future-improvements)
- [🤝 Contributing](#-contributing)
- [📄 License](#-license)
- [👤 Author](#-author)
- [🛠️ Troubleshooting & FAQ](#️-troubleshooting--faq)

---

## 📖 Overview

MultiAgentX is a secure, distributed multi-agent system built on a microservices architecture. It aims to solve the complexity of multi-agent execution, orchestration, and communication by decoupling operations into modular, independent services connected through a unified API Gateway.

### Key Objectives
* **Modular Agent Deployment**: Allow developers to plug in new specialized AI agents as standalone microservices.
* **Unified API Entrypoint**: Simplify client communication by proxying requests through a centralized gateway.
* **Secure Token Validation**: Authenticate all operations using Google Firebase on the client side and verify them on the backend via the Firebase Admin SDK.
* **High Performance Session Caching**: Offload session data state management to a fast, temporary Redis key-value memory store.

---

## ✨ Features

### 🔐 Authentication
* **Google Firebase Auth**: Leverages Google Identity Provider for frontend login dialogs.
* **Secure Session Cookies**: Passes `httpOnly`, `sameSite="strict"` session cookies to clients to safeguard credentials against Cross-Site Scripting (XSS) attacks.

### 🗄️ Database
* **Mongoose Models**: Enforces strict typing, database validation constraints, and auto-generated timestamp logs (`createdAt`/`updatedAt`) for user profiles.

### 🔌 Unified Routing
* **Reverse Proxy Gateway**: Utilizes `express-http-proxy` to distribute route traffic downstream without exposing service ports directly to the internet.

### ⚡ Caching (Redis)
* **Session Persistence**: Stores serialized JSON user session data under an ephemeral cache with a configurable Time-To-Live (TTL) expiration window (7 days).

### 🤖 Multi-Agent Orchestration
* **LangGraph Integration**: Uses a `StateGraph` router to orchestrate specialized AI agents for different tasks (Chat, Coding, Vision, Image Analyzer, PDF Generation, PDF RAG, PPT, and Web Search).

### 📄 PDF RAG & Image Analysis
* **PDF Question Answering (`pdfRag`)**: Extracts text from uploaded PDFs using `pdf-parse`, splits it with `RecursiveCharacterTextSplitter`, stores embeddings in **Pinecone** (`multiagentx`, `1024`-dim, OpenAI `text-embedding-3-small`) under per-conversation namespaces, and answers questions strictly from retrieved context.
* **Image Analyzer (`imageAnalyzer`)**: Accepts uploaded images via `multer` (up to 20MB, streamed through the gateway with `parseReqBody: false`) and analyzes them with OpenAI `gpt-4o-mini` vision.
* **Upload Preview UI**: `ChatInput` displays PDF icons or image thumbnails with file name, size, and a remove button before sending.

### 🧑‍💻 Code Artifacts & Responsive UI
* **Artifact Panel**: Displays generated code in **Monaco Editor** (`@monaco-editor/react`) with syntax highlighting, copy button, and a sandboxed live HTML/CSS/JS preview tab.
* **Responsive Mobile Drawer**: Collapsible sidebar on desktop and slide-over mobile navigation drawer with backdrop and close button.
* **Loading Animation**: Animated pulse indicator shown while an agent is generating a response.

### 📊 PowerPoint Generation
* **Presentation Agent**: Creates a six-slide presentation outline with concise talking points, then renders it as a downloadable `.pptx` file.
* **Polished Slide Design**: Uses a consistent navy-and-blue theme, a branded cover and closing slide, and numbered two-column content cards with readable typography.
* **Secure Downloads**: Uploads generated presentations to Amazon S3 and returns a time-limited signed download link.

### 💳 Billing & Credits (Razorpay)
* **Subscription Plans**: Supports `Free` (100 credits), `Starter` (₹199 / 500 credits), and `Pro` (₹499 / 1000 credits) plans with 30-day validity.
* **Razorpay Checkout**: Creates Razorpay orders via the Billing microservice, opens the checkout modal on the frontend, verifies HMAC-SHA256 payment signatures on the backend, and updates the user's plan and credits via the Auth Service.
* **Billing Drawer UI**: Displays the user's current plan, remaining credits progress bar, and upgrade options.
* **Credit Deduction**: Automatically deducts credits per agent call (`chat: 1`, `search: 5`, `coding/pdf/ppt/vision: 10`) and keeps the active Redis session in sync with MongoDB.

### 🐳 Containerization
* **Dockerized Infrastructure**: Includes a Docker Compose manifest to quickly bootstrap a localized Redis instance with port mappings.

---

## 🛠️ Tech Stack

### 💻 Frontend
* **Core Framework**: React 19 (Vite)
* **Styling**: Tailwind CSS v4 (ultra-fast utility-first compilation)
* **HTTP Client**: Axios (configured with CORS credentials support)
* **State Management**: Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
* **Payments**: Razorpay Checkout SDK
* **Code Editor**: Monaco Editor (`@monaco-editor/react`)
* **Animations**: Motion (`motion/react`)
* **Authentication**: Firebase Client SDK

### ⚙️ Backend
* **Runtime Environment**: Node.js
* **Framework**: Express.js (v5.x)
* **Gateway Proxy**: Express HTTP Proxy
* **Payments**: Razorpay Node SDK (`razorpay`)
* **HTTP Client (inter-service)**: Axios
* **Vector Store & RAG**: Pinecone (`@pinecone-database/pinecone`, `@langchain/pinecone`), `@langchain/textsplitters`, `pdf-parse`, OpenAI `text-embedding-3-small` (`1024`-dim)
* **File Uploads**: Multer (`multipart/form-data`, PDFs & images up to 20MB)
* **Caching Client**: ioredis
* **Presentation Generation**: PptxGenJS creates PowerPoint files; the AWS SDK uploads them to S3 for signed downloads.

### 🗄️ Database
* **Database engine**: MongoDB Atlas (Cloud) / Local MongoDB Server
* **ORM/ODM Layer**: Mongoose

### 🔑 Credentials & Security
* **Identity Verification**: Google Firebase Admin SDK

### 🚢 Infrastructure & Dev Tools
* **Service Coordination**: Docker & Docker Compose
* **Process Watcher**: Nodemon

---

## 🏗️ Architecture

The platform separates the presentation, routing, and business logic into three distinct layers.

```mermaid
graph TD
    Client[React Frontend Client] -->|HTTP Requests /api/*| Gateway[API Gateway :8000]
    Gateway -->|Forwarded Auth Traffic| AuthService[Auth Service :8001]
    Gateway -->|Forwarded Chat Traffic| ChatService[Chat Service :8002]
    Gateway -->|Forwarded Agent Traffic| AgentService[Agent Service :8003]
    Gateway -->|Forwarded Billing Traffic| BillingService[Billing Service :8004]
    AuthService -->|1. Verifies token signature| Firebase[Firebase Admin Auth]
    AuthService -->|2. Queries / Writes profiles| MongoDB[(MongoDB Atlas)]
    AuthService -->|3. Saves Session State| Redis[(Redis Cache :6379)]
    ChatService -->|Reads / Writes Messages| MongoDB
    BillingService -->|Creates Orders / Verifies| Razorpay[Razorpay API]
    BillingService -->|Stores Payments| MongoDB
    BillingService -->|Updates Plan & Credits| AuthService
    AgentService -->|Orchestrates| Router[LangGraph Router]
    Router -->|Routes to| ChatAgent(Chat Agent)
    Router -->|Routes to| CodingAgent(Coding Agent)
    Router -->|Routes to| VisionAgent(Vision Agent)
    Router -->|Routes to| SearchAgent(Search Agent)
    Router -->|Routes to| PDFAgent(PDF Agent)
    Router -->|Routes to| PDFRagAgent(PDF RAG Agent)
    Router -->|Routes to| ImageAnalyzer(Image Analyzer)
    Router -->|Routes to| PPTAgent(PPT Agent)
    PDFRagAgent -->|Embeddings & Search| Pinecone[(Pinecone Vector DB)]
```

### Component Breakdown
1. **Frontend Client**: Manages login buttons, coordinates authentication state, and renders responsive Tailwind-styled views.
2. **API Gateway (`:8000`)**: The single entrypoint for frontend requests. Resolves CORS permissions, processes incoming cookies, handles custom header injection via `proxyWithHeader`, and handles reverse proxying.
3. **Auth Service (`:8001`)**: Validates Firebase credentials, persists user profiles inside MongoDB, handles session generation/revocation, and communicates with Redis.
4. **Chat Service (`:8002`)**: Manages conversations and message histories using Mongoose models, tracking context for the user interactions.
5. **Agent Service (`:8003`)**: Implements LangChain and LangGraph to route queries to specialized agents (`chat`, `coding`, `vision`, `imageAnalyzer`, `pdf`, `pdfRag`, `ppt`, and `search`) based on user intent and uploaded file type. Uses **Multer** for PDF/image uploads and **Pinecone** for PDF RAG vector storage.
6. **Billing Service (`:8004`)**: Handles plan definitions, Razorpay order creation, HMAC-SHA256 payment verification, payment records in MongoDB, and plan/credit updates via the Auth Service.

---

## 📁 Folder Structure

Below is the directory tree of the MultiAgentX project:

```text
MultiAgentX
├── backend                     # [Backend Docs](./backend/README.md)
│   ├── docker-compose.yml      # Orchestrates local Redis service container
│   ├── gateway                 # [Gateway Docs](./backend/gateway/README.md)
│   │   ├── controllers         # User data and profile retrieval
│   │   ├── middleware          # Authentication protection logic
│   │   ├── utils
│   │   │   └── proxyWithHeader.js # Middleware for authenticated proxy forwarding
│   │   ├── index.js            # Entry point for the Express API Gateway
│   │   ├── package.json        # Gateway routing dependencies
│   │   └── .env                # Gateway environmental configs
│   ├── services                # [Services Docs](./backend/services/README.md)
│   │   ├── agent               # [Agent Service Docs](./backend/services/agent/README.md)
│   │   │   ├── agents          # Custom LangChain agents (chat, coding, search, vision, imageAnalyzer, pdf, pdfRag, ppt)
│   │   │   ├── config          # DB, LLM models, embeddings, Pinecone vectorDb, multer, memory, tavily
│   │   │   ├── graph           # LangGraph workflow, state, and router definitions
│   │   │   ├── utils           # Helpers (deductCredits, generatePdf, generatePpt, S3 upload/download)
│   │   │   ├── index.js        # Main microservice port listener
│   │   │   ├── package.json    # Agent microservice dependency manifest
│   │   │   └── .env            # Agent Service keys
│   │   ├── auth                # [Auth Service Docs](./backend/services/auth/README.md)
│   │   │   ├── config
│   │   │   │   ├── db.js       # Mongoose MongoDB connection script
│   │   │   │   └── firebase.js # Firebase Admin initialization cert wrapper
│   │   │   ├── controllers
│   │   │   │   └── auth.controller.js # Login, registration, and logout handlers
│   │   │   ├── models
│   │   │   │   └── user.model.js      # Mongoose schema mapping user attributes
│   │   │   ├── routes
│   │   │   │   └── auth.router.js     # Endpoint routes for authentication
│   │   │   ├── index.js        # Main microservice port listener
│   │   │   ├── package.json    # Auth microservice dependency manifest
│   │   │   └── .env            # Auth Service database keys
│   │   ├── billing             # Billing & Payments Service (:8004)
│   │   │   ├── config
│   │   │   │   ├── db.js       # Mongoose MongoDB connection script
│   │   │   │   ├── Plans.js    # Plan definitions (free, starter, pro)
│   │   │   │   └── razorpay.js # Razorpay SDK instance configuration
│   │   │   ├── controllers
│   │   │   │   └── billing.controller.js # Order creation & payment verification
│   │   │   ├── models
│   │   │   │   └── payment.model.js      # Mongoose schema for payment records
│   │   │   ├── routes
│   │   │   │   └── billing.route.js      # Billing API routes
│   │   │   ├── index.js        # Billing microservice port listener
│   │   │   ├── package.json    # Billing microservice dependencies
│   │   │   └── .env            # Billing Service configuration
│   │   └── chat                # [Chat Service Docs](./backend/services/chat/README.md)
│   │       ├── config
│   │       │   └── db.js       # Mongoose MongoDB connection script
│   │       ├── controllers
│   │       │   └── chat.controller.js # Chat logic handlers
│   │       ├── models
│   │       │   ├── conversation.model.js # Conversation schema
│   │       │   └── message.model.js      # Message schema
│   │       ├── routes
│   │       │   └── chat.route.js      # Chat interaction routes
│   │       ├── index.js        # Chat microservice port listener
│   │       ├── package.json    # Chat microservice dependencies
│   │       └── .env            # Chat Service configuration
│   └── shared                  # [Shared Docs](./backend/shared/README.md)
│       └── redis
│           └── redis.js        # Shared ioredis connector instance
├── frontend                    # [Frontend Docs](./frontend/README.md)
│   ├── public                  # Static folder assets
│   ├── src
│   │   ├── assets              # Images, vector graphics, and logos
│   │   ├── components          # UI components (Nav, SideBar, ChatArea, ChatInput, BillingDrawer, Artifact, etc.)
│   │   ├── features            # API helper functions (createOrder, verifyPayment, sendMessage, etc.)
│   │   ├── pages
│   │   │   └── Home.jsx        # Main dashboard screen
│   │   ├── redux               # Redux Toolkit store and slices (user, conversation, message)
│   │   ├── utils
│   │   │   └── axios.js        # Instantiated Axios wrapper with withCredentials
│   │   ├── App.jsx             # Main router and component manager
│   │   ├── index.css           # Global stylesheet loading Tailwind directive
│   │   └── main.jsx            # Mounts React components to the root DOM hook
│   ├── .env                    # Frontend connection configs
│   ├── index.html              # HTML DOM entry script (includes Razorpay checkout SDK)
│   ├── package.json            # Vite, React, and styles manifest
│   └── vite.config.js          # Custom Vite compiler directives
└── README.md
```

---

## 🚀 Installation & Setup

### 📦 Prerequisites
* **Node.js** v18.0.0 or higher
* **NPM** v9.0.0 or higher
* **Docker Desktop** installed and running (for Redis)
* A **Firebase Project** configured with Google Authentication enabled

---

### 🛠️ Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/RajChaudhary7706/MultiAgentX.git
cd MultiAgentX
```

#### 2. Start the Redis Cache
Run the Docker Compose command inside the `backend` folder to spin up the local Redis container:
```bash
cd backend
docker-compose up -d
```

#### 3. Install Backend Dependencies
Install node modules for both the Gateway and the Auth Service:
```bash
# Install Gateway modules
cd gateway
npm install

# Install Auth Service modules
cd ../services/auth
npm install

# Install Chat Service modules
cd ../chat
npm install

# Install Agent Service modules
cd ../agent
npm install

# Install Billing Service modules
cd ../billing
npm install
```

#### 4. Setup Authentication Credentials
* Navigate to the **Firebase Console**.
* Go to **Project Settings** > **Service Accounts**.
* Click **Generate New Private Key**, saving the downloaded JSON file as `backend/services/auth/serviceAccountKey.json`.

#### 5. Install Frontend Dependencies
```bash
cd ../../../frontend
npm install
```

#### 6. Run the Application
Start the services in separate terminal windows:

**Terminal 1: Start API Gateway**
```bash
cd backend/gateway
npm run dev
```

**Terminal 2: Start Auth Service**
```bash
cd backend/services/auth
npm run dev
```

**Terminal 3: Start Chat Service**
```bash
cd backend/services/chat
npm run dev
```

**Terminal 4: Start Agent Service**
```bash
cd backend/services/agent
npm run dev
```

**Terminal 5: Start Billing Service**
```bash
cd backend/services/billing
npm run dev
```

**Terminal 6: Start Frontend Client**
```bash
cd frontend
npm run dev
```

Your browser should open and display the React client running on the local port.

---

## 🔐 Environment Variables

Ensure you create `.env` files in each service directory with the configurations below.

<details>
<summary>🔑 Click to view Gateway Environment variables (.env)</summary>

Create file at `backend/gateway/.env`:
```env
PORT=8000
AUTH_SERVICE_URL="http://localhost:8001"
CHAT_SERVICE_URL="http://localhost:8002"
AGENT_SERVICE_URL="http://localhost:8003"
BILLING_SERVICE_URL="http://localhost:8004"
FRONTEND_URL="http://localhost:5173"
REDIS_URL="redis://localhost:6379"
```
* `PORT`: Listening port for the Gateway server.
* `AUTH_SERVICE_URL`: Port routing path for the Auth Service.
* `CHAT_SERVICE_URL`: Port routing path for the Chat Service.
* `AGENT_SERVICE_URL`: Port routing path for the Agent Service.
* `BILLING_SERVICE_URL`: Port routing path for the Billing Service.
* `FRONTEND_URL`: URL of the React client (used to bind CORS permissions).
* `REDIS_URL`: URL to connect to the Redis instance.

</details>

<details>
<summary>🔑 Click to view Auth Service Environment variables (.env)</summary>

Create file at `backend/services/auth/.env`:
```env
PORT=8001
MONGODB_URL="mongodb+srv://<username>:<password>@cluster.mongodb.net/multiagentx"
REDIS_URL="redis://localhost:6379"
```
* `PORT`: Port where the Auth Service listens.
* `MONGODB_URL`: Remote Atlas connection endpoint.
* `REDIS_URL`: Connection string mapping local Redis socket.

</details>

<details>
<summary>🔑 Click to view Chat Service Environment variables (.env)</summary>

Create file at `backend/services/chat/.env`:
```env
PORT=8002
MONGODB_URL="mongodb+srv://<username>:<password>@cluster.mongodb.net/multiagentx"
```
* `PORT`: Port where the Chat Service listens.
* `MONGODB_URL`: Remote Atlas connection endpoint.

</details>

<details>
<summary>🔑 Click to view Agent Service Environment variables (.env)</summary>

Create file at `backend/services/agent/.env`:
```env
PORT=8003
MONGODB_URL="mongodb://localhost:27017"
OPENAI_API_KEY="your-openai-api-key"
GOOGLE_API_KEY="your-google-api-key"
AWS_REGION="your-aws-region"
AWS_ACCESS_KEY_ID="your-aws-access-key-id"
AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
AWS_BUCKET_NAME="your-s3-bucket-name"
PINECONE_API_KEY="your-pinecone-api-key"
PINECONE_INDEX="multiagentx"
```
* `PORT`: Port where the Agent Service listens.
* `MONGODB_URL`: MongoDB connection endpoint.
* `OPENAI_API_KEY`: API key for OpenAI chat, vision (`gpt-4o-mini`), and embeddings (`text-embedding-3-small`, `1024`-dim).
* `GOOGLE_API_KEY`: API key for Google GenAI LangChain integration.
* `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, and `AWS_BUCKET_NAME`: AWS S3 configuration used to store generated PowerPoint, PDF, and image files and create signed download links.
* `PINECONE_API_KEY` & `PINECONE_INDEX`: Pinecone credentials for the standard dense vector index (`dimension: 1024`, `metric: cosine`) used by the PDF RAG agent.

</details>

<details>
<summary>🔑 Click to view Billing Service Environment variables (.env)</summary>

Create file at `backend/services/billing/.env`:
```env
PORT=8004
MONGODB_URL="mongodb://localhost:27017"
AUTH_SERVICE="http://localhost:8001"
RAZORPAY_KEY_ID="your-razorpay-key-id"
RAZORPAY_KEY_SECRET="your-razorpay-key-secret"
```
* `PORT`: Port where the Billing Service listens.
* `MONGODB_URL`: MongoDB connection endpoint for storing payment records.
* `AUTH_SERVICE`: Base URL of the Auth Service used to update user plans and credits after payment verification.
* `RAZORPAY_KEY_ID` & `RAZORPAY_KEY_SECRET`: Razorpay API credentials for creating orders and verifying payment signatures.

</details>

<details>
<summary>🔑 Click to view Frontend Client Environment variables (.env)</summary>

Create file at `frontend/.env`:
```env
VITE_FIREBASE_API_KEY="AIzaSyYourApiKeyHere"
VITE_SERVER_URL="http://localhost:8000"
VITE_RAZORPAY_KEY_ID="your-razorpay-key-id"
```
* `VITE_FIREBASE_API_KEY`: Client token key needed to initialize Firebase auth widgets.
* `VITE_SERVER_URL`: Base Axios configuration endpoint pointing to the API Gateway.
* `VITE_RAZORPAY_KEY_ID`: Public Razorpay key ID used to launch the Checkout popup.

</details>

---

## 🔌 API Endpoints

All external HTTP traffic queries target the API Gateway (`:8000`).

| HTTP Method | Gateway Endpoint | Target Microservice | Description | Auth Required |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | Gateway | Verifies gateway server status. | No |
| **GET** | `/api/me` | Gateway | Retrieves current authenticated user context. | Yes |
| **GET** | `/api/auth` | Auth Service | Verifies authentication microservice status. | No |
| **POST** | `/api/auth/login` | Auth Service | Verifies Google ID Token, logs/registers user, and issues a session cookie. | Yes (Firebase token) |
| **GET** | `/api/auth/logout` | Auth Service | Clears cookie session headers and removes user state from Redis store. | Yes (Cookie session ID) |
| **POST** | `/api/auth/update-plan` | Auth Service | Internal endpoint called by the Billing Service to update a user's plan and credits after payment. | Internal |
| **POST** | `/api/auth/deduct-credits` | Auth Service | Internal endpoint called by agents to deduct credits and sync the active Redis session. | Internal |
| **GET/POST** | `/api/chat/*` | Chat Service | Specific endpoints: `/create-conversation`, `/get-conversation`, `/update-conversation`, `/save-message`, `/get-message/:id`. Proxied securely. | Yes |
| **POST** | `/api/agent/chat` | Agent Service | Accepts JSON or `multipart/form-data` (PDF/image upload). Entrypoint for the LangGraph router and specialized agents (`chat`, `coding`, `vision`, `imageAnalyzer`, `pdf`, `pdfRag`, `ppt`, `search`). | Yes |
| **POST** | `/api/billing/create-order` | Billing Service | Creates a Razorpay order for the selected plan (`starter` or `pro`) and saves a pending payment record. | Yes |
| **POST** | `/api/billing/verify-payment` | Billing Service | Verifies Razorpay HMAC-SHA256 signature, marks payment as `paid`, and updates the user's plan & credits. | Yes |

---

## 🗄️ Database Design

We use MongoDB and Mongoose structures to manage user identities.

### Schema: `User`
```javascript
{
  firebaseUid: { type: String, unique: true }, // Verified UID from Google
  name: { type: String },                      // User display name
  email: { type: String },                     // User registration email
  avatar: { type: String },                    // Profile photo URL
  plan: { type: String, default: "free" },     // Active subscription plan
  credits: { type: Number, default: 100 },     // Remaining credits
  tottalCredits: { type: Number, default: 100 }, // Total plan credits
  planExpireAt: { type: Date },                // Plan expiration date
  createdAt: { type: Date },                   // Managed automatically by timestamps:true
  updatedAt: { type: Date }
}
```

### Schema: `Payment`
```javascript
{
  userId: { type: String, required: true },              // Owner of the payment
  orderId: { type: String, required: true },             // Razorpay order ID
  paymentId: { type: String },                           // Razorpay payment ID (after checkout)
  amount: { type: Number },                              // Plan amount (INR)
  currency: { type: String, default: "INR" },            // Payment currency
  credits: { type: Number },                             // Credits granted by the plan
  plan: { type: String },                                // Plan ID (starter, pro)
  status: { type: String, enum: ["created", "paid", "failed"], default: "created" },
  createdAt: { type: Date },
  updatedAt: { type: Date }
}
```

### Schema: `Conversation`
```javascript
{
  title: { type: String, default: "New Chat" }, // Title of the conversation
  userId: { type: String },                     // Owner of the conversation
  createdAt: { type: Date },
  updatedAt: { type: Date }
}
```

### Schema: `Message`
```javascript
{
  conversationId: { type: ObjectId, ref: "Conversation" }, // Reference to the parent conversation
  role: { type: String, enum: ["user", "assistant"] },     // Role of the sender
  content: { type: String },                               // Text content of the message
  images: [{ type: String }],                              // Optional array of image attachments
  createdAt: { type: Date },
  updatedAt: { type: Date }
}
```

---

## 🔄 Project Request Workflow

Here is how a standard login request flows through the MultiAgentX backend:

```mermaid
sequenceDiagram
    autonumber
    actor User as Client (React App)
    participant GW as API Gateway (:8000)
    participant Auth as Auth Service (:8001)
    participant FB as Firebase Admin
    participant DB as MongoDB
    participant RD as Redis Store

    User->>GW: POST /auth/login { token }
    Note over GW: Gateway checks CORS and routes downstream
    GW->>Auth: Proxy Forward: POST /login
    Auth->>FB: verifyIdToken(token)
    FB-->>Auth: ID Token Validated (User Info returned)
    Auth->>DB: User.findOne({ firebaseUid })
    alt User does not exist in Database
        Auth->>DB: User.create()
    end
    Auth->>RD: Save session details: session-{sessionId}
    Note over Auth: Generate Session UUID and Cookie Header
    Auth-->>GW: Send Response (User object + Set-Cookie headers)
    GW-->>User: 200 OK + httpOnly Cookie
```

1. **Client Action**: Client logs in with popup, receives token from Firebase, and sends a `POST` request to `/auth/login`.
2. **Gateway Route**: Gateway receives request on Port `8000` and proxies it to Auth Service on Port `8001`.
3. **Controller Handling**: The Auth Router hits `login()` controller in `auth.controller.js`.
4. **Credential Check**: Controller verifies the signature using the Firebase Admin configuration.
5. **Persistence**: Controller searches MongoDB; if user is new, it persists the user data.
6. **State Creation**: Generates a session ID, saves serialized user metadata in Redis with a 7-day expiration, and generates cookie headers.
7. **Response Distribution**: Returns the user data and appends `Set-Cookie` header to establish stateful connection.

---

## 📝 Logging Strategy

* **Morgan HTTP Middleware**: Log traffic output from routes is output locally within console headers (installed on API Gateway).
* **[TODO / Production Plan]**: Integrate **Winston Logger** to output service-level error buffers directly into persistent files (`logs/error.log` and `logs/combined.log`).
* **[TODO / Production Plan]**: Generate and append correlation UUID keys on the gateway to track transactions across multiple services.

---

## 🚀 Docker & Redis Orchestration

Redis is orchestrated using Docker Compose to ensure a predictable environment.

```yaml
services:
  redis:
    image: redis
    ports:
      - "6379:6379"
```

To run Docker in background:
```bash
docker-compose up -d
```
To check status of the container:
```bash
docker ps
```
To tear down the service:
```bash
docker-compose down
```

---

## 🛡️ Security Best Practices

* **HTTP-Only Cookies**: Prevents client-side scripts (XSS attacks) from reading user sessions.
* **CORS Restriction**: Sets gateway endpoints to accept requests exclusively from the designated client host `FRONTEND_URL`.
* **State Verification**: Restricts unauthorized backend actions by requiring valid Firebase authentication credentials.
* **Strict Cookies**: Sets cookies to use `sameSite="strict"` rules to guard against Cross-Site Request Forgery (CSRF).

---

## 📸 Screenshots

| View Description | Visual Mockup / Interface |
| :--- | :--- |
| **Authentication Screen** | `[Placeholder: Add UI Landing Image Here]` |
| **Active MongoDB Databases** | `[Placeholder: Add MongoDB Compass Database Collections View Here]` |
| **Redis Sessions** | `[Placeholder: Add Redis Desktop Manager Active Session Keys View Here]` |

---

## 🚢 Deployment

### 1. Frontend
The frontend React project is ready for quick deployment on **Vercel**:
* Connect the repository to Vercel.
* Configure `VITE_SERVER_URL` pointing to your hosted API Gateway endpoint.

### 2. Backend Gateway & Microservices
The backend node microservices are ready to run on platforms like **Render**, **Railway**, or AWS EC2:
* Configure your env settings mapping private keys and connection URLs.
* Ensure your Redis endpoint is correctly configured in your Auth service environment variable `REDIS_URL`.

---

## 🎯 Future Improvements

- [x] Add Orchestrator microservice for task coordination (Implemented via LangGraph router).
- [x] Add Chat Agent with LLM (Ollama / Gemini) integration.
- [ ] Add websocket layer to push agent logs to frontend in real time.
- [ ] Implement Winston production logger and Correlation IDs.
- [ ] Enable rate-limiting middleware (`express-rate-limit`) on Gateway.

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create.

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

## 👤 Author

* **Raj Chaudhary**
  * GitHub: [@RajChaudhary7706](https://github.com/RajChaudhary7706)
  * Email: rcexpress7706@gmail.com

---

## 🛠️ Troubleshooting & FAQ

#### Q1: React client displays a blank screen or a developer console error about Home component not found
* **Solution**: Ensure your imports in [src/App.jsx](file:///c:/Projects/MultiAgentX/frontend/src/App.jsx) are resolved. Check that you have imported the Home component correctly from `./pages/Home` and that there are no duplicate default exports inside [src/pages/Home.jsx](file:///c:/Projects/MultiAgentX/frontend/src/pages/Home.jsx).

#### Q2: Express API Gateway throws CORS policy errors when making requests
* **Solution**: Verify that `FRONTEND_URL` in [backend/gateway/.env](file:///c:/Projects/MultiAgentX/backend/gateway/.env) exactly matches the URL of your React frontend application, and does not have a trailing slash.

#### Q3: Database connection fails on the Auth Service
* **Solution**: Check that the MongoDB connection string in [backend/services/auth/.env](file:///c:/Projects/MultiAgentX/backend/services/auth/.env) is correct. Ensure your database IP whitelist permissions in MongoDB Atlas allow access from your current network.

#### Q4: Axios requests fail with Network Error
* **Solution**: Ensure all backend microservices are up and running, and the API Gateway is online on port 8000.

#### Q5: Billing requests return `500` with `AggregateError [ECONNREFUSED]`
* **Solution**: Start the Billing Service on port `8004` (`cd backend/services/billing && npm run dev`) and confirm `BILLING_SERVICE_URL="http://localhost:8004"` is set in `backend/gateway/.env`. Also verify your frontend calls `/api/billing/create-order` (matching `billing.route.js`).