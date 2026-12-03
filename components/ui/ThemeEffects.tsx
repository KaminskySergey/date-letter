"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { gradients } from "@/const/gradients";

const FADE_MS = 800;

type Range = [number, number];

interface IParticleLayer {
    className: string;
    count: number;
    size: Range;
    duration: Range;
    drift?: Range;
}

interface IThemeEffect {
    layers: IParticleLayer[];
    waves?: boolean;
}

const effects: Record<string, IThemeEffect> = {
    "neon-coral": {
        layers: [
            { className: "fx-petal fx-fall", count: 12, size: [8, 14], duration: [10, 17], drift: [15, 40] },
            { className: "fx-flower fx-fall", count: 5, size: [12, 18], duration: [13, 20], drift: [10, 30] },
        ],
    },
    "peachy-pink": {
        layers: [
            { className: "fx-heart fx-rise", count: 9, size: [10, 18], duration: [11, 17], drift: [10, 25] },
            { className: "fx-glow", count: 12, size: [3, 6], duration: [4, 8], drift: [6, 14] },
        ],
    },
    "ocean-blue": {
        layers: [{ className: "fx-bubble fx-rise", count: 14, size: [6, 18], duration: [7, 14], drift: [6, 16] }],
    },
    "mint-turquoise": {
        layers: [{ className: "fx-orb", count: 6, size: [50, 120], duration: [18, 30], drift: [20, 50] }],
    },
    "juicy-tangerine": {
        layers: [{ className: "fx-firefly", count: 14, size: [3, 5], duration: [6, 12], drift: [20, 50] }],
    },
    "purple-crimson": {
        layers: [
            { className: "fx-star", count: 16, size: [6, 12], duration: [2.5, 5] },
            { className: "fx-magic fx-rise", count: 10, size: [2, 4], duration: [9, 15], drift: [8, 20] },
        ],
    },
    "deep-graphite": {
        layers: [
            { className: "fx-aurora", count: 3, size: [0, 0], duration: [14, 22] },
            { className: "fx-tiny-star", count: 22, size: [1, 2.5], duration: [3, 7] },
        ],
    },
    "neon-green": {
        layers: [{ className: "fx-spore", count: 12, size: [3, 6], duration: [8, 14], drift: [10, 30] }],
        waves: true,
    },
};

// Seeded PRNG so particle positions are identical on server and client.
function mulberry32(seed: number) {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function buildParticles(themeIndex: number, effect: IThemeEffect) {
    const rand = mulberry32(themeIndex + 1);
    const between = ([min, max]: Range) => min + rand() * (max - min);

    return effect.layers.flatMap((layer, layerIndex) =>
        Array.from({ length: layer.count }, (_, i) => {
            const duration = between(layer.duration);
            const drift = layer.drift ? between(layer.drift) * (rand() > 0.5 ? 1 : -1) : 0;
            return {
                key: `${layerIndex}-${i}`,
                className: layer.className,
                style: {
                    "--x": `${rand() * 100}%`,
                    "--y": `${rand() * 100}%`,
                    "--s": `${between(layer.size)}px`,
                    "--d": `${duration}s`,
                    // Negative delay so particles are already spread out on mount.
                    "--delay": `${-rand() * duration}s`,
                    "--drift": `${drift}px`,
                    "--drift2": `${between(layer.drift ?? [0, 0]) * (rand() > 0.5 ? 1 : -1)}px`,
                    "--o": `${0.5 + rand() * 0.5}`,
                } as CSSProperties,
            };
        }),
    );
}

const particlesById = Object.fromEntries(
    gradients.map((g, index) => [g.id, effects[g.id] ? buildParticles(index, effects[g.id]) : []]),
);

function Waves() {
    const path = "M0 50 Q150 20 300 50 T600 50 T900 50 T1200 50 V100 H0Z";
    return (
        <>
            <svg className="fx-wave fx-wave-back" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden>
                <path d={path} />
            </svg>
            <svg className="fx-wave fx-wave-front" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden>
                <path d={path} />
            </svg>
        </>
    );
}

interface ILayer {
    id: string;
    leaving: boolean;
}

interface IThemeEffects {
    gradient: string;
}

export default function ThemeEffects({ gradient }: IThemeEffects) {
    const id = gradients.find((g) => g.value === gradient)?.id;
    const [current, setCurrent] = useState(id);
    const [layers, setLayers] = useState<ILayer[]>(() => (id ? [{ id, leaving: false }] : []));

    if (id !== current) {
        setCurrent(id);
        setLayers((prev) => [
            ...prev.filter((l) => l.id !== id).map((l) => ({ ...l, leaving: true })),
            ...(id ? [{ id, leaving: false }] : []),
        ]);
    }

    useEffect(() => {
        if (!layers.some((l) => l.leaving)) return;
        const timeout = setTimeout(() => setLayers((prev) => prev.filter((l) => !l.leaving)), FADE_MS);
        return () => clearTimeout(timeout);
    }, [layers]);

    return (
        <div className="fx-root absolute inset-0 overflow-hidden rounded-[37px] pointer-events-none" aria-hidden>
            {layers.map((layer) => (
                <div key={layer.id} className={layer.leaving ? "fx-layer fx-leaving" : "fx-layer"}>
                    {particlesById[layer.id].map((p) => (
                        <span key={p.key} className={`fx-p ${p.className}`} style={p.style} />
                    ))}
                    {effects[layer.id]?.waves && <Waves />}
                </div>
            ))}
        </div>
    );
}
