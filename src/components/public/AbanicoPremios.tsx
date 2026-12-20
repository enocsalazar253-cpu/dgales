"use client";

import { useEffect, useRef, useState, type TouchEvent } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { EstadoPremio, TipoAnimacion } from "@prisma/client";
import {
    ChevronLeft,
    ChevronRight,
    Clock,
    Sparkles,
    Ticket,
    Users,
    TrendingDown,
    ArrowUpRight,
    Calendar,
    Tv,
    ExternalLink,
    Tag,
    IdCard,
} from "lucide-react";
import AnimacionImagen from "@/components/public/AnimacionImagen";
import type { TramoDescuentoCantidad } from "@/lib/precios-referidos";

export interface PremioAbanicoItem {
    id: string;
    slug: string;
    titulo: string;
    subtitulo?: string | null;
    imagenPrincipalUrl: string;
    animacionImagen?: TipoAnimacion;
    estado?: EstadoPremio;
    esDePago: boolean;
    precioTicket: number;
    fechaSorteo: string;
    canalSorteoNombre?: string | null;
    canalSorteoUrl?: string | null;
    serieTicket?: string;
    destacado?: boolean;
    usaDescuentoCantidad?: boolean;
    escalaDescuentoCantidad?: TramoDescuentoCantidad[];
    usaReferidos?: boolean;
    usaEscalaPrecios?: boolean;
    precioMinimoTicket?: number;
}

interface AbanicoPremiosProps {
    premios: PremioAbanicoItem[];
    colorPrimario: string;
}

const LUCES_NAVIDAD = [
    { x: 55, y: 27, color: "#fde047", delay: "0s" },
    { x: 135, y: 39, color: "#f472b6", delay: "0.4s" },
    { x: 215, y: 49, color: "#67e8f9", delay: "0.8s" },
    { x: 295, y: 58, color: "#fde047", delay: "1.2s" },
    { x: 375, y: 65, color: "#6ee7b7", delay: "0.3s" },
    { x: 455, y: 70, color: "#f9a8d4", delay: "0.9s" },
    { x: 530, y: 73, color: "#fffbeb", delay: "1.5s" },
    { x: 600, y: 74, color: "#fde047", delay: "0.2s" },
    { x: 670, y: 73, color: "#67e8f9", delay: "0.7s" },
    { x: 745, y: 70, color: "#f472b6", delay: "1.1s" },
    { x: 825, y: 65, color: "#6ee7b7", delay: "0.5s" },
    { x: 905, y: 58, color: "#fde047", delay: "1.4s" },
    { x: 985, y: 49, color: "#fffbeb", delay: "0.6s" },
    { x: 1065, y: 39, color: "#f472b6", delay: "1s" },
    { x: 1145, y: 27, color: "#67e8f9", delay: "1.7s" },
];

function GanchoMadera({ destacado }: { destacado: boolean }) {
    return (
        <svg
            width="32"
            height="44"
            viewBox="0 0 32 44"
            fill="none"
            aria-hidden="true"
            className={`drop-shadow-[0_6px_8px_rgba(0,0,0,0.45)] transition-transform duration-300 ${destacado ? "scale-110" : "scale-95 opacity-90"
                }`}
        >
            {/* Mitad izquierda y derecha del gancho de madera */}
            <rect
                x="10"
                y="2"
                width="12"
                height="40"
                rx="4"
                fill="url(#woodGrad)"
                stroke="#78350F"
                strokeWidth="1.2"
            />
            {/* Línea central de apertura */}
            <line
                x1="16"
                y1="3"
                x2="16"
                y2="41"
                stroke="#92400E"
                strokeWidth="1.3"
                strokeOpacity="0.65"
            />
            {/* Resorte metálico */}
            <rect
                x="8.5"
                y="17"
                width="15"
                height="5"
                rx="2"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="1"
            />
            {/* Detalle navideño (hoja y baya sutil) en el gancho central */}
            {destacado && (
                <g>
                    <circle cx="13" cy="12" r="2.3" fill="#EF4444" />
                    <circle cx="18.5" cy="12" r="2.3" fill="#DC2626" />
                    <circle cx="16" cy="9.2" r="2.2" fill="#F87171" />
                </g>
            )}
            <defs>
                <linearGradient
                    id="woodGrad"
                    x1="10"
                    y1="2"
                    x2="22"
                    y2="42"
                    gradientUnits="userSpaceOnUse"
                >
                    <stop stopColor="#FDE68A" />
                    <stop offset="0.5" stopColor="#D97706" />
                    <stop offset="1" stopColor="#92400E" />
                </linearGradient>
            </defs>
        </svg>
    );
}

