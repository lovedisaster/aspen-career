import type { Dictionary } from "@/i18n";

type OfferPrice = {
  price: string;
  pricePrefix?: string;
  gstIncluded?: boolean;
  gstPending?: boolean;
};

export function getOfferPrice(offer: OfferPrice, labels: Dictionary["common"]) {
  return {
    prefix: offer.pricePrefix,
    amount: offer.price,
    tax: offer.gstPending ? undefined : offer.gstIncluded ? labels.gstIncluded : labels.gst,
  };
}
