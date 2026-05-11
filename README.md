# WebSocket Messaging

A lightweight, real-time multi-client messaging application built with Node.js and WebSockets.

## Features

- **Real-time Communication:** Instant message delivery across all connected clients.
- **Multi-client Support:** Multiple users can join the chat room simultaneously.
- **Connection Status:** Live indicator showing connection status (Connected/Disconnected).
- **System Messages:** Notifications for client connections.
- **User Identification:** Customizable display names for users.
- **Message History:** Scrolling message container with timestamps.
- **Modern UI:** Clean, responsive sidebar and chat layout.

## Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher recommended)
- A modern web browser

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd websocket_messaging
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Usage

### 1. Start the Server

Run the following command to start the WebSocket server:

```bash
node server.js
```

The server will start listening on `ws://localhost:5050`.

### 2. Open the Client

Open `client.html` in one or more browser tabs.

- Enter your display name in the sidebar.
- Type a message in the input field at the bottom.
- Press "Send" or hit Enter to broadcast your message to all connected clients.

## Architecture

- **Server (`server.js`):** Built using the `ws` library. It manages WebSocket connections and broadcasts any incoming message to all currently active clients.
- **Client UI (`client.html`, `style.css`):** A responsive interface for user interaction.
- **Client Logic (`client.js`):** Handles the WebSocket connection to the server, parses incoming JSON messages, and dynamically updates the DOM to display messages.

## Technical Details

- **Port:** 5050
- **Message Format:** JSON
  ```json
  {
    "sender": "Username",
    "message": "Hello world!",
    "time": 1625097600000
  }
  ```

## Author

- **Khalifa A. BEYE**

## License

This project is licensed under the ISC License.
