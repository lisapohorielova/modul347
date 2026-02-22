#  Todo Web App – Modul 347

![Docker](https://img.shields.io/badge/Docker-Ready-blue?logo=docker)
![Docker Compose](https://img.shields.io/badge/Docker--Compose-v2-blue)
![Node.js](https://img.shields.io/badge/Node.js-20-green?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?logo=postgresql)
![Platform](https://img.shields.io/badge/Platform-amd64%20%7C%20arm64-lightgrey)

---

# Projektbeschreibung

Dieses Projekt ist eine containerisierte **Todo Web Anwendung** mit:

- 🖥 Node.js / Express Backend
- 🎨 HTML/CSS Frontend
- 🗄 PostgreSQL Datenbank
- 🐳 Docker Compose Setup
- 💾 Persistenz via Docker Volume
- ☁️ Eigenem Multi-Arch Docker Hub Image

Die Anwendung läuft vollständig containerisiert mit zwei Services.

---

# Architektur

```
Browser
   ↓
Web Service (Node.js – Port 3000)
   ↓
PostgreSQL Datenbank
```

## Docker Services

| Service | Beschreibung | Image |
|----------|--------------|--------|
| web | Todo Backend + Frontend | `yelyzavetapohorielova/todo-web:v2` |
| db | PostgreSQL 16 | `postgres:16-alpine` |

---

#Installation (Empfohlener Testweg – Lehrperson)

##Repository klonen

```bash
git clone https://github.com/lisapohorielova/modul347
cd modul347
```

##Container starten

```bash
docker compose up -d
```
##Anwendung öffnen

 http://localhost:3000

---

# Funktionstest

### Status prüfen

```bash
curl http://localhost:3000/
```

### Neues Todo hinzufügen

```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Test Todo"}'
```

### Todos anzeigen

```bash
curl http://localhost:3000/todos
```

---

# Stoppen der Anwendung

```bash
docker compose down
```

---

# Persistenz

Die Datenbank verwendet ein **named Docker Volume**:

```yaml
volumes:
  todo_db_data:
```

Die Daten bleiben erhalten bei:

```bash
docker compose down
docker compose up -d
```

Die Daten werden gelöscht mit:

```bash
docker compose down -v
```

---

# Docker Hub Image

Das Web-Image wurde selbst erstellt und als **Multi-Arch Image (amd64 & arm64)** veröffentlicht:

```
yelyzavetapohorielova/todo-web:v2
```

Manuelles Pullen möglich mit:

```bash
docker pull yelyzavetapohorielova/todo-web:v2
```

Das Image ist kompatibel mit:
- linux/amd64 (z.B. Play with Docker)
- linux/arm64 (Apple Silicon)

---

# Lokales Neu-Bauen

Falls das Image lokal neu gebaut werden soll:

```bash
docker compose build
docker compose up -d
```

---

# Projektstruktur

```
modul347/
│
├── app/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   └── public/
│       ├── index.html
│       ├── style.css
│       └── img/
│
├── docker-compose.yml
└── README.md
```

---

# Wichtige Docker-Konfiguration

- `restart: unless-stopped` für stabile Container
- `depends_on` für Startreihenfolge
- Named Volume für Persistenz
- Multi-Arch Docker Build mit `docker buildx`

---

# Erfüllte Anforderungen (Modul 347)

- ✔ Eigenes Dockerfile
- ✔ Eigenes Docker Image
- ✔ Push auf Docker Hub
- ✔ Docker Compose mit mindestens 2 Services
- ✔ Persistenz über Docker Volumes
- ✔ Multi-Arch Unterstützung
- ✔ Git Repository mit vollständiger Installationsanleitung
- ✔ Erfolgreich getestet in Play with Docker

---

# Autorin

Yelyzaveta Pohorielova  
Modul 347 – Docker Compose Projekt

---

# Hinweis

Dieses Projekt wurde zu Ausbildungszwecken im Rahmen des Moduls 347 erstellt.
