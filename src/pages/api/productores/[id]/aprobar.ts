import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ params }) => {
	try {
		const { id } = params;

		// In production, this would update the database
		// For now, we'll just return success
		
		return new Response(
			JSON.stringify({ success: true, message: 'Productor aprobado' }),
			{
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Error al aprobar productor:', error);
		return new Response(
			JSON.stringify({ error: 'Error al aprobar productor' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
