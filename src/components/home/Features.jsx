import { CreditCard, ShieldCheck, Truck } from "lucide-react";
import Container from "../ui/Container";

const features = [
  { icon: Truck, title: "Free Shipping", text: "Free delivery on every order over $50, straight to your door." },
  { icon: ShieldCheck, title: "Satisfaction Guarantee", text: "Not happy with your order? Return it within 30 days." },
  { icon: CreditCard, title: "Secure Payment", text: "Your payment details are encrypted and always protected." },
];

export default function Features() {
  return (
    <section className="border-y border-neutral-100">
      <Container className="grid gap-8 py-12 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <Icon className="size-5" aria-hidden />
            <h3 className="mt-3 text-sm font-semibold">{title}</h3>
            <p className="mt-1 max-w-xs text-sm text-muted">{text}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}