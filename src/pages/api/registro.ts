import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const { tipo, nombre, whatsapp, nombre_taller, descripcion_taller, ubicacion } = body;

		// Validate required fields
		if (!tipo || !nombre || !whatsapp) {
			return new Response(
				JSON.stringify({ error: 'Faltan campos requeridos' }),
				{
					status: 400,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Validate producer-specific fields
		if (tipo === 'productor' && (!nombre_taller || !descripcion_taller || !ubicacion)) {
			return new Response(
				JSON.stringify({ error: 'Faltan campos requeridos para productor' }),
				{
					status: 400,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// In production, this would:
		// 1. Create user in database
		// 2. Create producer record if tipo === 'productor'
		// 3. Send verification code via WhatsApp API
		// 4. Return success

		// For now, we'll just return success
		const userId = `user-${Date.now()}`;
		
		return new Response(
			JSON.stringify({ 
				success: true, 
				userId,
				message: 'Registro exitoso. Código enviado por WhatsApp.' 
			}),
			{
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Error al registrar:', error);
		return new Response(
			JSON.stringify({ error: 'Error al registrar usuario' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
