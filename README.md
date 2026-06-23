# 🏰 Portal de Heróis

Plataforma SaaS Fullstack para recrutamento e gerenciamento de heróis,
com sistema de guildas, missões e métricas de equipe.

---

## 📋 Stack Tecnológica

| Camada       | Tecnologias                                          |
|-------------|------------------------------------------------------|
| Frontend    | React 18, Vite 5, Tailwind CSS v4, Framer Motion    |
| State       | Context API, TanStack Query v5                       |
| HTTP        | Axios                                                |
| Backend     | Node.js, Express 4                                   |
| Banco       | MySQL 8 (mysql2/promise)                             |
| Auth        | JWT (jsonwebtoken), BCrypt                           |
| Validação   | Zod                                                  |
| UI/UX       | React Hot Toast, Skeleton Loading, AnimatePresence   |

---

## 🚀 Pré-requisitos

- Node.js >= 18
- MySQL >= 8
- npm ou yarn

---

## ⚙️ Instalação e Execução

### 1. Banco de Dados

```bash
mysql -u root -p < backend/schema.sql