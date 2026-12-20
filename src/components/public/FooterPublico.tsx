"use client";

import { useState } from "react";
import Link from "next/link";
import {
    FileText,
    Lock,
    MessageCircle,
    ExternalLink,
    Search,
    ShieldCheck,
    Send,
    HelpCircle,
    Trophy,
} from "lucide-react";
import type { ConfigPublicaDTO } from "@/lib/config-publica";
import ModalTerminos from "@/components/public/ModalTerminos";

interface FooterPublicoProps {
    config: ConfigPublicaDTO;
}

export default function FooterPublico({ config }: FooterPublicoProps) {
    const [mostrarTerminos, setMostrarTerminos] = useState(false);

    const whatsappLimpio = config.whatsappNumero.replace(/\D/g, "");
    const whatsappUrl = whatsappLimpio
        ? `https://wa.me/${whatsappLimpio}?text=${encodeURIComponent(
            `Hola, tengo una consulta sobre los sorteos de ${config.nombreComercial}.`
        )}`
        : null;

    return (
        <>
            <footer className="border-t border-white/15 bg-[#2D0B47] text-white">
                <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-16">
                    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
                        {/* Columna 1: Contáctanos */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-black tracking-tight text-white">
                                Contáctanos
                            </h2>

                            <div className="space-y-3 text-sm text-purple-100/90">
                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2.5 transition hover:text-white"
                                    >
                                        <Send className="h-4 w-4 shrink-0 text-[#CE83FD]" />
                                        <span>
                                            Escríbenos por{" "}
                                            <span className="font-bold underline">WhatsApp</span>
                                        </span>
                                    </a>
                                )}

                                <Link
                                    href="/consultar"
                                    className="flex items-center gap-2.5 transition hover:text-white"
                                >
                                    <Search className="h-4 w-4 shrink-0 text-[#CE83FD]" />
                                    <span>
                                        ¿Ya participaste?{" "}
                                        <span className="font-bold underline">
                                            Consulta tus tickets
                                        </span>
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => setMostrarTerminos(true)}
                                    className="flex items-center gap-2.5 text-left transition hover:text-white"
                                >
                                    <HelpCircle className="h-4 w-4 shrink-0 text-[#CE83FD]" />
                                    <span>
                                        ¿Dudas? Revisa las{" "}
                                        <span className="font-bold underline">
                                            bases y condiciones
                                        </span>
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Columna 2: Información legal */}
                        <div className="space-y-4">
                            <h2 className="text-xl font-black tracking-tight text-white">
                                Información legal
                            </h2>

                            <ul className="ml-4 list-disc space-y-2 text-sm text-purple-100/90 marker:text-[#CE83FD]">
                                <li>
                                    <button
                                        type="button"
                                        onClick={() => setMostrarTerminos(true)}
                                        className="text-left transition hover:text-white hover:underline"
                                    >
                                        Términos y condiciones generales
                                    </button>
                                </li>
                                <li>
                                    <Link
                                        href="/#premios"
                                        className="transition hover:text-white hover:underline"
                                    >
                                        Catálogo de premios vigentes
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/consultar"
                                        className="transition hover:text-white hover:underline"
                                    >
                                        Verificación de tickets por DNI
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/admin/login"
                                        className="inline-flex items-center gap-1.5 text-purple-200/75 transition hover:text-white hover:underline"
                                    >
                                        <Lock className="h-3.5 w-3.5" />
                                        Acceso administrativo
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Columna 3: Tarjeta de respaldo y transparencia */}
                        <div className="space-y-3">
                            <button
                                type="button"
                                onClick={() => setMostrarTerminos(true)}
                                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-black uppercase tracking-wider text-[#2D0B47] shadow-lg transition hover:scale-[1.02] hover:bg-[#FBF6FF]"
                            >
                                <FileText className="h-4 w-4 text-[#6C1297]" />
                                Ver bases del sorteo
                            </button>

                            <div className="rounded-2xl border border-[#B84FFF]/45 bg-[#3B105C]/70 p-3.5 text-xs">
                                <div className="flex items-start gap-2.5">
                                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#CE83FD]" />
                                    <div className="space-y-1">
                                        <p className="font-bold text-white">
                                            Sorteos transparentes
                                        </p>
                                        <p className="text-[11px] leading-relaxed text-purple-100/80">
                                            Tickets únicos con código de barras verificable en línea
                                            con tu DNI.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Columna 4: Logo, redes sociales y RUC */}
                        <div className="flex flex-col items-center text-center lg:items-end lg:text-right">
                            {config.logoPrincipalUrl ? (
                                <img
                                    src={config.logoPrincipalUrl}
                                    alt={config.nombreComercial}
                                    className="h-14 w-auto max-w-[180px] object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]"
                                />
                            ) : (
                                <div className="flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#6C1297]">
                                        <Trophy className="h-5 w-5" />
                                    </div>
                                    <span className="text-lg font-black text-white">
                                        {config.nombreComercial}
                                    </span>
                                </div>
                            )}

                            {/* Redes sociales */}
                            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 lg:justify-end">
                                {whatsappUrl && (
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="WhatsApp"
                                        className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#2D0B47]"
                                    >
                                        <MessageCircle className="h-3.5 w-3.5" />
                                        WhatsApp
                                    </a>
                                )}

                                {config.redesSociales.map((red) => (
                                    <a
                                        key={`${red.nombre}-${red.url}`}
                                        href={red.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#2D0B47]"
                                    >
                                        {red.nombre}
                                        <ExternalLink className="h-3 w-3" />
                                    </a>
                                ))}
                            </div>

                            {/* Derechos y datos fiscales */}
                            <div className="mt-4 space-y-1 text-[11px] text-purple-200/80">
                                <p>
                                    © {new Date().getFullYear()} {config.nombreComercial}.{" "}
                                    {config.textoPiePagina || "Todos los derechos reservados."}
                                </p>
                                {(config.ruc || config.razonSocial) && (
                                    <p className="font-semibold text-white/90">
                                        {config.ruc ? `RUC: ${config.ruc}` : ""}
                                        {config.ruc && config.razonSocial ? " - " : ""}
                                        {config.razonSocial || ""}
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            <ModalTerminos
                abierto={mostrarTerminos}
                titulo="Términos y Condiciones Generales"
                contenido={config.terminosGenerales}
                onCerrar={() => setMostrarTerminos(false)}
            />
        </>
    );
}