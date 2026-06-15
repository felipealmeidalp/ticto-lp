import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite acessar o dev server por IP da rede local (ex.: testar no celular).
  // Os curingas cobrem a LAN inteira, então não precisa editar quando o IP muda.
  allowedDevOrigins: ["192.168.18.55", "192.168.18.*", "192.168.*.*"],
};

export default nextConfig;
