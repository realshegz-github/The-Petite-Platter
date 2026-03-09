import { MenuPage } from "~/templates/menu/MenuPage";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Menu() {
  return <><MenuPage/></>;
}
