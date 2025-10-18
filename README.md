# A-Guy Math Tutor Application

This project is a **A-Guy Math Tutor Applicationn** built with **Vite**. It supports creating chat rooms, sending messages, and integrating with a backend API (such as a Django FSM chatbot backend). The frontend is lightweight, fast, and easily customizable.

---

## Features

- List and create chat rooms
- Send and receive messages
- Display messages with user or bot sender
- Show images or files linked to messages
- Real-time updates (polling or WebSocket integration optional)
- Authentication support (token-based or session)

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Ibrahimkhalill/a_guy_frontend.git
cd a_guy_frontend
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open the app in your browser (default port 8001):

```
http://localhost:8001
```

---

## Project Structure

```
src/
  ├─ components/       # React components like ChatRoom, MessageList, ChatInput
  ├─ pages/            # Page-level components (Home, ChatRoomPage)
  ├─ assets/           # API calls (axios setup, endpoints)
  ├─ App.jsx           # Main app entry
  ├─ main.jsx          # React DOM render + Router
  └─ index.css/        # CSS or Tailwind styles
```

---

## API Integration

The app expects a backend API with endpoints similar to the Django FSM Chatbot:

| Endpoint         | Method | Description                      |
| ---------------- | ------ | -------------------------------- |
| `/rooms/`        | GET    | List all chat rooms for the user |
| `/rooms/`        | POST   | Create a new chat room           |
| `/rooms/<uuid>/` | GET    | Get chat room details            |
| `/messages/`     | GET    | List all messages                |
| `/messages/`     | POST   | Send a new message               |

## Usage

1. Login or provide token authentication to access the chat features.
2. Create a new chat room or select an existing one.
3. Send messages using the chat input field.
4. Messages from the bot can include links or images.
5. Optionally, integrate with WebSocket for real-time updates.

---

## Styling

- You can use CSS, SCSS, or TailwindCSS for styling.
- Components are designed to be modular and reusable.

---

## Build for Production

```bash
npm run build
```

- This will create a `dist/` folder ready for deployment.
- Serve using any static server like Nginx, Vercel, or Netlify.

---

## License

MIT License
