# Guide Détaillé d'Implémentation - Projet Gestion des Congés

**Durée totale estimée** : 12 semaines  
**Équipe minimale** : 1 Dev Full-Stack + 1 DevOps  
**Public** : Développeurs ayant des connaissances en Next.js, Node.js et React

---

## Table des matières
1. [Initialisation Frontend](#initialisation-frontend)
2. [Développement Frontend](#développement-frontend)
3. [Initialisation Backend](#initialisation-backend)
4. [Développement Backend](#développement-backend)
5. [Intégration Frontend ↔ Backend](#intégration-frontend--backend)
6. [DevOps & Déploiement](#devops--déploiement)
7. [Tests & Validation](#tests--validation)
8. [Checklist Finale](#checklist-finale)

---

## Phase 1 : Initialisation Frontend

### Étape 1.1 : Créer le projet Next.js

```bash
npx create-next-app@latest gestion-conge-frontend --ts --tailwind --eslint
cd gestion-conge-frontend
```

**Options recommandées** :
- ✅ TypeScript : Oui
- ✅ Tailwind CSS : Oui
- ✅ ESLint : Oui
- ✅ src/ directory : Non
- ✅ App Router : Oui
- ✅ Import alias : Oui (@/)

### Étape 1.2 : Installer shadcn/ui

```bash
npx shadcn-ui@latest init -d
```

**Options recommandées** :
- Style : Default
- Base color : Slate
- CSS variables : Oui

Installer composants individuels :
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add card
npx shadcn-ui@latest add form
npx shadcn-ui@latest add table
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add select
npx shadcn-ui@latest add datepicker
npx shadcn-ui@latest add textarea
npx shadcn-ui@latest add alert
```

### Étape 1.3 : Dépendances supplémentaires

```bash
npm install axios next-auth jsonwebtoken next-i18n-router i18next i18next-resources-to-backend i18next-browser-languagedetector date-fns react-hot-toast recharts
npm install -D @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom
```

### Étape 1.4 : Structure du projet Frontend

```
gestion-conge-frontend/
├── app/
│   ├── layout.tsx                 # Layout principal
│   ├── page.tsx                   # Page d'accueil
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx          # Page Login
│   │   └── register/
│   │       └── page.tsx          # Page Register (optionnel)
│   ├── dashboard/
│   │   ├── layout.tsx            # Layout dashboard avec Sidebar/Navbar
│   │   ├── admin/
│   │   │   └── page.tsx          # Admin Dashboard
│   │   └── employee/
│   │       └── page.tsx          # Employee Dashboard
│   ├── profile/
│   │   └── page.tsx              # Profil utilisateur
│   └── notifications/
│       └── page.tsx              # Page notifications
├── components/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── LanguageSelector.tsx
│   ├── forms/
│   │   ├── LoginForm.tsx
│   │   ├── LeaveRequestForm.tsx
│   │   └── ProfileForm.tsx
│   ├── tables/
│   │   ├── EmployeeTable.tsx
│   │   ├── LeaveTable.tsx
│   │   └── NotificationTable.tsx
│   ├── modals/
│   │   ├── ApproveLeaveModal.tsx
│   │   ├── RejectLeaveModal.tsx
│   │   └── ConfirmationModal.tsx
│   ├── stats/
│   │   ├── LeaveStats.tsx
│   │   ├── StatsCard.tsx
│   │   └── LeaveChart.tsx
│   ├── LoadingSpinner.tsx
│   ├── Toast.tsx
│   └── ProtectedRoute.tsx
├── lib/
│   ├── api.ts                    # Client API
│   ├── auth.ts                   # Configuration NextAuth
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useLeaves.ts
│   ├── utils.ts
│   └── constants.ts
├── middleware.ts                  # Middleware NextAuth
├── public/
│   ├── locales/
│   │   ├── fr/
│   │   │   └── common.json
│   │   ├── en/
│   │   │   └── common.json
│   │   ├── ar/
│   │   │   └── common.json
│   │   ├── de/
│   │   │   └── common.json
│   │   └── nl/
│   │       └── common.json
│   └── ...
├── styles/
│   ├── globals.css
│   └── theme.ts
├── __tests__/                    # Tests
│   ├── pages/
│   ├── components/
│   └── lib/
├── .env.local                    # Variables d'environnement
├── .env.example                  # Exemple variables
├── next.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── package.json
```

### Étape 1.5 : Configuration NextAuth.js

**Fichier : `lib/auth.ts`**

```typescript
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const { auth, signIn, signOut, handlers } = NextAuth({
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        // Appel API login
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        });

        if (!res.ok) return null;

        const user = await res.json();
        return user;
      },
    }),
  ],
  pages: {
    signIn: "/auth/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id;
      session.user.role = token.role;
      session.accessToken = token.accessToken;
      return session;
    },
  },
});
```

### Étape 1.6 : Configuration i18n

**Fichier : `lib/i18n.ts`**

```typescript
import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ locale }) => ({
  messages: (await import(`@/public/locales/${locale}/common.json`)).default,
}));
```

**Fichier : `middleware.ts`**

```typescript
import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["fr", "en", "ar", "de", "nl"],
  defaultLocale: "fr",
});

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
```

### Étape 1.7 : Variables d'environnement

**Fichier : `.env.example`**

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_secret_key_here
```

