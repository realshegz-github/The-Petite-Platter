import HeroBanner from "~/templates/landing/HeroBanner";
import type { Route } from "./+types/home";
import { HomePage } from "~/templates/landing/HomePage";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return <><HeroBanner/>
  <HomePage/></>;
}
