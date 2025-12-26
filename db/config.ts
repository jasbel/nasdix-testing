import { defineDb, defineTable, column } from 'astro:db';

// https://astro.build/db/config
export default defineDb({
  tables: {
    usuarios: defineTable({
      columns: {
        id: column.text({ primaryKey: true }),
        nombre: column.text(),
        whatsapp: column.text({ unique: true }),
        rol: column.text({ default: 'cliente' }), // 'admin', 'productor', 'cliente'
        creado_en: column.date({ default: new Date() }),
      }
    }),
    
    productores: defineTable({
      columns: {
        id: column.text({ primaryKey: true }),
        usuario_id: column.text(),
        nombre_taller: column.text(),
        descripcion: column.text(),
        ubicacion: column.text(),
        estado: column.text({ default: 'pendiente' }), // 'pendiente', 'aprobado', 'rechazado'
        creado_en: column.date({ default: new Date() }),
      }
    }),
    
    productos: defineTable({
      columns: {
        id: column.text({ primaryKey: true }),
        productor_id: column.text(),
        nombre: column.text(),
        descripcion: column.text(),
        precio: column.number(),
        disponibilidad: column.text({ default: 'en_stock' }), // 'en_stock', 'agotado', 'por_encargo'
        estado: column.text({ default: 'activo' }), // 'activo', 'inactivo', 'eliminado'
        imagenes: column.json({ default: [] }), // Array de URLs
        categoria: column.text(),
        creado_en: column.date({ default: new Date() }),
        actualizado_en: column.date({ default: new Date() }),
      }
    }),
    
    pedidos: defineTable({
      columns: {
        id: column.text({ primaryKey: true }),
        producto_id: column.text(),
        cliente_nombre: column.text(),
        cliente_whatsapp: column.text(),
        monto: column.number(),
        estado: column.text({ default: 'pendiente' }), // 'pendiente', 'pagado', 'entregado', 'cancelado'
        notas: column.text(),
        creado_en: column.date({ default: new Date() }),
      }
    }),
    
    pagos: defineTable({
      columns: {
        id: column.text({ primaryKey: true }),
        pedido_id: column.text(),
        estado: column.text({ default: 'pendiente' }), // 'pendiente', 'completado', 'fallido'
        referencia_qr: column.text(),
        metodo_pago: column.text(), // 'qr', 'efectivo'
        monto: column.number(),
        creado_en: column.date({ default: new Date() }),
        completado_en: column.date(),
      }
    })
  }
});
