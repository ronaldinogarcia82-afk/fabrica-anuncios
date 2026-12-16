// ⚙️ Configuración de pagos de Pequeños Trazos. Solo cambia lo que está entre comillas.
window.PT = {
  // Píxel de Meta de la cuenta publicitaria (cuenta los clics y las compras de los anuncios).
  PIXEL_ID: '1416660880016221',

  // 💳 Whop (Nequi, PSE, Bancolombia y tarjeta) · producto prod_DwAEmuUPedQDT: pega aquí el link de pago de cada aporte.
  //    En Whop: crea el producto "Pequeños Trazos" y un plan de PAGO ÚNICO por cada valor.
  WHOP: {
    19000: 'https://whop.com/checkout/ch_UgimqMYhKMTTZSc/',
    25000: 'https://whop.com/checkout/ch_HoV2PochrtMbHLO/',
    30000: 'https://whop.com/checkout/ch_9cSw2VK0MHwDL6y/',
    38000: 'https://whop.com/checkout/ch_AjQ6XFdcL1byS3I/',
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
