import type { APIRoute } from 'astro';

// Mock storage for orders (will be replaced with database)
let pedidos: any[] = [];
let pagos: any[] = [];

export const POST: APIRoute = async ({ request }) => {
	try {
		const body = await request.json();
		const { producto_id, cliente_nombre, cliente_whatsapp, monto, notas } = body;

		// Validate required fields
		if (!producto_id || !cliente_nombre || !cliente_whatsapp || !monto) {
			return new Response(
				JSON.stringify({ error: 'Faltan campos requeridos' }),
				{
					status: 400,
					headers: { 'Content-Type': 'application/json' },
				}
			);
		}

		// Create order
		const pedido_id = `pedido-${Date.now()}`;
		const pedido = {
			id: pedido_id,
			producto_id,
			cliente_nombre,
			cliente_whatsapp,
			monto,
			estado: 'pendiente',
			notas: notas || '',
			creado_en: new Date(),
		};
		pedidos.push(pedido);

		// Create payment record
		const pago_id = `pago-${Date.now()}`;
		const pago = {
			id: pago_id,
			pedido_id,
			estado: 'pendiente',
			referencia_qr: `QR-${Date.now()}`,
			metodo_pago: 'qr',
			monto,
			creado_en: new Date(),
		};
		pagos.push(pago);

		return new Response(
			JSON.stringify({
				pedido_id,
				pago_id,
				referencia_qr: pago.referencia_qr,
				monto,
				estado: 'pendiente',
			}),
			{
				status: 201,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	} catch (error) {
		console.error('Error al crear pedido:', error);
		return new Response(
			JSON.stringify({ error: 'Error al crear pedido' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};

export const GET: APIRoute = async () => {
	try {
		return new Response(JSON.stringify(pedidos), {
			status: 200,
			headers: { 'Content-Type': 'application/json' },
		});
	} catch (error) {
		return new Response(
			JSON.stringify({ error: 'Error al obtener pedidos' }),
			{
				status: 500,
				headers: { 'Content-Type': 'application/json' },
			}
		);
	}
};
