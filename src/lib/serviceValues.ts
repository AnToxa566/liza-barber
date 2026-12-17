import { SERVICES_DATA } from '@/config/services';

const services = SERVICES_DATA.flatMap((category) => [...category.items]);
const prices = services.map((service) => service.price);

export const MIN_PRICE = Math.min(...prices);
export const MAX_PRICE = Math.max(...prices);

// Placeholders available in translations: {<id>Price} and {<id>Minutes}, e.g. {mensHaircutPrice}
export const SERVICE_VALUES: Record<string, number> = Object.fromEntries(
  services.flatMap(({ id, price, duration }): [string, number][] => [
    [`${id}Price`, price],
    [`${id}Minutes`, duration],
  ]),
);
