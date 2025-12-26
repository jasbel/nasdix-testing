# Nasdix - Plataforma de E-commerce para Productores de Ropa

Nasdix es una plataforma de comercio electrónico simplificada que conecta productores de ropa artesanal directamente con consumidores en Bolivia, utilizando pagos QR bancarios y coordinación por WhatsApp.

## 🎯 Características del MVP

### Para Clientes
- ✅ Catálogo de productos con búsqueda
- ✅ Página de detalle de producto
- ✅ Flujo de compra sin registro obligatorio
- ✅ Generación de código QR para pago
- ✅ Contacto directo con productores por WhatsApp

### Para Productores
- ✅ Dashboard móvil-friendly
- ✅ Gestión de productos (crear, editar, eliminar)
- ✅ Vista de pedidos recibidos
- ✅ Contacto directo con clientes por WhatsApp
- ✅ Estadísticas básicas de ventas

### Para Administradores
- ✅ Aprobación de productores
- ✅ Gestión de productos
- ✅ Vista general de estadísticas

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js 18+ instalado
- npm o yarn

### Pasos de Instalación

1. **Instalar dependencias:**
```bash
npm install
```

2. **Iniciar servidor de desarrollo:**
```bash
npm run dev
```

3. **Abrir en navegador:**
```
http://localhost:4321
```

## 📁 Estructura del Proyecto

```
nasdix/
├── db/
│   ├── config.ts          # Configuración de base de datos (Astro DB)
│   └── seed.ts           # Datos de prueba
├── src/
│   ├── components/       # Componentes reutilizables
│   ├── layouts/
│   │   └── Layout.astro  # Layout principal
│   ├── pages/
│   │   ├── api/         # Rutas de API
│   │   │   ├── productos.ts
│   │   │   ├── productores.ts
│   │   │   ├── pedidos.ts
│   │   │   └── registro.ts
│   │   ├── admin/
│   │   │   └── dashboard.astro
│   │   ├── productor/
│   │   │   └── dashboard.astro
│   │   ├── producto/
│   │   │   └── [id].astro
│   │   ├── pedido/
│   │   │   └── [id].astro
│   │   ├── index.astro
│   │   ├── login.astro
│   │   ├── registro.astro
│   │   └── sobre-nosotros.astro
│   └── styles/
│       └── global.css
├── public/              # Archivos estáticos
├── astro.config.mjs     # Configuración de Astro
└── package.json
```

## 🔧 Tecnologías Utilizadas

- **Frontend:** Astro 5.16.6
- **Estilos:** Tailwind CSS 4.1.18
- **Base de Datos:** Astro DB (libSQL)
- **UI Components:** React 19.2.3
- **Iconos:** Lucide (SVG inline)

## 📋 Modelo de Datos

### Usuarios
- id, nombre, whatsapp, rol (admin/productor/cliente), creado_en

### Productores
- id, usuario_id, nombre_taller, descripcion, ubicacion, estado (pendiente/aprobado/rechazado)

### Productos
- id, productor_id, nombre, descripcion, precio, disponibilidad (en_stock/agotado/por_encargo), estado (activo/inactivo/eliminado), imagenes, categoria

### Pedidos
- id, producto_id, cliente_nombre, cliente_whatsapp, monto, estado (pendiente/pagado/entregado/cancelado), notas

### Pagos
- id, pedido_id, estado (pendiente/completado/fallido), referencia_qr, metodo_pago (qr/efectivo), monto

## 🎨 Flujo de Usuario

### Cliente
1. Navega por el catálogo de productos
2. Busca productos por nombre, descripción o categoría
3. Ve al detalle de un producto
4. Ingresa nombre y WhatsApp
5. Genera código QR de pago
6. Escanea QR con app bancaria
7. Coordina entrega con productor por WhatsApp

