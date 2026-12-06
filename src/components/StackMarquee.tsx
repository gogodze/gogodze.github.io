import React, { useEffect, useRef, type ReactNode, type PointerEvent } from "react";
import {
    SiDotnet, SiBlazor, SiReact, SiTypescript, SiPython, SiPostgresql,
    SiDocker, SiKubernetes, SiArgo, SiGithubactions, SiLinux, SiCloudflare, SiPocketbase,
} from "react-icons/si";
import { TbBrandCSharp, TbDatabase } from "react-icons/tb";

type StackItem = { label: string; icon: ReactNode };

const S = 22; // icon size

const STACK: StackItem[] = [
    { icon: <SiDotnet size={S} />, label: ".NET" },
    { icon: <TbBrandCSharp size={S} />, label: "C#" },
    { icon: <SiDotnet size={S} />, label: "ASP.NET Core" },
    { icon: <SiBlazor size={S} />, label: "Blazor" },
    { icon: <TbDatabase size={S} />, label: "EF Core" },
    { icon: <SiReact size={S} />, label: "React" },
    { icon: <SiTypescript size={S} />, label: "TypeScript" },
    { icon: <SiPython size={S} />, label: "Python" },
    { icon: <SiPostgresql size={S} />, label: "PostgreSQL" },
    { icon: <SiDocker size={S} />, label: "Docker" },
    { icon: <SiKubernetes size={S} />, label: "Kubernetes" },
    { icon: <SiArgo size={S} />, label: "Argo CD" },
    { icon: <SiGithubactions size={S} />, label: "GitHub Actions" },
    { icon: <SiLinux size={S} />, label: "Linux" },
    { icon: <SiCloudflare size={S} />, label: "Cloudflare" },
    { icon: <SiPocketbase size={S} />, label: "PocketBase" },
];

const SPEED = 40; // px per second
const COPIES = 4;

export default function StackMarquee() {
    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const groupRef = useRef<HTMLDivElement>(null);
    const pos = useRef(0);
    const hovering = useRef(false);
    const drag = useRef<{ x: number; start: number } | null>(null);

    const wrap = () => {
        const track = trackRef.current;
        if (!track || track.children.length < 2) return;
        const a = track.children[0] as HTMLElement;
        const b = track.children[1] as HTMLElement;
        const period = b.offsetLeft - a.offsetLeft;
        if (period <= 0) return;
        pos.current = ((pos.current % period) + period) % period;
        track.style.transform = `translate3d(${-pos.current}px, 0, 0)`;
    };

    useEffect(() => {
        const el = viewportRef.current, group = groupRef.current;
        if (!el || !group) return;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        pos.current = group.offsetWidth - el.clientWidth / 2; // first icon starts at the center
        wrap();

        let last = performance.now();
        let raf = 0;
        const tick = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.1);
            last = now;
            if (!reduceMotion && !drag.current) {
                pos.current -= SPEED * dt; // moves left to right
                wrap();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        const onWheel = (e: WheelEvent) => {
            const d = e.shiftKey ? e.deltaY : e.deltaX;
            if (!d) return;
            e.preventDefault();
            pos.current += d;
            wrap();
        };
        el.addEventListener("wheel", onWheel, { passive: false });

        return () => {
            cancelAnimationFrame(raf);
            el.removeEventListener("wheel", onWheel);
        };
    }, []);

    const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
        drag.current = { x: e.clientX, start: pos.current };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.classList.add("is-dragging");
    };
    const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
        if (!drag.current) return;
        pos.current = drag.current.start - (e.clientX - drag.current.x);
        wrap();
    };
    const endDrag = (e: PointerEvent<HTMLDivElement>) => {
        drag.current = null;
        e.currentTarget.classList.remove("is-dragging");
    };

    return (
        <div
            className="stack-marquee"
            ref={viewportRef}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onMouseEnter={() => (hovering.current = true)}
            onMouseLeave={() => (hovering.current = false)}
        >
            <div className="stack-track" ref={trackRef}>
                {Array.from({ length: COPIES }, (_, n) => (
                    <ul
                        className="stack-items"
                        key={n}
                        ref={n === 0 ? (groupRef as unknown as React.RefObject<HTMLUListElement>) : undefined}
                        aria-hidden={n > 0 || undefined}
                        aria-label={n === 0 ? "Tech stack" : undefined}
                    >
                        {STACK.map((item) => (
                            <li key={item.label} title={item.label} aria-label={item.label}>
                                {item.icon}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>
        </div>
    );
}