// Oferta vigente confirmada pelo usuário em 07/12/2026.
export const ESSENTIAL_OFFER = {
  price: 500,
  currency: 'BRL',
  installments: 3,
};
const brl = value => `R$ ${value.toFixed(2).replace('.', ',')}`;
export const ESSENTIAL_PRICE = brl(ESSENTIAL_OFFER.price);
export const ESSENTIAL_INSTALLMENTS = `em até ${ESSENTIAL_OFFER.installments}x`;
