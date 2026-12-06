import type { Metadata } from "next";
import { Finder } from "./Finder";

export const metadata: Metadata = {
  title: "Scent Finder",
  description: "Answer four quick questions and get three fragrance suggestions from Saif Al Fares, with the reasons why.",
};

export default function FinderPage() {
  return <Finder />;
}
