// src/components/public/PremioCard.tsx
"use client";

import Link from "next/link";
import {
    ArrowRight,
    Calendar,
    Clock,
    ExternalLink,
    FileText,
    Gift,
    IdCard,
    Sparkles,
    Tag,
    Ticket,
    Tv,
    Users,
} from "lucide-react";
import type { PremioPublicoDTO } from "@/lib/config-publica";
import AnimacionImagen from "@/components/public/AnimacionImagen";
import ContadorRegresivo from "@/components/public/ContadorRegresivo";

interface PremioCardProps {
    premio: PremioPublicoDTO;
    colorPrimario: string;
    onVerTerminos: (premio: PremioPublicoDTO) => void;
}

function formatearFechaHora(iso: string): string {
    return new Intl.DateTimeFormat("es-PE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).format(new Date(iso));
}

function formatearSoloFecha(iso: string): string {
    return new Intl.DateTimeFormat("es-PE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    }).format(new Date(iso));
}

export default function PremioCard({
    premio,
    colorPrimario,
    onVerTerminos,
}: PremioCardProps) {
    const esProximamente = premio.estado === "PROXIMAMENTE";

    const totalMetaVisual = premio.incluyePropioEnMeta
        ? premio.metaReferidos + 1
        : premio.metaReferidos;

    const porcentajeAvance =
        !esProximamente && premio.maxTicketsTotal && premio.maxTicketsTotal > 0
            ? Math.min(
                100,
                Math.round((premio.ticketsEmitidos / premio.maxTicketsTotal) * 100)
            )
            : null;

    const tramosDescuento =
        !esProximamente && premio.esDePago && premio.usaDescuentoCantidad
            ? premio.escalaDescuentoCantidad || []
            : [];

    const hrefAccion =
        !esProximamente && !premio.esDePago
            ? `/premios/${premio.slug}?ir=dni#dni-input`
            : `/premios/${premio.slug}`;

    return (
        <article className="group flex flex-col overflow-hidden rounded-[28px] border border-white/25 bg-[#2D0B47]/55 shadow-[0_18px_40px_rgba(20,5,35,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-white/45 hover:bg-[#2D0B47]/70">
            {/* Zona visual con fondo limpio/transparente para lucir el PNG */}
            <div className="relative flex h-60 items-center justify-center overflow-hidden p-6">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#B84FFF]/30 blur-3xl transition group-hover:scale-110"
                />

                {/* Badges superiores */}
                <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2">
                    {esProximamente ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-black uppercase tracking-wider text-[#6C1297] shadow">
                            <Clock className="h-3.5 w-3.5" />
                            Próximamente
                        </span>
                    ) : premio.esDePago ? (
                        <span className="rounded-full bg-white px-3.5 py-1 text-xs font-black text-[#2D0B47] shadow">
                            S/ {premio.precioTicket.toFixed(2)}
                        </span>
                    ) : (
                        <span className="rounded-full bg-emerald-400 px-3.5 py-1 text-xs font-black text-slate-950 shadow">
                            GRATIS
                        </span>
                    )}

                    {premio.destacado && !esProximamente && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-yellow-300/50 bg-yellow-400/20 px-2.5 py-1 text-[11px] font-bold text-yellow-200 backdrop-blur-sm">
                            <Sparkles className="h-3 w-3" />
                            Destacado
                        </span>
                    )}
                </div>

                <div className="relative z-10 h-44 w-full">
                    <AnimacionImagen
                        src={premio.imagenPrincipalUrl}
                        alt={premio.titulo}
                        animacion={premio.animacionImagen}
                        className="h-full w-full object-contain drop-shadow-[0_18px_24px_rgba(15,5,30,0.65)] transition-transform duration-300 group-hover:scale-105"
                    />
                </div>
            </div>

            {/* Cuerpo de la tarjeta */}
            <div className="flex flex-1 flex-col justify-between space-y-4 border-t border-white/15 bg-black/15 p-5">
                <div className="space-y-3">
                    <div>
                        <h3 className="text-lg font-extrabold leading-snug text-white">
                            {premio.titulo}
                        </h3>
                        {premio.subtitulo && (
                            <p className="mt-1 text-xs text-purple-100/80">
                                {premio.subtitulo}
                            </p>
                        )}
                    </div>

                    {esProximamente ? (
                        <div className="space-y-1.5 rounded-2xl border border-white/20 bg-white/10 p-3.5 text-xs text-purple-100">
                            <p className="flex items-center gap-1.5 font-bold text-white">
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-yellow-300" />
                                Nuevo sorteo en preparación
                            </p>
                            <p className="leading-relaxed text-purple-100/85">
                                Muy pronto anunciaremos la fecha oficial, precio de tickets y
                                descuentos especiales para este premio.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Descuento por cantidad */}
                            {tramosDescuento.length > 0 && (
                                <div className="rounded-2xl border border-emerald-300/30 bg-emerald-500/15 p-3 text-xs text-emerald-100">
                                    <div className="flex items-center gap-1.5 font-bold text-emerald-200">
                                        <Tag className="h-3.5 w-3.5 shrink-0" />
                                        <span>Descuentos por cantidad:</span>
                                    </div>
                                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                                        {tramosDescuento.map((t) => (
                                            <span
                                                key={t.minTickets}
                                                className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white"
                                            >
                                                {t.minTickets}+ tk: -S/ {t.descuentoSoles}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Referidos */}
                            {premio.usaReferidos && (
                                <div className="rounded-2xl border border-emerald-300/30 bg-emerald-500/15 p-3 text-xs text-emerald-100">
                                    <div className="flex items-center gap-2 font-bold text-emerald-200">
                                        <Users className="h-3.5 w-3.5 shrink-0" />
                                        <span>
                                            Meta de referidos: {totalMetaVisual}{" "}
                                            {premio.incluyePropioEnMeta
                                                ? `(tú + ${premio.metaReferidos})`
                                                : "personas"}
                                        </span>
                                    </div>
                                    {premio.premioAutomaticoReferido && (
                                        <p className="mt-1 flex items-center gap-1.5 text-[11px] text-white/90">
                                            <Gift className="h-3 w-3 shrink-0" />
                                            Premio directo: {premio.premioAutomaticoReferido}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Contador regresivo */}
                            {premio.mostrarContador && (
                                <ContadorRegresivo
                                    fechaObjetivo={premio.fechaSorteo}
                                    colorPrimario={colorPrimario}
                                    compacto
                                />
                            )}

                            {/* Stock */}
                            {premio.mostrarStock &&
                                premio.maxTicketsTotal &&
                                porcentajeAvance !== null && (
                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between text-[11px] text-purple-100/80">
                                            <span className="inline-flex items-center gap-1">
                                                <Ticket className="h-3 w-3" />
                                                Serie {premio.serieTicket}
                                            </span>
                                            <span className="font-bold text-white">
                                                {porcentajeAvance}% ocupado
                                            </span>
                                        </div>
                                        <div className="h-2 w-full overflow-hidden rounded-full bg-white/15">
                                            <div
                                                className="h-full rounded-full bg-white transition-all"
                                                style={{ width: `${porcentajeAvance}%` }}
                                            />
                                        </div>
                                    </div>
                                )}

                            {/* Fecha y canal en vivo */}
                            <div className="space-y-1.5 rounded-2xl border border-white/15 bg-white/10 p-3 text-[11px] text-purple-100">
                                <div className="flex items-center gap-1.5 font-semibold text-white">
                                    <Calendar className="h-3.5 w-3.5 shrink-0 text-yellow-300" />
                                    <span>Sorteo: {formatearFechaHora(premio.fechaSorteo)}</span>
                                </div>

                                {premio.fechaEntrega && (
                                    <p className="text-purple-100/80">
                                        Entrega: {formatearSoloFecha(premio.fechaEntrega)}
                                    </p>
                                )}

                                {(premio.canalSorteoNombre || premio.canalSorteoUrl) && (
                                    <div className="pt-1">
                                        {premio.canalSorteoUrl ? (
                                            <a
                                                href={premio.canalSorteoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white hover:text-[#2D0B47]"
                                            >
                                                <Tv className="h-3.5 w-3.5 shrink-0" />
                                                <span>
                                                    En vivo por{" "}
                                                    {premio.canalSorteoNombre || "nuestro canal"}
                                                </span>
                                                <ExternalLink className="h-3 w-3 shrink-0" />
                                            </a>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                                                <Tv className="h-3.5 w-3.5 shrink-0" />
                                                Transmisión: {premio.canalSorteoNombre}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>

                {/* Acciones con botones blancos */}
                <div className="space-y-2 pt-2">
                    {esProximamente ? (
                        <Link
                            href={hrefAccion}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-white/90 px-4 py-3 text-sm font-black text-[#2D0B47] shadow-lg transition hover:bg-white"
                        >
                            <Clock className="h-4 w-4 text-[#6C1297]" />
                            Ver adelanto • Próximamente
                        </Link>
                    ) : !premio.esDePago ? (
                        <Link
                            href={hrefAccion}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-black text-[#2D0B47] shadow-lg transition hover:scale-[1.01] hover:bg-[#FBF6FF]"
                        >
                            <IdCard className="h-4 w-4 text-emerald-600" />
                            Participar gratis con mi DNI
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    ) : (
                        <Link
                            href={hrefAccion}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-black text-[#2D0B47] shadow-lg transition hover:scale-[1.01] hover:bg-[#FBF6FF]"
                        >
                            Participar ahora
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    )}

                    {!esProximamente && premio.terminosEspecificos && (
                        <button
                            type="button"
                            onClick={() => onVerTerminos(premio)}
                            className="flex w-full items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-medium text-purple-100/80 transition hover:text-white"
                        >
                            <FileText className="h-3.5 w-3.5" />
                            Ver términos de este premio
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}