---

## Phase 2 : Développement Frontend

### Étape 2.1 : Créer la page Login

**Fichier : `app/auth/login/page.tsx`**

```typescript
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import LoginForm from "@/components/forms/LoginForm";

export default function LoginPage() {
  const router = useRouter();
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (email: string, password: string) => {
    setError(null);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      // Déterminer la redirection selon le rôle
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${email}`);
      const user = await response.json();
      router.push(user.role === "admin" ? "/dashboard/admin" : "/dashboard/employee");
    } else {
      setError(t("auth.login_failed"));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <LoginForm onSubmit={handleSubmit} error={error} />
    </div>
  );
}
```

### Étape 2.2 : Créer formulaire Login

**Fichier : `components/forms/LoginForm.tsx`**

```typescript
"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";

export default function LoginForm({
  onSubmit,
  error,
}: {
  onSubmit: (email: string, password: string) => Promise<void>;
  error?: string | null;
}) {
  const t = useTranslations();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(email, password);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md p-8">
      <h1 className="text-2xl font-bold text-center mb-6">{t("auth.login")}</h1>
      
      {error && <Alert className="mb-4 text-red-600">{error}</Alert>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">{t("auth.email")}</label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="user@example.com"
            required
          />
        </div>

        <div>
          <label className="text-sm font-medium">{t("auth.password")}</label>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />
        </div>

        <Button
          type="submit"
          className="w-full"
          disabled={loading}
        >
          {loading ? t("common.loading") : t("auth.login")}
        </Button>
      </form>
    </Card>
  );
}
```

### Étape 2.3 : Créer Admin Dashboard

**Fichier : `app/dashboard/admin/page.tsx`**

```typescript
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import api from "@/lib/api";
import EmployeeTable from "@/components/tables/EmployeeTable";
import LeaveTable from "@/components/tables/LeaveTable";
import LeaveStats from "@/components/stats/LeaveStats";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AdminDashboard() {
  const t = useTranslations();
  const { data: session } = useSession();
  const [leaves, setLeaves] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [leavesRes, employeesRes] = await Promise.all([
          api.get("/leaves"),
          api.get("/users"),
        ]);
        setLeaves(leavesRes);
        setEmployees(employeesRes);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t("admin.dashboard")}</h1>

      <LeaveStats leaves={leaves} employees={employees} />

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t("admin.leave_requests")}</h2>
        <LeaveTable leaves={leaves} onRefresh={() => {}} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t("admin.employees")}</h2>
        <EmployeeTable employees={employees} />
      </section>
    </div>
  );
}
```

### Étape 2.4 : Créer Employee Dashboard

**Fichier : `app/dashboard/employee/page.tsx`**

```typescript
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import api from "@/lib/api";
import LeaveRequestForm from "@/components/forms/LeaveRequestForm";
import LeaveTable from "@/components/tables/LeaveTable";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function EmployeeDashboard() {
  const t = useTranslations();
  const { data: session } = useSession();
  const [leaves, setLeaves] = useState([]);
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const userLeaves = await api.get(`/leaves/user/${session?.user?.id}`);
      setLeaves(userLeaves);
      
      // Calculer le solde
      const used = userLeaves
        .filter((l: any) => l.status === "approved")
        .reduce((sum: number, l: any) => sum + l.days, 0);
      setBalance(30 - used); // 30 jours par an
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t("employee.dashboard")}</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600">{t("employee.remaining_days")}</p>
          <p className="text-2xl font-bold text-blue-600">{balance} {t("common.days")}</p>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t("employee.new_request")}</h2>
        <LeaveRequestForm onSuccess={loadData} />
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">{t("employee.my_requests")}</h2>
        <LeaveTable leaves={leaves} />
      </section>
    </div>
  );
}
```

### Étape 2.5 : Créer Navbar et Sidebar

**Fichier : `components/Navbar.tsx`**

```typescript
"use client";

