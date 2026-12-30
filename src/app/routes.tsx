import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Denuncias } from "./pages/Denuncias";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Profile } from "./pages/Profile";
import { DesignSystem } from "./pages/DesignSystem";
import { Noticias } from "./pages/Noticias";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "noticias", Component: Noticias },
      { path: "denuncias", Component: Denuncias },
      { path: "login", Component: Login },
      { path: "registro", Component: Register },
      { path: "perfil", Component: Profile },
      { path: "sistema-diseno", Component: DesignSystem },
    ],
  },
]);
