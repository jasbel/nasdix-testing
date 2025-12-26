import type { APIRoute } from 'astro';

export const POST: APIRoute = async ({ params }) => {
	try {
		const { id } = params;

		// In production, this would update database
		// For now, we'll just return success
		
		return new Response(
			JSON.stringify({ success: true, message: 'Productor rechazado' }),
			{
				status: 200,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Error al rechazar productor:', error);
		return new Response(
			JSON.stringify({ error: 'Error al rechazar productor' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