import { useSession, signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import LanguageSelector from "@/components/LanguageSelector";

export default function Navbar() {
  const { data: session } = useSession();
  const t = useTranslations();

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link href="/dashboard/admin" className="font-bold text-lg">
        {t("app.title")}
      </Link>

      <div className="flex items-center gap-4">
        <LanguageSelector />
        <span className="text-sm">{session?.user?.email}</span>
        <Button
          variant="outline"
          onClick={() => signOut()}
        >
          {t("auth.logout")}
        </Button>
      </div>
    </nav>
  );
}
```

**Fichier : `components/Sidebar.tsx`**

```typescript
"use client";

import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const t = useTranslations();
  const { data: session } = useSession();
  const pathname = usePathname();

  const isAdmin = session?.user?.role === "admin";

  return (
    <aside className="w-64 bg-gray-900 text-white p-4 min-h-screen">
      <nav className="space-y-2">
        {isAdmin ? (
          <>
            <SidebarLink href="/dashboard/admin" label={t("menu.dashboard")} />
            <SidebarLink href="/admin/employees" label={t("menu.employees")} />
            <SidebarLink href="/admin/leaves" label={t("menu.leaves")} />
          </>
        ) : (
          <>
            <SidebarLink href="/dashboard/employee" label={t("menu.dashboard")} />
            <SidebarLink href="/leaves/new" label={t("menu.new_request")} />
            <SidebarLink href="/leaves/my" label={t("menu.my_requests")} />
          </>
        )}
        <SidebarLink href="/profile" label={t("menu.profile")} />
        <SidebarLink href="/notifications" label={t("menu.notifications")} />
      </nav>
    </aside>
  );
}

