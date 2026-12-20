// src/components/public/GrillaPremios.tsx
"use client";

import { useState } from "react";
import { Gift, Sparkles } from "lucide-react";
import type { PremioPublicoDTO } from "@/lib/config-publica";
import PremioCard from "@/components/public/PremioCard";
import ModalTerminos from "@/components/public/ModalTerminos";

interface GrillaPremiosProps {
    premios: PremioPublicoDTO[];
    colorPrimario: string;
}

type FiltroPremios = "TODOS" | "GRATIS" | "REFERIDOS" | "PROXIMAMENTE";

export default function GrillaPremios({
    premios,
    colorPrimario,
}: GrillaPremiosProps) {
    const [filtro, setFiltro] = useState<FiltroPremios>("TODOS");
    const [premioTerminos, setPremioTerminos] =
        useState<PremioPublicoDTO | null>(null);

    const hayGratis = premios.some((p) => p.estado === "ACTIVO" && !p.esDePago);
    const hayReferidos = premios.some(
        (p) => p.estado === "ACTIVO" && p.usaReferidos
    );
    const hayProximamente = premios.some((p) => p.estado === "PROXIMAMENTE");

    const premiosFiltrados = premios.filter((p) => {
        if (filtro === "GRATIS") return p.estado === "ACTIVO" && !p.esDePago;
        if (filtro === "REFERIDOS") return p.estado === "ACTIVO" && p.usaReferidos;
        if (filtro === "PROXIMAMENTE") return p.estado === "PROXIMAMENTE";
        return true;
    });

    return (
        <section
            id="premios"
            className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-purple-100 backdrop-blur-sm">
                        Catálogo Oficial
                    </span>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                        Premios y Promociones
                    </h2>
                </div>

                {(hayGratis || hayReferidos || hayProximamente) &&
                    premios.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {(
                                [
                                    { id: "TODOS", label: "Todos" },
                                    ...(hayGratis ? [{ id: "GRATIS", label: "Gratis" }] : []),
                                    ...(hayReferidos
                                        ? [{ id: "REFERIDOS", label: "Con Referidos" }]
                                        : []),
                                    ...(hayProximamente
                                        ? [{ id: "PROXIMAMENTE", label: "Próximamente" }]
                                        : []),
                                ] as { id: FiltroPremios; label: string }[]
                            ).map((btn) => {
                                const activo = filtro === btn.id;
                                return (
                                    <button
                                        key={btn.id}
                                        type="button"
                                        onClick={() => setFiltro(btn.id)}
                                        className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${activo
                                                ? "bg-white text-[#2D0B47] shadow-lg"
                                                : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
                                            }`}
                                    >
                                        {btn.label}
                                    </button>
                                );
                            })}
                        </div>
                    )}
            </div>

            {premiosFiltrados.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/30 bg-white/10 px-6 py-16 text-center backdrop-blur-md">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#6C1297] shadow-lg">
                        <Gift className="h-7 w-7" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                        Próximamente nuevos premios
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-purple-100/85">
                        Estamos preparando nuevas promociones y sorteos. Apenas se publiquen
                        desde el panel aparecerán aquí automáticamente.
                    </p>
                    <div className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white">
                        <Sparkles className="h-3.5 w-3.5 text-yellow-300" />
                        Mantente atento a nuestras redes
                    </div>
                </div>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {premiosFiltrados.map((premio) => (
                        <PremioCard
                            key={premio.id}
                            premio={premio}
                            colorPrimario={colorPrimario}
                            onVerTerminos={(p) => setPremioTerminos(p)}
                        />
                    ))}
                </div>
            )}

            <ModalTerminos
                abierto={Boolean(premioTerminos)}
                titulo={`Términos y condiciones - ${premioTerminos?.titulo || ""}`}
                contenido={premioTerminos?.terminosEspecificos || ""}
                onCerrar={() => setPremioTerminos(null)}
            />
        </section>
    );
}