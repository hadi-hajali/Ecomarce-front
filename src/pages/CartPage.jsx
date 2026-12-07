import Container from "../components/ui/Container";
import CartBreadcrumb from "../components/cart/CartBreadcrumb";
import CartList from "../components/cart/CartList";
import OrderSummary from "../components/cart/OrderSummary";

export default function CartPage() {
  return (
    <>
      <CartBreadcrumb />

      <Container>
        <div className="grid items-start gap-10 py-12 lg:grid-cols-[1fr_340px]">

          <CartList />

          <OrderSummary />

        </div>
      </Container>
    </>
  );
}