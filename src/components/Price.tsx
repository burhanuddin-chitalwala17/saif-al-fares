"use client";

import type { Size } from "@/data/products";
import { saving } from "@/data/products";
import { useStore } from "./StoreProvider";

export function Price({ size, from, large }: { size: Size; from?: boolean; large?: boolean }) {
  const { price } = useStore();
  const off = saving(size);
  return (
    <span className={`price ${large ? "price-lg" : ""}`}>
      {from && <small>from </small>}
      <span className={off ? "price-now" : undefined}>{price(size.priceUsd)}</span>
      {size.compareUsd && (
        <>
          <s aria-label="Was">{price(size.compareUsd)}</s>
          {large && <em className="save">Save {off}%</em>}
        </>
      )}
    </span>
  );
}
