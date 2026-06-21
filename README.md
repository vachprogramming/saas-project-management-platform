# Polyglot SaaS Project Management Platform (Linear/Jira Hybrid)

A production-grade, highly interactive, distributed project management system mimicking modern engineering workflows like Linear and Jira. This platform is built using a decoupled **Microservices Architecture** utilizing **Java 17, Kotlin, Next.js, TypeScript, and PostgreSQL**, fully managed via **Docker** in development and deployed natively to the cloud.

---

## 🛠️ Tech Stack & System Composition

### Frontend (Client Core)
* **Next.js 14+ (App Router):** Optimized file-system routing, Server-Side Rendering (SSR) shells, and state management optimization.
* **React & TypeScript:** Formulating type-safe component abstractions, ensuring compile-time bug elimination.
* **Material UI (MUI) v5:** Engineered a bespoke, responsive dark/light application theme layout with fluid micro-interactions.
* **Native HTML5 Drag & Drop API:** Implemented low-overhead canvas dragging actions directly inside client state systems.

### Backend (Distributed JVM Services)
* **Spring Cloud Gateway (Asynchronous Netty Engine):** Acts as the singular entry gatekeeper routing external traffic seamlessly based on path predicates.
* **`auth-service` (Java Spring Boot):** Manages secure user creation pipelines, credential hashing via BCrypt, and state-free **JWT token authentication**.
* **`task-service` (Java Spring Boot):** Operational engine processing workspaces, project boundaries, inline assignee mutations, and recursive relational subtask generation.
* **`analytics-service` (Kotlin):** A decoupled microservice written in modern functional Kotlin utilizing native `data class` immutability to handle sprint metrics calculations without introducing operational database stress.

### Infrastructure & Database
* **PostgreSQL:** Heavy relational modeling leveraging explicit Foreign Keys, cascading lifecycle synchronization patterns, and optimized lazy-fetching execution.
* **Docker / Docker Compose:** Isolated database clustering abstraction containerizing runtime states away from native operating environments.

---

## 🚀 Key Architectural Features

* **Bi-directional Relational Serialization:** Managed advanced data maps using Jackson annotations (`@JsonManagedReference` / `@JsonBackReference`) to dynamically query complex, deeply nested task and subtask matrices without recursive serialization infinite loops.
* **Optimistic UI Data Updates:** Formulated client state frameworks that update user interaction layers instantaneously on the screen before the background async networking requests fulfill, with built-in rollback fallback properties if server updates drop.
* **Global App Context Propagation:** Managed application preferences globally via an abstract React Context Provider to scale
