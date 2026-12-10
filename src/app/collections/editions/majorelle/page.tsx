import type { Metadata } from "next";
import Majorelle from "./Majorelle";

export const metadata: Metadata = {
  title: "Tunique Majorelle | Éditions | JeanPhilippe Tourigny",
};

export default function MajorellePage() {
  return <Majorelle />;
}
