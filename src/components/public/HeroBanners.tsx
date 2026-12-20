"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    Search,
    Clock,
    ShieldCheck,
    Ticket,
    Gift,
    MessageCircle,
} from "lucide-react";
import type {
    BannerPublicoDTO,
    ConfigPublicaDTO,
    PremioPublicoDTO,
} from "@/lib/config-publica";
import AnimacionImagen from "@/components/public/AnimacionImagen";
import ContadorRegresivo from "@/components/public/ContadorRegresivo";

interface HeroBannersProps {
    config: ConfigPublicaDTO;
    banners: BannerPublicoDTO[];
    proximoPremio: PremioPublicoDTO | null;
    premios?: PremioPublicoDTO[];
}

function obtenerEtiquetaDias(
    fechaIso: string,
    ahoraMs: number | null
): string {
    if (ahoraMs === null) return "Próximo sorteo";

    const diffMs = new Date(fechaIso).getTime() - ahoraMs;
    if (diffMs <= 0) return "¡Sorteo hoy!";

    const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diffMs / (1000 * 60 * 60)) % 24);

    if (dias === 0) {
        return horas <= 1 ? "¡Falta menos de 1 hora!" : `¡Faltan ${horas} horas!`;
    }
    if (dias === 1) return "¡Falta solo 1 día!";
    return `Faltan ${dias} días para el sorteo`;
}

function construirUrlWhatsappBanner(
    numeroRaw: string,
    tituloBanner: string
): string | null {
    const digitos = (numeroRaw || "").replace(/\D/g, "");
    if (!digitos) return null;
    const numeroConCodigo = digitos.length === 9 ? `51${digitos}` : digitos;
    const mensaje = `Estoy interesado en ${tituloBanner}, quisiera más información`;
    return `https://wa.me/${numeroConCodigo}?text=${encodeURIComponent(mensaje)}`;
}

