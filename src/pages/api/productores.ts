import type { APIRoute } from 'astro';

// Mock data for MVP - will be replaced with real database integration
const mockProductores = [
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
];

export const GET: APIRoute = async () => {
	try {
		return new Response(JSON.stringify(mockProductores), {
			status: 200,
			headers: {
				'Content-Type': 'application/json',
			},
		});
	} catch (error) {
		console.error('Error al obtener productores:', error);
		return new Response(JSON.stringify({ error: 'Error al obtener productores' }), {
			status: 500,
			headers: {
				'Content-Type': 'application/json',
			},
		});
	}
};
