import {
  render,
  screen,
} from "@testing-library/react";

import ProductCard from "./ProductCard";

test(
  "renders product name",
  () => {
    render(
      <ProductCard
        product={{
          id: 1,
          name: "Dell Laptop",
          price: 55000,
        }}
      />
    );

    expect(
      screen.getByText(
        "Dell Laptop"
      )
    ).toBeInTheDocument();
  }
);