# Stitchify 🧵

> **AI-Powered 3D Clothing Customization & E-Commerce Platform**

---

## 🎯 Problem Statement

Traditional online apparel stores offer static product catalogs with rigid designs and limited personalization. Customers who want custom clothing face major friction points:

- **Lack of Real-Time Visual Proofing**: Customers cannot visualize how custom graphics, text, or AI-generated artwork will realistically look on heavy fabric garments (tees, hoodies, polos, cargos) before ordering.
- **Disconnected Customization Workflows**: Design creation, sizing, placement proofing, and checkout exist in fragmented tools rather than a unified studio environment.
- **Impersonal E-Commerce**: E-commerce platforms lack generative AI capabilities to convert plain text ideas into print-ready artwork on demand.

---

## 💡 Solution

**Stitchify** is a luxury, AI-first clothing customization web application designed for next-generation streetwear and fashion-forward brands.

- **Interactive 360° 3D & 2D Studio**: Users can switch seamlessly between 2D print placement proofing and a full WebGL 360-degree interactive 3D model with realistic fabric shading and studio floor contact shadows.
- **Generative AI Artwork Engine**: Integrated AI designer allowing customers to type text prompts (e.g. *"Japanese Irezumi dragon in fine linework"*) and generate print-ready graphics directly onto their garment canvas.
- **Complete Studio-to-Checkout Pipeline**: Full e-commerce suite featuring dynamic print placement controls (Front, Back, Sleeves), color swatches, GSM fabric specs, instant cart drawers, RHF/Zod validated checkout, and user profile tracking.

---

## 🛠️ Tech Stack

- **Core Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & Design System**: Tailwind CSS v4 (`@theme`), Vanilla CSS design system
- **3D Graphics & Canvas**: Three.js, React Three Fiber (`@react-three/fiber`), Drei (`@react-three/drei`)
- **Animations & Micro-Interactions**: Framer Motion
- **State Management**: Zustand, Zundo (Temporal undo/redo history)
- **Data & Form Validation**: TanStack Query (React Query), React Hook Form, Zod
- **UI Notifications**: Sonner, Canvas Confetti