function SidebarLink({ href, label }: { href: string; label: string }) {
  const pathname = usePathname();
  const isActive = pathname.includes(href);

  return (
    <Link
      href={href}
      className={`block p-2 rounded ${
        isActive ? "bg-blue-600" : "hover:bg-gray-800"
      }`}
    >
      {label}
    </Link>
  );
}
```

### Étape 2.6 : Créer API Client

**Fichier : `lib/api.ts`**

```typescript
import { getSession } from "next-auth/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const api = {
  async get(endpoint: string) {
    const session = await getSession();
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        Authorization: `Bearer ${session?.accessToken}`,
      },
    });
    if (!response.ok) throw new Error("API Error");
    return response.json();
  },

  async post(endpoint: string, data: any) {
    const session = await getSession();
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("API Error");
    return response.json();
  },

  async put(endpoint: string, data: any) {
    const session = await getSession();
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.accessToken}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("API Error");
    return response.json();
  },

  async delete(endpoint: string) {
    const session = await getSession();
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${session?.accessToken}`,
      },
    });
    if (!response.ok) throw new Error("API Error");
    return response.json();
  },
};

export default api;
```

### Étape 2.7 : Fichiers de traduction

**Fichier : `public/locales/fr/common.json`**

```json
{
  "app.title": "Gestion des Congés",
  "auth.login": "Se connecter",
  "auth.email": "Email",
  "auth.password": "Mot de passe",
  "auth.logout": "Se déconnecter",
  "auth.login_failed": "Email ou mot de passe incorrect",
  "admin.dashboard": "Tableau de bord Admin",
  "admin.leave_requests": "Demandes de congé",
  "admin.employees": "Employés",
  "employee.dashboard": "Tableau de bord Employé",
  "employee.new_request": "Nouvelle demande",
  "employee.my_requests": "Mes demandes",
  "employee.remaining_days": "Jours restants",
  "menu.dashboard": "Tableau de bord",
  "menu.employees": "Employés",
  "menu.leaves": "Congés",
  "menu.new_request": "Nouvelle demande",
  "menu.my_requests": "Mes demandes",
  "menu.profile": "Profil",
  "menu.notifications": "Notifications",
  "common.days": "jours",
  "common.loading": "Chargement...",
  "common.submit": "Soumettre",
  "common.cancel": "Annuler",
  "common.delete": "Supprimer",
  "common.edit": "Modifier",
  "common.save": "Enregistrer"
}
```

Créer des fichiers similaires pour EN, AR, DE, NL en remplaçant les valeurs.

---

## Phase 3 : Initialisation Backend

### Étape 3.1 : Créer structure des microservices

```bash
mkdir -p backend/{user-service,leave-service,notification-service}

# User Service
cd backend/user-service
npm init -y
npm install express cors dotenv pg jsonwebtoken bcrypt
touch .env .env.example
mkdir -p src/{controllers,services,models,routes,middleware,config}

# Leave Service
cd ../leave-service
npm init -y
npm install express cors dotenv pg jsonwebtoken axios
touch .env .env.example
mkdir -p src/{controllers,services,models,routes,middleware,config}

# Notification Service
cd ../notification-service
npm init -y
npm install express cors dotenv nodemailer pg axios
touch .env .env.example
mkdir -p src/{controllers,services,models,routes,config}
```

### Étape 3.2 : Configurer User Service

**Fichier : `backend/user-service/src/config/database.ts`**

```typescript
import { Pool } from "pg";

const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
});

export default pool;
```

**Fichier : `backend/user-service/src/models/User.ts`**

```typescript
import pool from "@/config/database";

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "admin" | "employee";
  createdAt: Date;
}

export async function createUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string,
  role: string
): Promise<User> {
  const result = await pool.query(
    "INSERT INTO users (email, password, first_name, last_name, role) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [email, password, firstName, lastName, role]
  );
  return result.rows[0];
}

export async function getUserByEmail(email: string): Promise<User> {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0];
}

export async function getUsers(): Promise<User[]> {
  const result = await pool.query("SELECT id, email, first_name, last_name, role FROM users");
  return result.rows;
}
```

**Fichier : `backend/user-service/src/middleware/auth.ts`**

```typescript
import jwt from "jsonwebtoken";

export const authMiddleware = (req: any, res: any, next: any) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};
```

**Fichier : `backend/user-service/src/routes/userRoutes.ts`**

```typescript
import express from "express";
import { authMiddleware } from "@/middleware/auth";
import * as UserController from "@/controllers/UserController";

const router = express.Router();

router.post("/auth/register", UserController.register);
router.post("/auth/login", UserController.login);
router.get("/users", authMiddleware, UserController.getUsers);
router.get("/users/:id", authMiddleware, UserController.getUserById);
router.put("/users/:id", authMiddleware, UserController.updateUser);
router.delete("/users/:id", authMiddleware, UserController.deleteUser);

export default router;
```

**Fichier : `backend/user-service/src/controllers/UserController.ts`**

```typescript
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as UserModel from "@/models/User";

export async function register(req: any, res: any) {
  try {
    const { email, password, firstName, lastName, role } = req.body;

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await UserModel.createUser(
      email,
      hashedPassword,
      firstName,
      lastName,
      role || "employee"
    );

    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function login(req: any, res: any) {
  try {
    const { email, password } = req.body;

    const user = await UserModel.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "24h" }
    );

    res.json({ ...user, accessToken: token });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function getUsers(req: any, res: any) {
  try {
    const users = await UserModel.getUsers();
    res.json(users);
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function getUserById(req: any, res: any) {
  try {
    // Implémentation à faire
    res.json({ message: "Not implemented" });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function updateUser(req: any, res: any) {
  try {
    // Implémentation à faire
    res.json({ message: "Not implemented" });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}

export async function deleteUser(req: any, res: any) {
  try {
    // Implémentation à faire
    res.json({ message: "Not implemented" });
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
}
```

**Fichier : `backend/user-service/src/index.ts`**

```typescript
import express from "express";
import cors from "cors";
import userRoutes from "@/routes/userRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", userRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
```

**Fichier : `backend/user-service/.env.example`**

```env
PORT=3001
DB_USER=postgres
DB_PASSWORD=password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=gestion_conges
JWT_SECRET=your_jwt_secret_key_here
```

### Étape 3.3 : Migration base de données

**Fichier : `backend/user-service/migrations/001_create_users_table.sql`**

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
```

Exécuter la migration :
```bash
psql -U postgres -d gestion_conges -f migrations/001_create_users_table.sql
```

### Étape 3.4 : Configurer Leave Service

**Même structure que User Service**

**Fichier : `backend/leave-service/src/models/Leave.ts`**

```typescript
import pool from "@/config/database";

export interface Leave {
  id: string;
  userId: string;
  startDate: Date;
  endDate: Date;
  reason: string;
  status: "pending" | "approved" | "rejected";
  approvedBy: string | null;
  days: number;
  createdAt: Date;
}

export async function createLeave(
  userId: string,
  startDate: Date,
  endDate: Date,
  reason: string
): Promise<Leave> {
  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  const result = await pool.query(
    "INSERT INTO leaves (user_id, start_date, end_date, reason, days, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [userId, startDate, endDate, reason, days, "pending"]
  );
  return result.rows[0];
}

export async function getLeaves(): Promise<Leave[]> {
  const result = await pool.query("SELECT * FROM leaves ORDER BY created_at DESC");
  return result.rows;
}

export async function updateLeaveStatus(
  leaveId: string,
  status: string,
  approvedBy: string
): Promise<Leave> {
  const result = await pool.query(
    "UPDATE leaves SET status = $1, approved_by = $2 WHERE id = $3 RETURNING *",
    [status, approvedBy, leaveId]
  );
  return result.rows[0];
}
```

**Migration Leave Service** :
```sql
CREATE TABLE leaves (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  approved_by INTEGER REFERENCES users(id),
  days INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_leaves_user_id ON leaves(user_id);
CREATE INDEX idx_leaves_status ON leaves(status);
```

### Étape 3.5 : Configurer Notification Service

**Fichier : `backend/notification-service/src/config/email.ts`**

```typescript
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD,
  },
});

