# 🚀 Miss Karencita — Landing Page (Next.js + React)

Landing page moderna y responsiva para **Miss Karencita**, un servicio de estimulación temprana personalizada para bebés diseñado por una Licenciada en Educación Infantil.

> **Estado**: ✅ **COMPLETADO Y FUNCIONAL** — Listo para producción

---

## 🎯 Objetivo

Presentar el servicio, generar confianza con la historia personal de Karen, y capturar datos de contacto de familias interesadas mediante un formulario de leads integrado con API backend en Laravel.

---

## 🛠 Stack Técnico

| Tecnología       | Versión | Rol                     |
| ---------------- | ------- | ----------------------- |
| **Next.js**      | 16.3+   | Framework React SSR/SSG |
| **React**        | 19+     | UI Components           |
| **TypeScript**   | 5+      | Type safety             |
| **Tailwind CSS** | 4+      | Utility-first styling   |
| **Node.js**      | 18.18+  | Runtime                 |

---

## 📋 Requisitos Previos

- Node.js 18.18 o superior
- npm, pnpm o yarn
- Backend Laravel corriendo en `http://localhost:8000` (desarrollo) o URL configurada (producción)

---

## ⚡ Quick Start

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar entorno
cp .env.example .env.local

# 3. Iniciar servidor de desarrollo
npm run dev
# Abre http://localhost:3000
```

**Scripts disponibles:**

```bash
npm run dev        # Servidor desarrollo con hot-reload
npm run build      # Compilación optimizada para producción
npm run start      # Ejecutar build de producción
npm run lint       # ESLint + análisis de código
npm run type-check # Verificación de tipos TypeScript
```

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── page.tsx                # 🎯 Landing page principal
│   ├── layout.tsx              # Layout raíz con metadata SEO
│   ├── globals.css             # Estilos globales + variables CSS
│   └── LeadForm/
│       └── LeadForm.tsx        # Formulario captura de leads
│
├── components/
│   ├── Header.tsx              # Navegación sticky + hamburger
│   ├── Hero.tsx                # Sección principal con CTA
│   ├── HowItWorks.tsx          # 4 pasos del proceso (cards)
│   ├── Testimonial.tsx         # Presentación de Karen
│   ├── Testimonials.tsx        # 2 testimonios de familias
│   ├── ChatButton.tsx          # Chat flotante WhatsApp
│   ├── Footer.tsx              # Pie de página
│   ├── Layout.tsx              # Componentes reutilizables
│   └── ChildForm/
│       └── ChildForm.tsx       # Formulario datos de bebés
│
├── lib/
│   └── api.ts                  # Cliente HTTP para API
│
└── types/
    └── lead.ts                 # Interfaces TypeScript
```

---

## 🎨 Diseño Responsive

### 📱 Mobile-First (320px - 767px)

- Menú hamburguesa
- Stack vertical de componentes
- Grids de 1 columna
- Botones full-width

### 📱 Tablet (768px - 1023px)

- Menú navegación completo
- Grids de 2 columnas
- Layout optimizado

### 🖥️ Desktop (> 1024px)

- Navegación completa
- Grids de 4 columnas
- Máximo ancho 1280px (max-w-7xl)
- Formulario centrado

**Detalles de responsividad:** ver [PREVIEW.md](./PREVIEW.md)

---

## 🎨 Identidad Visual

### Paleta de Colores

| Nombre              | Hex       | Uso                 |
| ------------------- | --------- | ------------------- |
| **Rosa Primario**   | `#8a3d5a` | Titles, accents     |
| **Rosa Secundario** | `#D4537E` | Buttons, highlights |
| **Naranja**         | `#D85A30` | Secondary buttons   |
| **Rosa Claro**      | `#FBEAF0` | Section backgrounds |
| **Naranja Claro**   | `#FAECE7` | Card backgrounds    |
| **Amarillo Claro**  | `#FAEEDA` | Card backgrounds    |
| **Rosa Pastel**     | `#F4E4EC` | Card backgrounds    |

**Consulta** [COLOR_GUIDE.md](./COLOR_GUIDE.md) para más detalles.

### Tipografías

- **Serif (Titulares)**: Font serif del sistema
- **Sans (Cuerpo)**: Sistema de fuentes predeterminado

---

## 🎯 Funcionalidades Principales

✅ **Navegación interactiva**

