import type { IconType } from "react-icons";
import {
  SiAmericanexpress,
  SiApplepay,
  SiDiscover,
  SiMastercard,
  SiPaypal,
  SiVisa,
} from "react-icons/si";

type PaymentMethod = {
  name: string;
  Icon: IconType;
  className: string;
};

const paymentMethods: PaymentMethod[] = [
  { name: "Visa", Icon: SiVisa, className: "payment-mark--visa" },
  { name: "Mastercard", Icon: SiMastercard, className: "payment-mark--mastercard" },
  { name: "American Express", Icon: SiAmericanexpress, className: "payment-mark--amex" },
  { name: "Discover", Icon: SiDiscover, className: "payment-mark--discover" },
  { name: "PayPal", Icon: SiPaypal, className: "payment-mark--paypal" },
  { name: "Apple Pay", Icon: SiApplepay, className: "payment-mark--applepay" },
];

export function PaymentIcons() {
  return (
    <div className="flex flex-wrap items-center justify-end gap-1.5" aria-label="Accepted payment methods" role="list">
      {paymentMethods.map(({ name, Icon, className }) => (
        <span key={name} className={`payment-mark ${className}`} role="listitem" title={name}>
          <Icon aria-label={name} />
        </span>
      ))}
    </div>
  );
}