export default transporter;
```

**Fichier : `backend/notification-service/src/services/NotificationService.ts`**

```typescript
import transporter from "@/config/email";

export async function sendLeaveApprovedEmail(email: string, employeeName: string) {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Your leave request has been approved",
    html: `<p>Hello ${employeeName},</p><p>Your leave request has been approved!</p>`,
  });
}

export async function sendLeaveRejectedEmail(email: string, employeeName: string) {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: email,
    subject: "Your leave request has been rejected",
    html: `<p>Hello ${employeeName},</p><p>Your leave request has been rejected.</p>`,
  });
}

export async function sendNewLeaveRequestEmail(adminEmail: string, employeeName: string) {
  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: adminEmail,
    subject: "New leave request",
    html: `<p>Hello Admin,</p><p>New leave request from ${employeeName}. Please review.</p>`,
  });
}
```

---

## Phase 4 : Intégration Frontend ↔ Backend

### Étape 4.1 : Configurer communication API

Les étapes 2.6 et 3.4 couvrent déjà l'intégration API.

Tester les endpoints avec Postman ou curl :

```bash
# Register
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password","firstName":"John","lastName":"Doe","role":"employee"}'

# Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password"}'

# Get users
curl -X GET http://localhost:3001/api/users \
  -H "Authorization: Bearer <token>"
```

### Étape 4.2 : Tester workflow complet

1. Login avec un compte Admin
2. Voir la liste des employés et demandes
3. Login avec un compte Employé
4. Créer une nouvelle demande de congé
5. Vérifier que l'Admin reçoit une notification
6. Admin approuve la demande
7. Vérifier que l'Employé reçoit un email de confirmation

---

## Phase 5 : DevOps & Déploiement

### Étape 5.1 : Dockeriser les microservices

**Fichier : `backend/user-service/Dockerfile`**

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3001

CMD ["npm", "start"]
```

**Fichier : `backend/user-service/.dockerignore`**

```
node_modules
npm-debug.log
.env
.git
dist
```

Similaire pour Leave Service et Notification Service.

### Étape 5.2 : Docker Compose local

**Fichier : `docker-compose.yml`**

```yaml
version: "3.8"

services:
  db:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
      POSTGRES_DB: gestion_conges
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  user-service:
    build: ./backend/user-service
    ports:
      - "3001:3001"
    environment:
      - DB_HOST=db
      - DB_USER=postgres
      - DB_PASSWORD=password
      - DB_NAME=gestion_conges
      - JWT_SECRET=dev_secret
    depends_on:
      - db

  leave-service:
    build: ./backend/leave-service
    ports:
      - "3002:3002"
    environment:
      - DB_HOST=db
      - DB_USER=postgres
      - DB_PASSWORD=password
      - DB_NAME=gestion_conges
      - JWT_SECRET=dev_secret
    depends_on:
      - db

  notification-service:
    build: ./backend/notification-service
    ports:
      - "3003:3003"
    environment:
      - GMAIL_USER=${GMAIL_USER}
      - GMAIL_PASSWORD=${GMAIL_PASSWORD}
    depends_on:
      - db

  frontend:
    build: ./gestion-conge-frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:3001
    depends_on:
      - user-service

volumes:
  postgres_data:
```