function formatearFechaHoraCarta(iso: string): string {
    return new Intl.DateTimeFormat("es-PE", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(new Date(iso));
}

function calcularTextoDiasFaltantes(
    fechaIso: string,
    ahoraMs: number | null
): { etiqueta: string; urgente: boolean } {
    if (ahoraMs === null) {
        return { etiqueta: "Sorteo activo", urgente: false };
    }

    const objetivoMs = new Date(fechaIso).getTime();
    const diffMs = objetivoMs - ahoraMs;

    if (diffMs <= 0) {
        return { etiqueta: "¡Sorteo hoy!", urgente: true };
    }

    const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diffMs / (1000 * 60 * 60)) % 24);

    if (dias === 0) {
        return {
            etiqueta: horas <= 1 ? "¡Menos de 1h!" : `¡Faltan ${horas}h!`,
            urgente: true,
        };
    }

    if (dias === 1) {
        return { etiqueta: "Falta 1 día", urgente: true };
    }

    return { etiqueta: `Faltan ${dias} días`, urgente: dias <= 3 };
}

function obtenerOffsetCircular(
    indice: number,
    activo: number,
    total: number
): number {
    if (total <= 1) return 0;
    if (total === 2) {
        return indice === activo ? 0 : 1;
    }

    let diff = indice - activo;
    const mitad = Math.floor(total / 2);

    if (diff > mitad) diff -= total;
    if (diff < -mitad) diff += total;

    return diff;
}

