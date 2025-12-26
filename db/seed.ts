import { db } from 'astro:db';

// https://astro.build/db/seed
export default async function seed() {
  // Crear usuario admin
  await db.insert('usuarios').values([
    {
      id: 'admin-001',
      nombre: 'Admin Sistema',
      whatsapp: '+59170000000',
      rol: 'admin',
      creado_en: new Date(),
    }
  ]);

  // Crear productores de prueba
  await db.insert('usuarios').values([
    {
      id: 'prod-user-001',
      nombre: 'María González',
      whatsapp: '+59171111111',
      rol: 'productor',
      creado_en: new Date(),
    },
    {
      id: 'prod-user-002',
      nombre: 'Carlos Rodríguez',
      whatsapp: '+59172222222',
      rol: 'productor',
      creado_en: new Date(),
    },
    {
      id: 'prod-user-003',
      nombre: 'Ana Martínez',
      whatsapp: '+59173333333',
      rol: 'productor',
      creado_en: new Date(),
    }
  ]);

  await db.insert('productores').values([
    {
      id: 'prod-001',
      usuario_id: 'prod-user-001',
      nombre_taller: 'Taller de Modas María',
      descripcion: 'Confección de vestidos y blusas artesanales con diseños únicos',
      ubicacion: 'La Paz, Zona Sur',
      estado: 'aprobado',
      creado_en: new Date(),
    },
    {
      id: 'prod-002',
      usuario_id: 'prod-user-002',
      nombre_taller: 'Textiles Rodríguez',
      descripcion: 'Pantalones y camisas de alta calidad a medida',
      ubicacion: 'Cochabamba, Centro',
      estado: 'aprobado',
      creado_en: new Date(),
    },
    {
      id: 'prod-003',
      usuario_id: 'prod-user-003',
      nombre_taller: 'Modas Ana',
      descripcion: 'Ropa infantil y juvenil con diseños modernos',
      ubicacion: 'Santa Cruz, Equipetrol',
      estado: 'aprobado',
      creado_en: new Date(),
    }
  ]);

  // Crear productos de prueba
  await db.insert('productos').values([
    {
      id: 'prod-001-001',
      productor_id: 'prod-001',
      nombre: 'Vestido Floral Primavera',
      descripcion: 'Vestido de verano con estampado floral, talla M, tela de algodón suave',
      precio: 250,
      disponibilidad: 'en_stock',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400'],
      categoria: 'Vestidos',
      creado_en: new Date(),
      actualizado_en: new Date(),
    },
    {
      id: 'prod-001-002',
      productor_id: 'prod-001',
      nombre: 'Blusa Seda Elegante',
      descripcion: 'Blusa de seda con detalles en encaje, ideal para ocasiones especiales',
      precio: 180,
      disponibilidad: 'en_stock',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=400'],
      categoria: 'Blusas',
      creado_en: new Date(),
      actualizado_en: new Date(),
    },
    {
      id: 'prod-002-001',
      productor_id: 'prod-002',
      nombre: 'Pantalón Chino Clásico',
      descripcion: 'Pantalón chino de corte clásico, disponible en varios colores',
      precio: 200,
      disponibilidad: 'en_stock',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400'],
      categoria: 'Pantalones',
      creado_en: new Date(),
      actualizado_en: new Date(),
    },
    {
      id: 'prod-002-002',
      productor_id: 'prod-002',
      nombre: 'Camisa Formal Azul',
      descripcion: 'Camisa formal de algodón, corte slim fit, color azul marino',
      precio: 150,
      disponibilidad: 'por_encargo',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400'],
      categoria: 'Camisas',
      creado_en: new Date(),
      actualizado_en: new Date(),
    },
    {
      id: 'prod-003-001',
      productor_id: 'prod-003',
      nombre: 'Conjunto Niño',
      descripcion: 'Conjunto de pantalón y camiseta para niño, diseño moderno y cómodo',
      precio: 120,
      disponibilidad: 'en_stock',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=400'],
      categoria: 'Infantil',
      creado_en: new Date(),
      actualizado_en: new Date(),
    },
    {
      id: 'prod-003-002',
      productor_id: 'prod-003',
      nombre: 'Vestido Niña Floral',
      descripcion: 'Vestido para niña con estampado floral, ideal para fiestas',
      precio: 180,
      disponibilidad: 'en_stock',
      estado: 'activo',
      imagenes: ['https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400'],
      categoria: 'Infantil',
      creado_en: new Date(),
      actualizado_en: new Date(),
    }
  ]);
}
