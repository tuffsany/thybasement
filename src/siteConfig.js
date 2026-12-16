import logoImg from "../assets/logo.svg";
import heroImg from "../assets/background.webp";

export const site = {
  logo: logoImg,
  nav: [
    { label: "Home", path: "/home" },
    { label: "About Us", path: "/about" },
    { label: "Gallery", path: "/gallery" },
    { label: "Account", path: "/account" },
  ],
  hero: {
    title: "The Basement",
    subtitle: "YYC Photography Studio",
    image: heroImg,
  },
  pages: {
    about: { title: "About", text: "Studio story goes here" },
    gallery: { title: "Gallery", text: "Cool photos are here" },
    account: { title: "Account", text: "Account details" },
  },
};
