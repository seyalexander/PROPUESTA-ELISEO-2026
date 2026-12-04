---
name: diseno-ui-moderno
description: Estándares de diseño UI/UX moderno, limpio y profesional con Tailwind CSS y TypeScript.
---

# Reglas de Diseño UI/UX Moderno

Siempre que generes interfaces web, componentes o vistas, aplica estas reglas:

1. **Estética y Jerarquía:**
   - Usa diseño minimalista con amplios espacios en blanco, bordes sutiles (`border-slate-200` o `border-slate-800`) y sombras suaves (`shadow-sm`).
   - Evita colores neón saturados o degradados excesivos. Usa un color primario institucional, un color de acento y tonos neutros (Slate/Zinc) para fondos y textos.
   - Tipografía limpia con jerarquía clara (títulos con `tracking-tight font-semibold`, textos secundarios en tonos neutros).

2. **Componentes e Iconografía:**
   - Usa exclusivamente iconos SVG limpios y minimalistas (estilo Heroicons/Lucide con `stroke-width="1.75"`). Nunca uses emojis como iconos de interfaz.
   - Diseña tarjetas estructuradas con encabezado, cuerpo y acciones claras, asegurando estados `hover` y `focus` accesibles.
   - Asegura diseño 100% responsivo (Mobile-first) con sidebars colapsables y tablas adaptables (`overflow-x-auto`).

3. **Calidad de Código (Angular / HTML / TS / Tailwind):**
   - Escribe funciones, variables y estados en español.
   - Omite comentarios obvios o innecesarios en el código.
   - Mantén las configuraciones de paleta de colores y banderas de visibilidad centralizadas en constantes al inicio del componente o archivo.