### Productor
1. Se registra en la plataforma
2. Espera aprobación del admin
3. Sube productos con fotos
4. Recibe notificaciones de pedidos
5. Contacta al cliente por WhatsApp
6. Coordina entrega y marca como entregado

### Admin
1. Revisa productores pendientes
2. Aprueba o rechaza productores
3. Monitorea productos y pedidos
4. Gestiona contenido de la plataforma

## 🔐 Autenticación

El MVP utiliza un sistema simplificado:
- **Login:** Ingreso con número de WhatsApp
- **Registro:** Formulario para productores y clientes
- **Verificación:** Código OTP enviado por WhatsApp (placeholder)

## 💳 Pagos QR

### Integración BISA (Placeholder)
El sistema tiene un placeholder para la integración con la API de pagos QR de BISA:

```typescript
// En src/pages/api/pagos/[id].ts
// Implementar lógica real de BISA API
const bisaResponse = await fetch('https://api.bisa.bo/qr', {
  method: 'POST',
  body: JSON.stringify({
    amount: monto,
    reference: referencia_qr,
    // ... otros campos
  })
});
```

## 📱 WhatsApp Integration

La plataforma integra WhatsApp de dos formas:

1. **Botones directos:** Enlaces `wa.me` para contacto inmediato
2. **Notificaciones (placeholder):** Sistema para enviar mensajes automáticos

## 🧪 Datos de Prueba

El sistema incluye datos de prueba en [`db/seed.ts`](db/seed.ts):

- 1 usuario admin
- 3 productores aprobados
- 6 productos de ejemplo
- 1 pedido de ejemplo

Para cargar los datos de prueba:
```bash
npm run db:seed
```

## 🚀 Despliegue

### Build para Producción
```bash
npm run build
```

### Preview Local
```bash
npm run preview
```

### Hosting Recomendado
- **Vercel:** Ideal para Astro (deployment automático)
- **Netlify:** Soporte completo para Astro
- **Cloudflare Pages:** CDN global y edge functions

## 📝 Próximos Pasos (Post-MVP)

1. **Integración Real de Base de Datos:**
   - Conectar Astro DB con Turso o libSQL
   - Migrar datos mock a base de datos real

2. **Autenticación Completa:**
   - Implementar JWT tokens
   - Sesiones persistentes
   - Protección de rutas

3. **Integración BISA API:**
   - Generación real de QR codes
   - Webhooks para confirmación de pago
   - Manejo de estados de pago

4. **WhatsApp Business API:**
   - Envío automático de mensajes
   - Notificaciones de pedidos
   - Respuestas automáticas

5. **Carrito de Compras:**
   - Múltiples productos por pedido
   - Gestión de stock en tiempo real
   - Cálculo de total

6. **Sistema de Calificaciones:**
   - Reseñas de productos
   - Calificación de productores
   - Moderación de comentarios

7. **Filtros Avanzados:**
   - Búsqueda por rango de precios
   - Filtros por categoría
   - Ordenamiento por precio/novedad

8. **Panel de Admin Mejorado:**
   - Reportes y analytics
   - Gestión de usuarios
   - Configuración de plataforma

## 🐛 Problemas Conocidos

1. **Base de Datos Mock:** Los datos se almacenan en memoria y se pierden al reiniciar el servidor
2. **QR Code Placeholder:** El código QR es visual, no funcional
3. **Sin Persistencia:** No hay base de datos real conectada
4. **Sin Validación Real:** Los formularios no validan completamente

## 📄 Licencia

Este proyecto es propiedad de Nasdix. Todos los derechos reservados.

## 👥 Equipo

Desarrollado para conectar productores de ropa artesanal en Bolivia con consumidores locales.

## 📞 Soporte

- **WhatsApp:** +591 70000000
- **Email:** contacto@nasdix.bo

---

**Nota:** Este es un MVP (Minimum Viable Product) diseñado para validación rápida. Muchas funcionalidades son placeholders que deben ser implementadas completamente en producción.
