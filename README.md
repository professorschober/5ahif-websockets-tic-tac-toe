# 5AHIF WMC – WebSockets Tic-Tac-Toe

Gemeinsames Unterrichtsprojekt mit Frontend und Backend.

## Projektstruktur

- [frontend-tic-tac-toe](frontend-tic-tac-toe/): Leeres Ausgangsprojekt; das Frontend wird im Unterricht aufgebaut.
- [backend-tic-tac-toe](backend-tic-tac-toe/): HTTP- und WebSocket-Server mit TypeScript und Nachrichtentypen.

## Backend starten

Node.js mit npm installieren, danach im Repository:

```sh
cd backend-tic-tac-toe
npm ci
npm start
```

HTTP: http://localhost:3001, Health-Check: http://localhost:3001/health, WebSocket: ws://localhost:3001.

Das Frontend enthält aktuell noch keine Anwendung und keine Startbefehle. Die Spiellogik wird im Unterricht ergänzt.
