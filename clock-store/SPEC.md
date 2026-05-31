# Chronos - Tienda de Relojes de Lujo

## Project Overview
- **Nombre**: Chronos
- **Tipo**: E-commerce de relojes de alta gama
- **Funcionalidad**: Tienda completa con catálogo, carrito y pasarela de pagos
- **Usuario objetivo**: Compradores de relojes de lujo/minimalistas
- **Panel Admin**: Administración de productos sin código

## UI/UX Specification

### Layout Structure
- **Header**: Logo minimalista + navegación + ícono carrito
- **Hero**: Imagen grande con mensaje elegante + CTA
- **Catálogo**: Grid de productos (3 columnas desktop, 2 tablet, 1 mobile)
- **Footer**: Links útiles + redes sociales + copyright

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

#### Color Palette
- **Primario**: `#0A0A0A` (negro profundo)
- **Secundario**: `#1A1A1A` (gris muy oscuro)
- **Acento**: `#C9A962` (dorado champagne)
- **Fondo**: `#FAFAFA` (blanco suave)
- **Texto**: `#1A1A1A` (negro)
- **Texto claro**: `#6B6B6B` (gris medio)

#### Tipografía
- **Headings**: "Cormorant Garamond", serif (elegante, clásico)
- **Body**: "Outfit", sans-serif (moderno, limpio)
- **Sizes**:
  - H1: 4rem (64px)
  - H2: 2.5rem (40px)
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

#### Spacing System
- Base: 8px
- Section padding: 80px vertical
- Container max-width: 1200px

### Components

#### Header
- Logo: Texto "CHRONOS" en Cormorant Garamond, letter-spacing: 0.3em
- Nav: Inicio, Colección, Nosotros, Contacto
- Carrito: Ícono con badge de cantidad
- Fondo transparente que se vuelve white en scroll
- Sticky

#### Hero Section
- Fondo: Imagen de reloj premium con overlay oscuro
- Texto centrado: "Timeless Elegance"
- Subtítulo: "Donde cada segundo cuenta"
- Botón: "Descubre la colección" (outline dorado)

#### Product Card
- Imagen con hover: slight zoom
- Nombre del reloj
- Marca
- Precio en dorado
- Hover: sombra sutil, border dorado

#### Carrito (Sidebar)
- Slide from right
- Lista de productos
- Total
- Botón checkout

#### Footer
- 3 columnas: Información, Navegación, Contacto
- Fondo negro
- Texto dorado en acentos

## Functionality Specification

### Core Features
1. **Catálogo de productos**: Grid con filtros por categoría
2. **Carrito de compras**: Agregar, quitar, modificar cantidad
3. **Checkout**: Formulario de información + integración de pago (Stripe simulation)
4. **Responsive**: Totally mobile-first

### Productos de Ejemplo (Mock Data)
- 6 relojes con:
  - id, nombre, marca, precio, imagen, descripción, categoría

### User Interactions
- Hover effects en botones y cards
- Animaciones suaves (300ms ease)
- Scroll animations con fade-in

## Acceptance Criteria
- [ ] Página carga sin errores
- [ ] Diseño es minimalista y elegante
- [ ] Colores dorados y negros transmiten lujo
- [ ] Carrito funciona (agregar productos)
- [ ] Responsive en mobile/tablet/desktop
- [ ] Tipografía legible y profesional
- [ ] Imágenes de productos se cargan correctamente