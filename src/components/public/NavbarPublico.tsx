"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, MessageCircle, Trophy } from "lucide-react";
import type { ConfigPublicaDTO } from "@/lib/config-publica";

interface NavbarPublicoProps {
    config: ConfigPublicaDTO;
}

function normalizarNumeroWhatsapp(raw: string): string {
    const digitos = (raw || "").replace(/\D/g, "");
    if (!digitos) return "";
    return digitos.length === 9 ? `51${digitos}` : digitos;
}

export default function NavbarPublico({ config }: NavbarPublicoProps) {
    const [abierto, setAbierto] = useState(false);
    const pathname = usePathname();

    const whatsappLimpio = normalizarNumeroWhatsapp(config.whatsappNumero);
    const whatsappUrl = whatsappLimpio
        ? `https://wa.me/${whatsappLimpio}?text=${encodeURIComponent(
            `Hola, deseo información sobre los sorteos de ${config.nombreComercial}.`
        )}`
        : null;

    const esSorteos = pathname === "/" || pathname === "/sorteos";
    const esRegalos = pathname === "/regalos";
    const esGourmet = pathname === "/gourmet";
    const esConsultar = pathname === "/consultar";

    const claseTab = (activo: boolean) =>
        `flex h-full items-center px-3.5 text-sm transition ${activo
            ? "border-b-2 border-[#B84FFF] font-bold text-[#B84FFF]"
            : "font-medium text-slate-800 hover:text-[#6C1297]"
        }`;

    return (
        <header
            className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-md"
            style={{
                background:
                    "linear-gradient(90deg, rgba(45,11,71,0.92) 0%, rgba(74,20,115,0.90) 50%, rgba(45,11,71,0.92) 100%)",
            }}
        >
            <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-4 sm:h-[88px] sm:px-6 lg:px-8">
                {/* Logo y marca */}
                <Link href="/sorteos" className="flex items-center gap-3">
                    {config.logoPrincipalUrl ? (
                        <img
                            src={config.logoPrincipalUrl}
                            alt={config.nombreComercial}
                            className="h-11 w-auto max-w-[165px] object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:h-12"
                        />
                    ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6C1297] shadow-md">
                            <Trophy className="h-5 w-5" />
                        </div>
                    )}

                    <div className="leading-tight">
                        <span className="block text-base font-black tracking-tight text-white">
                            {config.nombreComercial}
                        </span>
                        {config.slogan && (
                            <span className="hidden text-[11px] text-purple-100/80 sm:block">
                                {config.slogan}
                            </span>
                        )}
                    </div>
                </Link>

                {/* Navegación escritorio: barra blanca estilo cápsula */}
                <div className="hidden items-center gap-4 md:flex">
                    <nav
                        aria-label="Navegación principal"
                        className="flex h-[42px] items-center rounded-2xl bg-[#FBF6FF] px-2.5 shadow-[0_8px_24px_rgba(15,5,30,0.35)]"
                    >
                        <Link href="/sorteos" className={claseTab(esSorteos)}>
                            Sorteos
                        </Link>

                        <Link href="/regalos" className={claseTab(esRegalos)}>
                            Regalos
                        </Link>

                        <Link href="/gourmet" className={claseTab(esGourmet)}>
                            Gourmet
                        </Link>

                        <Link
                            href="/#premios"
                            className="flex h-full items-center px-3.5 text-sm font-medium text-slate-800 transition hover:text-[#6C1297]"
                        >
                            Premios
                        </Link>

                        <Link
                            href="/consultar"
                            className={`flex h-full items-center gap-1.5 px-3.5 text-sm transition ${esConsultar
                                    ? "border-b-2 border-[#B84FFF] font-bold text-[#B84FFF]"
                                    : "font-medium text-slate-800 hover:text-[#6C1297]"
                                }`}
                        >
                            <Search className="h-3.5 w-3.5 text-[#9333EA]" />
                            Consultar DNI
                        </Link>
                    </nav>

                    {whatsappUrl && (
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-[42px] items-center gap-2 rounded-full bg-white px-5 text-sm font-extrabold text-[#2D0B47] shadow-[0_8px_24px_rgba(15,5,30,0.35)] transition hover:scale-105 hover:bg-[#FBF6FF]"
                        >
                            <MessageCircle className="h-4 w-4 text-emerald-600" />
                            WhatsApp
                        </a>
                    )}
                </div>

                {/* Controles móviles */}
                <div className="flex items-center gap-2 md:hidden">
                    <Link
                        href="/consultar"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#2D0B47] shadow"
                    >
                        <Search className="h-3.5 w-3.5 text-[#9333EA]" />
                        DNI
                    </Link>

                    <button
                        type="button"
                        onClick={() => setAbierto((prev) => !prev)}
                        className="rounded-xl bg-white/15 p-2 text-white backdrop-blur-md transition hover:bg-white/25"
                        aria-label="Abrir menú de navegación"
                    >
                        {abierto ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Menú desplegable móvil */}
            {abierto && (
                <div className="space-y-2 border-t border-white/15 bg-[#2D0B47]/95 px-4 py-4 backdrop-blur-xl md:hidden">
                    <Link
                        href="/sorteos"
                        onClick={() => setAbierto(false)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-bold ${esSorteos
                                ? "bg-white text-[#6C1297]"
                                : "text-white hover:bg-white/10"
                            }`}
                    >
                        Sorteos
                    </Link>

                    <Link
                        href="/regalos"
                        onClick={() => setAbierto(false)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-bold ${esRegalos
                                ? "bg-white text-[#6C1297]"
                                : "text-white hover:bg-white/10"
                            }`}
                    >
                        Regalos
                    </Link>

                    <Link
                        href="/gourmet"
                        onClick={() => setAbierto(false)}
                        className={`block rounded-xl px-4 py-2.5 text-sm font-bold ${esGourmet
                                ? "bg-white text-[#6C1297]"
                                : "text-white hover:bg-white/10"
                            }`}
                    >
                        Gourmet
                    </Link>

                    <Link
                        href="/#premios"
                        onClick={() => setAbierto(false)}
                        className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                    >
                        Ver Premios
                    </Link>

                    <Link
                        href="/consultar"
                        onClick={() => setAbierto(false)}
                        className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${esConsultar
                                ? "bg-white text-[#6C1297]"
                                : "bg-white/10 text-white hover:bg-white/20"
                            }`}
                    >
                        <Search className="h-4 w-4 text-purple-300" />
                        Consultar tickets por DNI
                    </Link>

                    {whatsappUrl && (
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-[#2D0B47] shadow"
                        >
                            <MessageCircle className="h-4 w-4 text-emerald-600" />
                            Escribir por WhatsApp
                        </a>
                    )}
                </div>
            )}
        </header>
    );
}