export default function AbanicoPremios({
    premios,
    colorPrimario,
}: AbanicoPremiosProps) {
    const router = useRouter();

    const [indiceActivo, setIndiceActivo] = useState(0);
    const [premioAbriendoId, setPremioAbriendoId] = useState<string | null>(null);
    const [ahoraMs, setAhoraMs] = useState<number | null>(null);
    const [esMovil, setEsMovil] = useState(false);

    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);

    useEffect(() => {
        setAhoraMs(Date.now());
        const intervalo = setInterval(() => setAhoraMs(Date.now()), 60000);
        return () => clearInterval(intervalo);
    }, []);

    useEffect(() => {
        const actualizarViewport = () => {
            setEsMovil(window.innerWidth < 640);
        };
        actualizarViewport();
        window.addEventListener("resize", actualizarViewport);
        return () => window.removeEventListener("resize", actualizarViewport);
    }, []);

    const total = premios.length;
    const indiceSeguro = total > 0 ? indiceActivo % total : 0;
    const premioCentral = premios[indiceSeguro] || null;

    useEffect(() => {
        if (premioCentral) {
            router.prefetch(`/premios/${premioCentral.slug}`);
        }
    }, [premioCentral, router]);

    if (total === 0 || !premioCentral) {
        return null;
    }

    const obtenerUrlDestino = (premio: PremioAbanicoItem) => {
        if (premio.estado !== "PROXIMAMENTE" && !premio.esDePago) {
            return `/premios/${premio.slug}?ir=dni#dni-input`;
        }
        return `/premios/${premio.slug}`;
    };

    const irAnterior = () => {
        if (premioAbriendoId || total <= 1) return;
        setIndiceActivo((prev) => (prev - 1 + total) % total);
    };

    const irSiguiente = () => {
        if (premioAbriendoId || total <= 1) return;
        setIndiceActivo((prev) => (prev + 1) % total);
    };

    const abrirPremioConAnimacion = (premio: PremioAbanicoItem) => {
        if (premioAbriendoId) return;
        setPremioAbriendoId(premio.id);
        const destino = obtenerUrlDestino(premio);
        setTimeout(() => {
            router.push(destino);
        }, 420);
    };

    const handleClickPremio = (premio: PremioAbanicoItem, idx: number) => {
        if (premioAbriendoId) return;
        if (idx !== indiceSeguro) {
            setIndiceActivo(idx);
            return;
        }
        abrirPremioConAnimacion(premio);
    };

    const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
        touchEndX.current = null;
    };

    const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
        touchEndX.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;
        const distancia = touchStartX.current - touchEndX.current;
        if (Math.abs(distancia) > 42) {
            if (distancia > 0) {
                irSiguiente();
            } else {
                irAnterior();
            }
        }
        touchStartX.current = null;
        touchEndX.current = null;
    };

    const esCentralProx = premioCentral.estado === "PROXIMAMENTE";
    const infoTiempoCentral = calcularTextoDiasFaltantes(
        premioCentral.fechaSorteo,
        ahoraMs
    );

    const maxDescCantCentral =
        !esCentralProx &&
            premioCentral.esDePago &&
            premioCentral.usaDescuentoCantidad &&
            premioCentral.escalaDescuentoCantidad &&
            premioCentral.escalaDescuentoCantidad.length > 0
            ? Math.max(
                ...premioCentral.escalaDescuentoCantidad.map((t) => t.descuentoSoles)
            )
            : 0;

    return (
        <section className="relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-28">
            {/* Brillo ambiental suave detrás del premio central */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[46%] h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B84FFF]/35 blur-[120px] sm:h-[460px] sm:w-[460px]"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Encabezado sutil */}
                <div className="mb-2 flex flex-col items-center text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-4 py-1 text-[11px] font-extrabold uppercase tracking-widest text-white backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
                        Elige tu premio del tendedero y participa
                    </span>
                </div>

                {/* ESCENARIO DEL TENDEDERO NAVIDEÑO */}
                <div
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                    className="relative mx-auto w-full max-w-6xl select-none pt-2"
                >
                    {/* Cuerda curva + guirnalda de luces navideñas */}
                    <div className="pointer-events-none relative z-20 -mb-6 w-full sm:-mb-8">
                        <svg
                            viewBox="0 0 1200 108"
                            preserveAspectRatio="none"
                            className="h-20 w-full overflow-visible sm:h-24"
                        >
                            {/* Sombra de la cuerda */}
                            <path
                                d="M -20,16 Q 600,126 1220,16"
                                fill="none"
                                stroke="rgba(15, 5, 30, 0.45)"
                                strokeWidth="5"
                                transform="translate(0, 4)"
                            />
                            {/* Cuerda principal */}
                            <path
                                d="M -20,16 Q 600,126 1220,16"
                                fill="none"
                                stroke="#F5E6FF"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                            />
                            {/* Cable fino de luces entrelazado */}
                            <path
                                d="M -20,18 Q 600,130 1220,18"
                                fill="none"
                                stroke="#1E1B4B"
                                strokeWidth="1.5"
                                strokeDasharray="10 8"
                                strokeOpacity="0.55"
                            />

                            {/* Focos navideños colgando de la cuerda */}
                            {LUCES_NAVIDAD.map((luz, i) => (
                                <g key={i} transform={`translate(${luz.x}, ${luz.y})`}>
                                    {/* Casquillo */}
                                    <rect
                                        x="-2.5"
                                        y="0"
                                        width="5"
                                        height="5"
                                        rx="1"
                                        fill="#312E81"
                                    />
                                    {/* Halo de luz */}
                                    <circle
                                        cx="0"
                                        cy="11"
                                        r="13"
                                        fill={luz.color}
                                        opacity="0.28"
                                        className="animate-twinkle"
                                        style={{
                                            transformOrigin: "0px 11px",
                                            animationDelay: luz.delay,
                                        }}
                                    />
                                    {/* Foquito */}
                                    <ellipse
                                        cx="0"
                                        cy="10"
                                        rx="4.2"
                                        ry="6"
                                        fill={luz.color}
                                        className="animate-twinkle"
                                        style={{
                                            transformOrigin: "0px 10px",
                                            animationDelay: luz.delay,
                                        }}
                                    />
                                </g>
                            ))}
                        </svg>
                    </div>

                    {/* Área de prendas tendidas (fondo transparente) */}
                    <div className="relative mx-auto flex h-[310px] w-full items-start justify-center sm:h-[395px]">
                        {/* Flecha Izquierda (botón blanco) */}
                        {total > 1 && (
                            <button
                                type="button"
                                onClick={irAnterior}
                                disabled={Boolean(premioAbriendoId)}
                                aria-label="Premio anterior"
                                className="absolute left-0 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2D0B47] shadow-[0_10px_25px_rgba(0,0,0,0.35)] transition hover:scale-110 hover:bg-[#FBF6FF] disabled:opacity-40 sm:left-2 sm:h-12 sm:w-12"
                            >
                                <ChevronLeft className="h-6 w-6" />
                            </button>
                        )}

                        {/* Premios colgados a lo largo de la cuerda */}
                        <div className="relative flex h-full w-full items-start justify-center">
                            {premios.map((premio, idx) => {
                                const offset = obtenerOffsetCircular(idx, indiceSeguro, total);
                                const absOffset = Math.abs(offset);
                                const visible = absOffset <= 2;
                                const esCentral = offset === 0;
                                const estaAbriendoEsta = premioAbriendoId === premio.id;
                                const otraAbriendo =
                                    Boolean(premioAbriendoId) && !estaAbriendoEsta;
                                const esProx = premio.estado === "PROXIMAMENTE";

                                // Posición siguiendo la curva del tendedero
                                const pasoX = esMovil ? 155 : 285;
                                const xBase = offset * pasoX;
                                const yBase =
                                    absOffset === 0 ? 4 : absOffset === 1 ? -14 : -34;
                                const escalaBase =
                                    absOffset === 0 ? 1 : absOffset === 1 ? 0.72 : 0.52;
                                const rotacionInicial = offset * -5;
                                const zIndex = estaAbriendoEsta ? 50 : 30 - absOffset * 10;

                                const precioEtiqueta = esProx
                                    ? "PRÓXIMAMENTE"
                                    : premio.esDePago &&
                                        premio.usaEscalaPrecios &&
                                        premio.precioMinimoTicket &&
                                        premio.precioMinimoTicket > 0 &&
                                        premio.precioMinimoTicket < premio.precioTicket
                                        ? `Desde S/ ${premio.precioMinimoTicket.toFixed(0)}`
                                        : premio.esDePago
                                            ? `S/ ${premio.precioTicket.toFixed(2)}`
                                            : "GRATIS";

                                return (
                                    <motion.div
                                        key={premio.id}
                                        initial={false}
                                        animate={
                                            estaAbriendoEsta
                                                ? {
                                                    x: 0,
                                                    y: 12,
                                                    scale: esMovil ? 1.1 : 1.16,
                                                    rotate: 0,
                                                    opacity: 1,
                                                }
                                                : otraAbriendo
                                                    ? {
                                                        x: xBase * 1.4,
                                                        y: yBase - 15,
                                                        scale: 0.5,
                                                        opacity: 0,
                                                    }
                                                    : visible
                                                        ? {
                                                            x: xBase,
                                                            y: yBase,
                                                            scale: escalaBase,
                                                            rotate: rotacionInicial,
                                                            opacity:
                                                                absOffset === 0
                                                                    ? 1
                                                                    : absOffset === 1
                                                                        ? 0.82
                                                                        : 0.45,
                                                        }
                                                        : {
                                                            x: Math.sign(offset || 1) * (pasoX * 2.5),
                                                            y: -50,
                                                            scale: 0.4,
                                                            opacity: 0,
                                                        }
                                        }
                                        whileHover={
                                            visible && !premioAbriendoId
                                                ? {
                                                    scale: esCentral ? 1.05 : escalaBase + 0.06,
                                                    rotate: esCentral ? 0 : rotacionInicial * 0.4,
                                                }
                                                : undefined
                                        }
                                        transition={{
                                            type: "spring",
                                            stiffness: 180,
                                            damping: 18,
                                            mass: 0.9,
                                        }}
                                        onClick={() => visible && handleClickPremio(premio, idx)}
                                        style={{
                                            zIndex,
                                            pointerEvents: visible ? "auto" : "none",
                                            transformOrigin: "top center",
                                        }}
                                        className="absolute top-0 flex w-[230px] cursor-pointer flex-col items-center sm:w-[320px]"
                                    >
                                        {/* Bloque con balanceo suave tipo prenda colgada */}
                                        <div
                                            className={`flex w-full flex-col items-center ${esCentral && !estaAbriendoEsta
                                                    ? "animate-clothesline-sway"
                                                    : ""
                                                }`}
                                        >
                                            {/* Gancho de madera sujetando el premio a la cuerda */}
                                            <div className="relative z-20 -mb-3">
                                                <GanchoMadera destacado={esCentral} />
                                            </div>

                                            {/* Imagen PNG 100% limpia y transparente (sin tarjeta ni fondo) */}
                                            <div className="relative flex h-[225px] w-full items-start justify-center sm:h-[305px]">
                                                {esCentral && (
                                                    <div
                                                        aria-hidden="true"
                                                        className="pointer-events-none absolute inset-6 rounded-full opacity-35 blur-3xl"
                                                        style={{
                                                            backgroundColor: esProx
                                                                ? "#d8b4fe"
                                                                : colorPrimario,
                                                        }}
                                                    />
                                                )}

                                                <AnimacionImagen
                                                    src={premio.imagenPrincipalUrl}
                                                    alt={premio.titulo}
                                                    animacion={
                                                        esCentral
                                                            ? premio.animacionImagen || "NINGUNA"
                                                            : "NINGUNA"
                                                    }
                                                    className={`relative z-10 h-full w-full object-contain object-top transition-all duration-300 ${esCentral
                                                            ? "drop-shadow-[0_24px_28px_rgba(20,5,35,0.72)]"
                                                            : "drop-shadow-[0_14px_18px_rgba(20,5,35,0.55)]"
                                                        }`}
                                                />

                                                {/* Etiqueta colgante de precio minimalista */}
                                                <div className="absolute bottom-1 left-1/2 z-20 -translate-x-1/2">
                                                    <span
                                                        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1 text-xs font-black shadow-lg ${esProx
                                                                ? "bg-purple-950/90 text-purple-100 ring-1 ring-purple-300/50"
                                                                : !premio.esDePago
                                                                    ? "bg-emerald-400 text-slate-950"
                                                                    : "bg-white text-[#2D0B47]"
                                                            }`}
                                                    >
                                                        {!esProx &&
                                                            premio.usaEscalaPrecios &&
                                                            premio.esDePago && (
                                                                <TrendingDown className="h-3.5 w-3.5 text-purple-700" />
                                                            )}
                                                        {precioEtiqueta}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <AnimatePresence>
                                            {estaAbriendoEsta && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="pointer-events-none absolute top-1/2 z-30 -translate-y-1/2 rounded-full bg-white px-5 py-2 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-2xl"
                                                >
                                                    Abriendo premio...
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Flecha Derecha (botón blanco) */}
                        {total > 1 && (
                            <button
                                type="button"
                                onClick={irSiguiente}
                                disabled={Boolean(premioAbriendoId)}
                                aria-label="Siguiente premio"
                                className="absolute right-0 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#2D0B47] shadow-[0_10px_25px_rgba(0,0,0,0.35)] transition hover:scale-110 hover:bg-[#FBF6FF] disabled:opacity-40 sm:right-2 sm:h-12 sm:w-12"
                            >
                                <ChevronRight className="h-6 w-6" />
                            </button>
                        )}
                    </div>
                </div>

                {/* Panel inferior limpio del premio seleccionado en el tendedero */}
                <div className="mx-auto mt-3 flex max-w-2xl flex-col items-center text-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={premioCentral.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.25 }}
                            className="flex flex-col items-center space-y-2.5"
                        >
                            <h1 className="text-balance text-2xl font-black uppercase tracking-tight text-white drop-shadow-[0_3px_12px_rgba(45,11,71,0.85)] sm:text-4xl">
                                {premioCentral.titulo}
                            </h1>

                            {premioCentral.subtitulo && (
                                <p className="max-w-lg text-sm text-purple-100/90">
                                    {premioCentral.subtitulo}
                                </p>
                            )}

                            {/* Chips informativos compactos */}
                            <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-xs">
                                {esCentralProx ? (
                                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 font-bold text-white backdrop-blur-sm">
                                        <Clock className="h-3.5 w-3.5" />
                                        Muy pronto
                                    </span>
                                ) : (
                                    <>
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3 py-1 font-bold text-white backdrop-blur-sm">
                                            <Calendar className="h-3.5 w-3.5 text-yellow-300" />
                                            {formatearFechaHoraCarta(premioCentral.fechaSorteo)}
                                        </span>

                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-extrabold ${infoTiempoCentral.urgente
                                                    ? "bg-rose-500 text-white shadow"
                                                    : "border border-white/25 bg-white/15 text-white"
                                                }`}
                                        >
                                            <Clock className="h-3.5 w-3.5" />
                                            {infoTiempoCentral.etiqueta}
                                        </span>

                                        {maxDescCantCentral > 0 && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-3 py-1 font-bold text-emerald-200 ring-1 ring-emerald-300/40">
                                                <Tag className="h-3 w-3" />
                                                Ahorra hasta S/ {maxDescCantCentral}
                                            </span>
                                        )}

                                        {premioCentral.usaReferidos && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-3 py-1 font-bold text-emerald-200 ring-1 ring-emerald-300/40">
                                                <Users className="h-3 w-3" />
                                                Con Referidos
                                            </span>
                                        )}

                                        {premioCentral.canalSorteoUrl ? (
                                            <a
                                                href={premioCentral.canalSorteoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-full border border-sky-300/40 bg-sky-500/20 px-3 py-1 font-bold text-sky-100 transition hover:bg-sky-500/35"
                                            >
                                                <Tv className="h-3.5 w-3.5" />
                                                {premioCentral.canalSorteoNombre || "Ver en vivo"}
                                                <ExternalLink className="h-3 w-3" />
                                            </a>
                                        ) : premioCentral.canalSorteoNombre ? (
                                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-semibold text-sky-200">
                                                <Tv className="h-3.5 w-3.5" />
                                                {premioCentral.canalSorteoNombre}
                                            </span>
                                        ) : null}
                                    </>
                                )}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Indicadores + Botón CTA blanco */}
                    <div className="mt-5 flex flex-col items-center gap-4">
                        {total > 1 && (
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {premios.map((p, idx) => {
                                    const activo = idx === indiceSeguro;
                                    return (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => !premioAbriendoId && setIndiceActivo(idx)}
                                            aria-label={`Ver ${p.titulo}`}
                                            className={`h-2 rounded-full transition-all ${activo
                                                    ? "w-8 bg-white shadow"
                                                    : "w-2 bg-white/40 hover:bg-white/75"
                                                }`}
                                        />
                                    );
                                })}
                            </div>
                        )}

                        {esCentralProx ? (
                            <button
                                type="button"
                                disabled={Boolean(premioAbriendoId)}
                                onClick={() => abrirPremioConAnimacion(premioCentral)}
                                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-[#FBF6FF] disabled:opacity-60 sm:text-sm"
                            >
                                <Clock className="h-4 w-4 text-purple-600" />
                                Ver adelanto • Próximamente
                                <ArrowUpRight className="h-4 w-4" />
                            </button>
                        ) : !premioCentral.esDePago ? (
                            <button
                                type="button"
                                disabled={Boolean(premioAbriendoId)}
                                onClick={() => abrirPremioConAnimacion(premioCentral)}
                                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-[#FBF6FF] disabled:opacity-60 sm:text-sm"
                            >
                                <IdCard className="h-4 w-4 text-emerald-600" />
                                Participar gratis con mi DNI
                                <ArrowUpRight className="h-4 w-4" />
                            </button>
                        ) : (
                            <button
                                type="button"
                                disabled={Boolean(premioAbriendoId)}
                                onClick={() => abrirPremioConAnimacion(premioCentral)}
                                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-[0_12px_30px_rgba(0,0,0,0.3)] transition hover:scale-105 hover:bg-[#FBF6FF] disabled:opacity-60 sm:text-sm"
                            >
                                <Ticket className="h-4 w-4 text-[#8B31D6]" />
                                ¡Participar ahora!
                                <ArrowUpRight className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}