export default function HeroBanners({
    config,
    banners,
    proximoPremio,
    premios = [],
}: HeroBannersProps) {
    const [indice, setIndice] = useState(0);
    const [ahoraMs, setAhoraMs] = useState<number | null>(null);

    useEffect(() => {
        setAhoraMs(Date.now());
        const t = setInterval(() => setAhoraMs(Date.now()), 60000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (banners.length <= 1) return;
        const timer = setInterval(() => {
            setIndice((prev) => (prev + 1) % banners.length);
        }, 6500);
        return () => clearInterval(timer);
    }, [banners.length]);

    const bannerActual = banners.length > 0 ? banners[indice] : null;

    const premioVinculado =
        (bannerActual?.premioSlug
            ? premios.find((p) => p.slug === bannerActual.premioSlug)
            : null) || proximoPremio;

    const etiquetaDias = premioVinculado
        ? obtenerEtiquetaDias(premioVinculado.fechaSorteo, ahoraMs)
        : null;

    const whatsappBannerUrl = bannerActual
        ? construirUrlWhatsappBanner(config.whatsappNumero, bannerActual.titulo)
        : null;

    const irAnterior = () => {
        setIndice((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
    };

    const irSiguiente = () => {
        setIndice((prev) => (prev + 1) % banners.length);
    };

    return (
        <section id="como-participar" className="relative overflow-hidden">
            <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
                {/* Bloque de Banners PNG protagonistas */}
                {bannerActual && (
                    <div className="grid items-center gap-10 rounded-[32px] border border-white/20 bg-white/10 p-6 backdrop-blur-md sm:p-10 lg:grid-cols-12">
                        {/* Imagen PNG limpia clickeable hacia WhatsApp */}
                        <div className="relative order-1 flex items-center justify-center lg:order-2 lg:col-span-6">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-72 w-72 rounded-full bg-white/20 blur-3xl sm:h-96 sm:w-96"
                            />

                            {whatsappBannerUrl ? (
                                <a
                                    href={whatsappBannerUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    title={`Consultar por WhatsApp: ${bannerActual.titulo}`}
                                    className="group relative block h-72 w-full max-w-lg cursor-pointer sm:h-[380px]"
                                >
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={bannerActual.id}
                                            initial={{ opacity: 0, scale: 0.94, y: 12 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96, y: -12 }}
                                            transition={{ duration: 0.4 }}
                                            className="h-full w-full"
                                        >
                                            <AnimacionImagen
                                                src={bannerActual.imagenPngUrl}
                                                alt={bannerActual.titulo}
                                                animacion={bannerActual.animacion}
                                                className="h-full w-full object-contain drop-shadow-[0_24px_38px_rgba(20,5,35,0.75)] transition-transform duration-300 group-hover:scale-[1.03]"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </a>
                            ) : (
                                <div className="relative h-72 w-full max-w-lg sm:h-[380px]">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={bannerActual.id}
                                            initial={{ opacity: 0, scale: 0.94, y: 12 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.96, y: -12 }}
                                            transition={{ duration: 0.4 }}
                                            className="h-full w-full"
                                        >
                                            <AnimacionImagen
                                                src={bannerActual.imagenPngUrl}
                                                alt={bannerActual.titulo}
                                                animacion={bannerActual.animacion}
                                                className="h-full w-full object-contain drop-shadow-[0_24px_38px_rgba(20,5,35,0.75)]"
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            )}

                            {banners.length > 1 && (
                                <div className="absolute -bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={irAnterior}
                                        className="rounded-full bg-white p-2 text-[#2D0B47] shadow-lg transition hover:scale-105"
                                        aria-label="Banner anterior"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <div className="flex items-center gap-1.5">
                                        {banners.map((b, i) => (
                                            <button
                                                key={b.id}
                                                type="button"
                                                onClick={() => setIndice(i)}
                                                aria-label={`Ver banner ${i + 1}`}
                                                className={`h-2 rounded-full transition-all ${i === indice ? "w-7 bg-white" : "w-2 bg-white/45"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={irSiguiente}
                                        className="rounded-full bg-white p-2 text-[#2D0B47] shadow-lg transition hover:scale-105"
                                        aria-label="Banner siguiente"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Texto y botones blancos */}
                        <div className="order-2 space-y-5 lg:order-1 lg:col-span-6">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#6C1297] shadow">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    Promoción Destacada
                                </span>

                                {etiquetaDias && (
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-extrabold text-white">
                                        <Clock className="h-3.5 w-3.5 text-yellow-300" />
                                        {etiquetaDias}
                                    </span>
                                )}
                            </div>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={bannerActual.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-3"
                                >
                                    {whatsappBannerUrl ? (
                                        <a
                                            href={whatsappBannerUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="block transition hover:opacity-90"
                                        >
                                            <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                                                {bannerActual.titulo}
                                            </h2>
                                        </a>
                                    ) : (
                                        <h2 className="text-balance text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                                            {bannerActual.titulo}
                                        </h2>
                                    )}

                                    {bannerActual.subtitulo && (
                                        <p className="max-w-xl text-base leading-relaxed text-purple-100/90">
                                            {bannerActual.subtitulo}
                                        </p>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            {premioVinculado && (
                                <div className="max-w-md space-y-2 pt-1">
                                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-white">
                                        <Gift className="h-4 w-4 shrink-0 text-yellow-300" />
                                        <span>Premio: {premioVinculado.titulo}</span>
                                        <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[11px] font-black text-[#2D0B47]">
                                            {premioVinculado.esDePago
                                                ? `S/ ${premioVinculado.precioTicket.toFixed(2)}`
                                                : "GRATIS"}
                                        </span>
                                    </div>

                                    {premioVinculado.mostrarContador && (
                                        <ContadorRegresivo
                                            fechaObjetivo={premioVinculado.fechaSorteo}
                                            colorPrimario={config.colorPrimario}
                                            etiqueta="Cuenta regresiva oficial"
                                        />
                                    )}
                                </div>
                            )}

                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                {whatsappBannerUrl ? (
                                    <a
                                        href={whatsappBannerUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-[#2D0B47] shadow-xl transition hover:scale-105 hover:bg-[#FBF6FF]"
                                    >
                                        <MessageCircle className="h-4 w-4 text-emerald-600" />
                                        {bannerActual.textoBoton || "Más información"}
                                        <ArrowRight className="h-4 w-4" />
                                    </a>
                                ) : bannerActual.premioSlug ? (
                                    <Link
                                        href={`/premios/${bannerActual.premioSlug}`}
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-[#2D0B47] shadow-xl transition hover:scale-105 hover:bg-[#FBF6FF]"
                                    >
                                        {bannerActual.textoBoton}
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <a
                                        href="#premios"
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-black text-[#2D0B47] shadow-xl transition hover:scale-105 hover:bg-[#FBF6FF]"
                                    >
                                        {bannerActual.textoBoton}
                                        <ArrowRight className="h-4 w-4" />
                                    </a>
                                )}

                                <Link
                                    href="/consultar"
                                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#2D0B47]"
                                >
                                    <Search className="h-4 w-4" />
                                    Mis tickets (DNI)
                                </Link>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bloque inferior estilo tarjeta limpia */}
                <div className="mx-auto max-w-5xl space-y-6 text-center">
                    <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-black uppercase tracking-wider text-[#6C1297] shadow">
                        <ShieldCheck className="h-4 w-4" />
                        {config.nombreComercial}
                    </div>

                    <h2 className="text-balance text-2xl font-black tracking-tight text-white sm:text-4xl">
                        {config.slogan || "Participa fácil, transparente y al instante"}
                    </h2>

                    {!bannerActual && proximoPremio && (
                        <div className="mx-auto max-w-md space-y-3 pt-1">
                            {etiquetaDias && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-extrabold text-white">
                                    <Clock className="h-3.5 w-3.5 text-yellow-300" />
                                    {etiquetaDias}
                                </span>
                            )}
                            {proximoPremio.mostrarContador && (
                                <ContadorRegresivo
                                    fechaObjetivo={proximoPremio.fechaSorteo}
                                    colorPrimario={config.colorPrimario}
                                    etiqueta={`Próximo sorteo: ${proximoPremio.titulo}`}
                                />
                            )}
                        </div>
                    )}

                    {/* 3 pilares */}
                    <div className="grid gap-4 pt-2 text-left sm:grid-cols-3">
                        <div className="rounded-3xl border border-white/25 bg-white/10 p-5 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#6C1297] shadow">
                                <Ticket className="h-5 w-5" />
                            </div>
                            <p className="text-sm font-extrabold text-white">
                                1. Elige tu premio
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-purple-100/85">
                                Selecciona tu prenda en el tendedero o desde el catálogo y
                                registra tus datos con tu DNI.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-white/25 bg-white/10 p-5 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow">
                                <ShieldCheck className="h-5 w-5" />
                            </div>
                            <p className="text-sm font-extrabold text-white">
                                2. Validación rápida
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-purple-100/85">
                                Verificamos tu comprobante y emitimos tu ticket único con código
                                de barras oficial.
                            </p>
                        </div>

                        <div className="rounded-3xl border border-white/25 bg-white/10 p-5 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-sky-600 shadow">
                                <Search className="h-5 w-5" />
                            </div>
                            <p className="text-sm font-extrabold text-white">
                                3. Consulta en segundos
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-purple-100/85">
                                Revisa tus tickets y tu avance de referidos en cualquier momento
                                solo con tu DNI.
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <a
                            href="#premios"
                            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-xl transition hover:scale-105 hover:bg-[#FBF6FF] sm:text-sm"
                        >
                            Ver todos los premios
                            <ArrowRight className="h-4 w-4" />
                        </a>

                        <Link
                            href="/consultar"
                            className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-6 py-3.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#2D0B47] sm:text-sm"
                        >
                            <Search className="h-4 w-4" />
                            Consultar mis tickets (DNI)
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}