# 🛡️ SafePing

> A real-time messaging application focused on secure communication, user authentication, and private conversations.

SafePing is a full-stack messaging application built with React, TypeScript, FastAPI, and PostgreSQL. It provides real-time communication through WebSockets, session-based authentication, and encrypted message storage.

---

<div align="center">

![Frontend](https://img.shields.io/badge/Frontend-Live-00b894?style=for-the-badge&logo=vercel)
[![GitHub](https://img.shields.io/badge/Repository-GitHub-181717?style=for-the-badge&logo=github)](https://github.com/joaopedro236/safeping)

**Live Application:** https://safeping-rho.vercel.app

<p>
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,python,fastapi,postgres,git,github,vercel,pnpm&perline=6" alt="SafePing technologies" />
</p>

</div>

---

## 📖 About

SafePing is a real-time messaging platform designed to provide a straightforward communication experience while applying modern web development and backend engineering concepts.

The application combines a React and TypeScript frontend with a Python FastAPI backend. PostgreSQL handles persistent data, while WebSockets enable real-time communication between users.

Security is an important part of the project, with features such as Argon2 password hashing, cookie-based sessions, authentication middleware, and AES-GCM message encryption.

## ✨ Features

- 👤 User registration and account management
- 🔐 User authentication with session cookies
- 🔑 Password hashing with Argon2
- 🌐 Google authentication integration
- 🛡️ Google reCAPTCHA integration
- 💬 Real-time messaging using WebSockets
- 📨 Persistent conversation history
- 🔒 AES-GCM message encryption
- 🟢 Real-time typing indicators
- 🗑️ Message deletion
- 👥 User profile search
- 🖼️ Profile images
- 📱 Modern React interface
- ⚡ Asynchronous WebSocket communication
- 🗄️ PostgreSQL data persistence
- 🚦 IP-based request rate limiting

## 🏗️ Architecture

SafePing follows a frontend/backend architecture.

```mermaid
flowchart TD
    A["👤 User"] --> B["⚛️ React + TypeScript"]
    B -->|"HTTP Requests"| C["🚀 FastAPI"]
    B <-->|"WebSocket"| C
    C --> D["🔐 Authentication Middleware"]
    D --> E["🗄️ PostgreSQL"]
    C --> F["🔒 AES-GCM Encryption"]
    F --> E
```

### Application Flow

1. The user accesses the React frontend.
2. Authentication is performed through the FastAPI backend.
3. The backend validates the user's session cookie.
4. Authenticated users can retrieve profiles and conversations.
5. WebSockets establish real-time communication.
6. Messages are encrypted before being persisted in PostgreSQL.
7. Conversation history is retrieved and decrypted by the backend.

---

## 🛠️ Technologies & Tools

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Static typing |
| Vite | Development server and build tool |
| Tailwind CSS 4 | Styling |
| Base UI | UI primitives |
| Lucide React | Icons |
| HugeIcons | Additional icons |
| React Google reCAPTCHA | CAPTCHA integration |
| zxcvbn | Password strength estimation |
| pnpm | Package management |

### Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | REST API and WebSocket endpoints |
| Uvicorn | ASGI server |
| PostgreSQL | Relational database |
| Psycopg2 | PostgreSQL connectivity |
| Argon2 | Password hashing |
| Cryptography | AES-GCM encryption |
| WebSockets | Real-time communication |
| Google Auth | Google authentication |
| HTTPX | Asynchronous HTTP requests |
| python-dotenv | Environment configuration |

### Infrastructure

- Vercel — Frontend deployment
- PostgreSQL — Persistent database
- GitHub — Version control

---

## 🔐 Security

Security is one of the main technical aspects of SafePing.

### Authentication

- Session-based authentication.
- UUID session tokens.
- HTTP-only session cookies.
- Backend authentication middleware.
- Dedicated WebSocket authentication middleware.
- Google authentication integration.

### Password Protection

User passwords are hashed using **Argon2**, avoiding the storage of plaintext passwords.

### Message Encryption

SafePing uses **AES-GCM**, an authenticated encryption algorithm, to encrypt message contents before database persistence.

The encryption key is derived from the configured secret key using SHA-256.

### Additional Protections

- Google reCAPTCHA integration.
- CORS origin configuration.
- Parameterized SQL queries.
- IP-based request rate limiting.
- Session validation against PostgreSQL.

> Security controls are part of an ongoing development process. SafePing has not been independently security-audited and should not be considered a certified end-to-end encrypted messaging platform.

---

## ⚡ Real-Time Communication

SafePing uses WebSockets to support real-time conversations without requiring continuous HTTP polling.

### Supported Events

| Event | Description |
|---|---|
| `history` | Sends previous conversation messages |
| `message` | Delivers a new message |
| `typing` | Updates the typing indicator |
| `delete` | Notifies clients about message deletion |

### WebSocket Communication Flow

```mermaid
sequenceDiagram
    participant A as User A
    participant API as FastAPI
    participant DB as PostgreSQL
    participant B as User B

    A->>API: WebSocket Connection
    API->>API: Validate Session
    API->>DB: Retrieve Conversation History
    DB-->>API: Encrypted Messages
    API-->>A: Decrypted History

    A->>API: Send Message
    API->>API: Encrypt Message
    API->>DB: Persist Message
    DB-->>API: Message ID
    API-->>B: Deliver Message
```

### Message Persistence

Messages are stored in PostgreSQL, allowing conversation history to remain available after users disconnect.

---

## 📂 Project Structure

```text
SafePing/
│
├── API/
│   ├── Database/
│   │   ├── Conn/
│   │   └── Database/
│   │
│   ├── Routers/
│   │   ├── Chat/
│   │   └── User/
│   │
│   ├── Schema/
│   ├── Security/
│   │   ├── Crypt/
│   │   └── Middleware/
│   │
│   ├── Services/
│   ├── Validation/
│   ├── main.py
│   └── requirements.txt
│
├── src/
│   ├── Pages/
│   │   ├── Chat/
│   │   └── Register/
│   │
│   ├── components/
│   ├── Requisitions/
│   ├── App.tsx
│   └── main.tsx
│
├── public/
├── index.html
├── package.json
├── pnpm-lock.yaml
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- pnpm
- Python 3.10+
- PostgreSQL

### 1. Clone the Repository

```bash
git clone https://github.com/joaopedro236/safeping.git

cd safeping
```

### 2. Backend Setup

Navigate to the API directory:

```bash
cd API
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it:

**Windows:**

```powershell
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create an `.env` file inside the `API` directory.

```env
DATABASE_URL=your_postgresql_connection_string

FRONTEND_URLS=http://localhost:5173

KEY_RECAPTCHA=your_recaptcha_secret_key

VITE_ID_GOOGLE=your_google_client_id

key_crypt=your_encryption_secret
```

**Important:** These variable names must match the backend configuration. Keep all secret credentials private and never commit your `.env` file.

### 4. Start the Backend

From the `API` directory:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:

```text
http://localhost:8000
```

### 5. Frontend Setup

Open another terminal and return to the project root:

```bash
pnpm install
```

Create the frontend `.env` file:

```env
VITE_API_URL=http://localhost:8000
```

Start the development server:

```bash
pnpm dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## 📦 Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds the frontend for production |
| `pnpm preview` | Previews the production build |
| `pnpm lint` | Runs Oxlint |

---

## 🗄️ Database

SafePing uses PostgreSQL as its primary relational database.

The database stores user information, session tokens, and persistent chat messages.

The backend connects to PostgreSQL through Psycopg2 and uses a threaded connection pool.

The main database entities include:

### Users

- User ID
- Name
- Email
- Password hash
- Session token
- Profile image URL

### Messages

- Message ID
- Sender ID
- Receiver ID
- Encrypted message content
- Creation time

---

## 🌍 Deployment

### Frontend

The frontend is deployed using Vercel.

**Production URL:** https://safeping-rho.vercel.app

### Backend

The frontend communicates with the FastAPI backend through the configured `VITE_API_URL`.

For production deployment, configure the appropriate environment variables, PostgreSQL connection, CORS origins, and secure cookie settings.

---

## 🎯 Project Goals

SafePing was developed to explore and apply practical concepts in full-stack development, including:

- Real-time communication systems
- WebSocket connections
- Authentication and session management
- Password hashing
- Symmetric encryption
- REST API development
- PostgreSQL integration
- Asynchronous programming
- Frontend/backend integration
- Application security

---

## 🔮 Future Improvements

Potential areas for further development include:

- [ ] Conversation pagination
- [ ] Improved WebSocket authorization
- [ ] Message delivery and read receipts
- [ ] Online/offline presence
- [ ] Improved connection recovery
- [ ] Message search
- [ ] Session expiration and revocation improvements
- [ ] More comprehensive API documentation

---

## 👨‍💻 Author

**João Pedro**

- GitHub: [@joaopedro236](https://github.com/joaopedro236)
- Repository: [SafePing](https://github.com/joaopedro236/safeping)

---

<p align="center">
  Made with ❤️ using React, TypeScript, Python, FastAPI, and PostgreSQL.
</p>