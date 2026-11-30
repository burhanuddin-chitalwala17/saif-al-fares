import { Suspense } from "react";
import { OrderView } from "./OrderView";

export const metadata = { title: "Order confirmed" };

export default function OrderPage() {
  return (
    <Suspense>
      <OrderView />
    </Suspense>
  );
}