Lancer :
```bash
docker-compose up -d
```

### Étape 5.3 : Déploiement sur Vercel (Frontend)

```bash
cd gestion-conge-frontend
vercel deploy
```

Configurer variables d'environnement :
- `NEXT_PUBLIC_API_URL` → URL API production
- `NEXTAUTH_URL` → URL production
- `NEXTAUTH_SECRET` → Secret JWT production

### Étape 5.4 : Déploiement sur Railway (Backend)

1. Créer compte sur Railway
2. Connecter repository GitHub
3. Ajouter variables d'environnement production
4. Deploy

### Étape 5.5 : CI/CD avec GitHub Actions

**Fichier : `.github/workflows/build.yml`**

```yaml
name: Build & Test

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest

    services:
      postgres:
        image: postgres:15-alpine
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: "18"
          cache: "npm"

      - name: Install dependencies
        run: npm install

      - name: Run tests
        run: npm test

      - name: Build frontend
        run: npm run build

      - name: Build backend
        run: |
          cd backend/user-service && npm install && npm run build
          cd ../leave-service && npm install && npm run build
          cd ../notification-service && npm install && npm run build
```

---

## Phase 6 : Tests & Validation

### Étape 6.1 : Tests Frontend

**Fichier : `__tests__/pages/auth/Login.test.tsx`**

```typescript
import { render, screen } from "@testing-library/react";
import LoginPage from "@/app/auth/login/page";

describe("LoginPage", () => {
  it("renders login form", () => {
    render(<LoginPage />);
    expect(screen.getByText(/se connecter/i)).toBeInTheDocument();
  });
});
```

Exécuter :
```bash
npm test
```

### Étape 6.2 : Tests Backend

```bash
cd backend/user-service
npm test
```

### Étape 6.3 : Tests E2E avec Cypress

**Fichier : `cypress/e2e/auth.cy.ts`**

```typescript
describe("Authentication", () => {
  it("allows user to login", () => {
    cy.visit("http://localhost:3000/auth/login");
    cy.get('input[type="email"]').type("test@example.com");
    cy.get('input[type="password"]').type("password");
    cy.get("button").contains("Se connecter").click();
    cy.url().should("include", "/dashboard");
  });
});
```

Exécuter :
```bash
npx cypress open
```

---

## Checklist Finale

### Fonctionnalités de base
- [ ] **Auth** : Login/Register fonctionnels
- [ ] **Rôles** : Admin et Employé distingués
- [ ] **User Service** : CRUD utilisateurs opérationnel
- [ ] **Leave Service** : CRUD congés opérationnel

### Frontend
- [ ] **Dashboard Admin** : Liste employés et demandes
- [ ] **Dashboard Employé** : Formulaire demande et historique
- [ ] **Responsive** : Mobile-first testé
- [ ] **Multilangue** : FR/EN/AR/DE/NL opérationnel

### Backend
- [ ] **API REST** : Tous endpoints testés
- [ ] **Validation** : Données validées
- [ ] **Sécurité** : JWT, CORS configurés
- [ ] **Base de données** : PostgreSQL synchro

### Notifications
- [ ] **Email envoyés** : Dépôt/Approbation/Refus
- [ ] **Templates** : Traduits en 5 langues

### DevOps
- [ ] **Docker** : Images buildées et testées
- [ ] **CI/CD** : Pipeline fonctionnel
- [ ] **Production** : Frontend + Backend déployés
- [ ] **Monitoring** : Logs activés

### Tests
- [ ] **Frontend** : Couverture > 80%
- [ ] **Backend** : Tous services testés
- [ ] **E2E** : Workflow complet validé
- [ ] **Performance** : Lighthouse > 80

---

## Ressources utiles

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [NextAuth.js](https://next-auth.js.org)
- [Express.js](https://expressjs.com)
- [PostgreSQL](https://www.postgresql.org)
- [Docker](https://www.docker.com)
- [Railway](https://railway.app)
- [Vercel](https://vercel.com)

---

## Support & Dépannage

Pour tout problème :
1. Vérifier les logs (`docker logs <service>`)
2. Tester API avec Postman
3. Vérifier variables d'environnement
4. Redémarrer les services
5. Consulter les issues GitHub du projet