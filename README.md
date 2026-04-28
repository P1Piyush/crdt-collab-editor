# ✍️ CRDT Collaborative Editor

A Google Docs-style real-time collaborative text editor built from scratch using Conflict-free Replicated Data Types (CRDTs) via **Yjs** and **WebSockets**.

## 🚀 Architecture
- **Frontend**: React + Quill (Rich Text Editor)
- **CRDT Engine**: Yjs for guaranteed eventual consistency
- **Networking**: Raw WebSockets for low-latency state syncing

## 🛠️ Run the sync server
```bash
npm install ws
node server.js
```
