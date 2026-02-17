# 🛍️ MegaShop - E-commerce Moderno

Un e-commerce completo y moderno construido con **Astro**, con una estructura perfectamente organizada y todas las funcionalidades que necesitas para vender online.

## 📁 Estructura del Proyecto

```
src/
├── styles/              # 🎨 Estilos CSS organizados
│   ├── global.css       # Estilos globales
│   ├── header.css       # Estilos del header
│   ├── products.css     # Estilos de productos y filtros
│   └── cart.css         # Estilos del carrito
│
├── components/          # ⚙️ Componentes Astro reutilizables
│   ├── Header.astro     # Header con búsqueda y carrito
│   ├── ProductCard.astro # Card individual de producto
│   ├── Filters.astro    # Filtros por categoría
│   └── Cart.astro       # Modal del carrito
│
├── data/                # 📊 Datos del proyecto
│   └── products.ts      # Lista de productos
│
├── pages/               # 📄 Páginas Astro
│   └── index.astro      # Página principal
│
├── layouts/             # 🎭 Layouts
│   └── Layout.astro     # Layout base
│
└── utils/               # 🛠️ Utilidades (para futuras funciones)
```

## ✨ Características Principales

### 🔍 **Búsqueda en Tiempo Real**
- Barra de búsqueda en el header
- Filtra productos mientras escribes
- Búsqueda por nombre de producto

### 🏷️ **Filtrado por Categorías**
- Panel de filtros en la izquierda
- Categorías disponibles:
  - Electrónica
  - Audio
  - Wearables
  - Fotografía
  - Accesorios
- Selecciona múltiples categorías

### 🛒 **Carrito de Compras Completo**
- Agregar/eliminar productos
- Cambiar cantidades
- Cálculo automático de totales
- Impuestos incluidos (16%)
- Almacenamiento local (persistencia)
- Interfaz lateral moderna

### 💳 **Resumen de Compra**
- Cantidad total de items
- Subtotal de la compra
- Cálculo de impuestos
- Total final
- Botón de pago

### 📱 **Diseño Responsivo**
- Funciona en desktop, tablet y móvil
- Grid adaptativo
- Navegación intuitiva

## 🚀 Cómo Usar

### Instalación
```bash
npm install
```

### Iniciar Servidor de Desarrollo
```bash
npm run dev
```
El servidor estará disponible en `http://localhost:4321` (o el siguiente puerto disponible)

### Compilar para Producción
```bash
npm run build
```

### Visualizar Build de Producción
```bash
npm run preview
```

## 📦 Productos Disponibles

El e-commerce viene con 8 productos de ejemplo:

1. **Laptop Gaming** - $1,299.99
2. **Auriculares Inalámbricos** - $89.99
3. **Smartwatch** - $199.99
4. **Cámara Digital** - $749.99
5. **Tablet 10 pulgadas** - $449.99
6. **Mouse Gaming** - $59.99
7. **Teclado Mecánico** - $129.99
8. **Monitor 4K** - $399.99

Puedes editar fácilmente los productos en `src/data/products.ts`

## 🎨 Personalización

### Cambiar Colores del Tema
En los archivos CSS (especialmente `header.css` y `products.css`):
- Color primario: `#667eea`
- Color secundario: `#764ba2`
- Color de alerta: `#ff6b6b`

### Agregar Nuevos Productos
Edita `src/data/products.ts`:
```typescript
{
  id: 9,
  name: "Nuevo Producto",
  price: 99.99,
  category: "Tu Categoría",
  image: "https://imagen-url.com/product.jpg",
  description: "Descripción del producto"
}
```

### Crear Nuevas Categorías
Solo agrega la categoría al campo `category` en los productos. Los filtros se generarán automáticamente.

## 🔧 Tecnologías Utilizadas

- **Astro** - Framework web moderno
- **TypeScript** - Tipado de JavaScript
- **CSS Modular** - Estilos organizados
- **LocalStorage** - Persistencia de carrito

## 📋 Funcionalidades por Implementar (Futuro)

- [ ] Sistema de autenticación
- [ ] Pasarela de pagos (Stripe, PayPal)
- [ ] Base de datos para productos
- [ ] Panel admin
- [ ] Historial de compras
- [ ] Recomendaciones personalizadas
- [ ] Reviews de productos

## 📝 Notas

- El carrito se guarda en navegador (localStorage)
- Los impuestos se calculan al 16%
- Las imágenes de productos son de Unsplash (se pueden reemplazar)
- El proyecto está listo para agregar funcionalidades como pago, autenticación, etc.

## 🎯 Cómo Usar el E-commerce

### Buscar Productos
1. Usa la barra de búsqueda en el header
2. Escribe el nombre del producto
3. Los resultados se filtran en tiempo real

### Filtrar por Categoría
1. Abre el panel de filtros en la izquierda
2. Selecciona una o más categorías
3. Los productos se filtran automáticamente

### Agregar Productos al Carrito
1. Haz clic en el botón "Agregar" en cualquier producto
2. Se abrirá el carrito automáticamente
3. Verás el producto agregado

### Gestionar el Carrito
1. Haz clic en el botón "🛒 Carrito" en el header
2. Aumenta o disminuye cantidades con los botones +/-
3. Elimina productos con el botón "Eliminar"
4. Ve el total actualizado automáticamente

### Finalizar Compra
1. Verifica tu carrito
2. Se calcula automáticamente:
   - Cantidad de items
   - Subtotal
   - Impuestos (16%)
   - Total final
3. Haz clic en "Proceder al Pago" para finalizar

## 👨‍💻 Desarrollado por

Este proyecto es un e-commerce moderno y totalmente funcional con una arquitectura limpia y escalable.

---

**¡Disfruta vendiendo con MegaShop! 🎉**