- Scroll suave a secciones (#como-funciona, #testimonio, #contacto)
- Links internos funcionales
- Menú responsive

✅ **Formulario de captura de leads**

- Captura de nombre, WhatsApp y email
- Agregar/remover múltiples bebés
- Validaciones en cliente
- Envío a API backend

✅ **Chat button flotante**

- Modal interactivo
- Integración con WhatsApp
- Disponible en todas las páginas

✅ **Animaciones y transiciones**

- Smooth scroll en 300ms
- Hover effects en botones
- Animaciones sutiles

✅ **Accesibilidad**

- Labels semánticos
- ARIA labels
- Navegación por teclado

---

## 📡 Integración API

**Endpoint POST:**

```
${NEXT_PUBLIC_API_URL}/leads
```

**Body esperado:**

```json
{
    "caregiverName": "Laura Gómez",
    "caregiverWhatsapp": "+57 300 1234567",
    "caregiverEmail": "laura@example.com",
    "caregiverDataAuthorization": true,
    "children": [
        {
            "name": "Emmanuel",
            "ageRange": "13-24",
            "gender": "Masculino",
            "message": "Es muy activo"
        }
    ]
}
```

**Respuestas:**

- `200 OK` — Leads guardado exitosamente
- `400/422` — Error de validación (mostrar mensaje)

---

## 🌍 Variables de Entorno

Crear `.env.local`:

```env
# URL base API backend (IMPORTANTE: prefijo NEXT_PUBLIC_ para acceso desde navegador)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## 📚 Documentación Adicional

| Archivo                                          | Descripción                        |
| ------------------------------------------------ | ---------------------------------- |
| [QUICK_START.md](./QUICK_START.md)               | Guía rápida de inicio              |
| [PREVIEW.md](./PREVIEW.md)                       | Vistas ASCII del diseño responsivo |
| [STRUCTURE.md](./STRUCTURE.md)                   | Estructura visual detallada        |
| [COLOR_GUIDE.md](./COLOR_GUIDE.md)               | Guía de colores y uso              |
| [DEPLOYMENT.md](./DEPLOYMENT.md)                 | Despliegue en Vercel/servidor      |
| [CHANGELOG.md](./CHANGELOG.md)                   | Historial de cambios               |
| [VERIFICACION_FINAL.md](./VERIFICACION_FINAL.md) | Estado final y checklist           |

---

## 🚀 Despliegue

### ✅ Producción con Vercel (Recomendado)

```bash
npm i -g vercel
vercel login
vercel --prod
```

**Variables de entorno en Vercel:**

1. Project → Settings → Environment Variables
2. Añadir: `NEXT_PUBLIC_API_URL=https://api.prod.com/api`

### 📦 Servidor Propio

```bash
npm run build
npm run start
# Ejecuta en http://localhost:3000
```

**Con PM2 (producción):**

```bash
npm install -g pm2
pm2 start npm --name "miss-karencita" -- start
pm2 save
```

---

## ✅ Verificación

```bash
# Build de producción
npm run build
# Output: ✓ Compiled successfully

# Type check
npm run type-check
# Output: No errors

# Desarrollo
npm run dev
# Output: Server running http://localhost:3000
```

---

## 🔐 Consideraciones Legales

- Incluye **Política de Privacidad** (`/politica-datos`)
- Autorización de datos **NO premarcada**
- Datos de menores sujetos a **Ley 1581 de 2012** (Colombia)
- CORS habilitado en backend para dominio de producción

---

## 🗺️ Roadmap Futuro

- [ ] Sección de Precios/Planes
- [ ] Blog/Recursos educativos
- [ ] Multi-idioma (ES/EN)
- [ ] Dark mode
- [ ] PWA (Progressive Web App)
- [ ] Integración con CRM
- [ ] Portal del acudiente (fase 2)
- [ ] Panel de Karen (fase 3)

---

## 🐛 Troubleshooting

**Error: "API no responde"**

```bash
# Verificar que backend está corriendo
curl http://localhost:8000/api/health
# Verificar NEXT_PUBLIC_API_URL en .env.local
```

**Build falla**

```bash
# Limpiar caché
rm -rf .next node_modules
npm install
npm run build
```

**TypeScript errors**

```bash
npm run type-check
# Leer errores y corregir tipos
```

---

## 📝 Notas Importantes

- El proyecto es **mobile-first** (empieza en 320px)
- Todos los estilos usan **TailwindCSS** con variables CSS personalizadas
- Los componentes son **funcionales** con hooks (useState, useRef)
- Directiva **"use client"** solo en componentes con interactividad
- **TypeScript** obligatorio en todo el código

---

## 👥 Colaboradores

- **Diseño & Desarrollo Frontend**: Copilot
- **Propietario**: @MauricioOrtizCano
- **Backend**: Equipo Laravel (separado)

---

## 📄 Licencia

Proyecto privado — Miss Karencita © 2024-2026

---

**¿Preguntas?** Consulta la documentación completa en este directorio o contacta al equipo.
