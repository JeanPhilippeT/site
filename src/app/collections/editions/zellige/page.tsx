import type { Metadata } from "next";
import Zellige from "./Zellige";

export const metadata: Metadata = {
  title: "Top Zellige | Éditions | JeanPhilippe Tourigny",
};

export default function ZelligePage() {
  return <Zellige />;
}
