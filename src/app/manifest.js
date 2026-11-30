export default function manifest() {
  return {
    name: "ImageKFormat — Every image, the right format",
    short_name: "ImageKFormat",
    description:
      "Convert JPEG, PNG, WebP and AVIF, optimise for the web, resize with intent and remove backgrounds — one clean studio, no sign-up.",
    start_url: "/",
    display: "standalone",
    background_color: "#08090a",
    theme_color: "#08090a",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
