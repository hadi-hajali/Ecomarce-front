import Container from "../components/ui/Container";

const columns = [
  { title: "Support", items: ["FAQ", "Return Policy", "Shipping Policy"] },
  { title: "Company", items: ["About Us", "Contact", "Careers"] },
  { title: "Account", items: ["My Account", "Orders", "Cart"] },
];

const payments = ["Visa", "Mastercard", "PayPal"];

export default function Footer() {
  return (
    <footer className="bg-[#E9E9EB]">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)_1.2fr]">
          <div>
            <p className="font-semibold">Ecommerce</p>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Simple, comfortable everyday clothing for the whole family.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-medium">{col.title}</p>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-muted hover:text-ink">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-sm font-medium">Accepted payments</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {payments.map((p) => (
                <li key={p} className="rounded border border-neutral-200 px-2 py-1 text-xs text-muted">{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-muted">
          © {new Date().getFullYear()} Ecommerce. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}