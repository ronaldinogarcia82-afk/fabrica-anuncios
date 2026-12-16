// ⚙️ Configuración de pagos de Pequeños Trazos. Solo cambia lo que está entre comillas.
window.PT = {
  // Píxel de Meta de la cuenta publicitaria (cuenta los clics y las compras de los anuncios).
  PIXEL_ID: '1416660880016221',

  // 💳 Whop (tarjeta débito/crédito): pega aquí el link de pago de cada aporte.
  //    En Whop: crea el producto "Pequeños Trazos" y un plan de PAGO ÚNICO por cada valor.
  WHOP: {
    19000: '',
    25000: '',
    30000: '',
    38000: '',
  },

  // 📱 Nequi, PSE, Bancolombia (Wompi o Bold): un link de pago con "monto abierto"
  //    (el cliente escribe el valor de su aporte). Déjalo vacío si aún no lo tienes.
  LINK_LOCAL: '',
  NOMBRE_LOCAL: 'Nequi · PSE · Bancolombia',

  // 📎 Solo para pagos con el link local: dónde descarga el PDF después de pagar
  //    (por ejemplo, un link de Google Drive "cualquier persona con el link puede ver").
  //    Whop no lo necesita: entrega el PDF solo, en la cuenta del cliente.
  DESCARGA: '',
};
