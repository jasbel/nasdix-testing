import type { APIRoute } from 'astro';

// Mock data for MVP - will be replaced with real database integration
let mockProductos = [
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
];

export const GET: APIRoute = async () => {
	try {
		return new Response(JSON.stringify(mockProductos), {
			status: 200,
			headers: {
				'Content-Type': 'application/json',
			},
		});
	} catch (error) {
		console.error('Error al obtener productos:', error);
		return new Response(JSON.stringify({ error: 'Error al obtener productos' }), {
			status: 500,
			headers: {
				'Content-Type': 'application/json',
			},
		});
	}
};

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const { nombre, descripcion, precio, categoria, disponibilidad, imagen } = body;

		// Validate required fields
		if (!nombre || !descripcion || !precio || !categoria || !disponibilidad || !imagen) {
			return new Response(
				JSON.stringify({ error: 'Faltan campos requeridos' }),
				{
					status: 400,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Create new product
		const nuevoProducto = {
			id: `prod-${Date.now()}`,
			productor_id: 'prod-001', // In production, this would come from authenticated user
			nombre,
			descripcion,
			precio,
			disponibilidad,
			estado: 'activo',
			imagenes: [imagen],
			categoria,
			creado_en: new Date(),
			actualizado_en: new Date(),
		};

		mockProductos.push(nuevoProducto);

		return new Response(
			JSON.stringify({ success: true, producto: nuevoProducto }),
			{
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Error al crear producto:', error);
		return new Response(
			JSON.stringify({ error: 'Error al crear producto' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
