import { useNavigate } from "react-router-dom";

import Button from "../ui/Button";
import Container from "../ui/Container";
import heroImg from "../../assets/hero.png";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#E9E9EB]">
      <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Fresh Arrivals Online
          </h1>

          <p className="mt-4 max-w-md text-muted">
            Discover our newest styles and find the pieces you will wear every day.
          </p>

          <Button
            className="mt-8"
            onClick={() => navigate("/products")}
          >
            View collection
          </Button>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="size-64 overflow-hidden rounded-full bg-surface sm:size-80">
            <img
              src={heroImg}
              alt="Fresh arrivals"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}