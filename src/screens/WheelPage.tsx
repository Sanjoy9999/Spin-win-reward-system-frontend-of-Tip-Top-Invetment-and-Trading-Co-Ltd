import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { GIFTS } from "../config/gifts";
import { SEGMENT_DEGREES, WHEEL_SECTIONS } from "../config/wheel";
import { setSelectedGift } from "../features/prize/prizeSlice";
import {
  finishSpin,
  resetWheel,
  startSpin,
} from "../features/wheel/wheelSlice";
import { useLoopingSound } from "../lib/useLoopingSound";
import { useSound } from "../lib/useSound";

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export function WheelPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const wheel = useAppSelector((s) => s.wheel);

  const { play: startSpinSound, stop: stopSpinSound } =
    useLoopingSound("/sounds/spin.mp3");
  const playWin = useSound("/sounds/win.mp3");
  const playSad = useSound("/sounds/sad.mp3");

  const [rotation, setRotation] = useState(0);
  const rotationRef = useRef(0);

  const [showNoWin, setShowNoWin] = useState(false);
  const [showWinOverlay, setShowWinOverlay] = useState(false);

  const giftIconSize = 42;

  const segmentColors = useMemo(
    () => [
      "fill-violet-600",
      "fill-pink-500",
      "fill-rose-500",
      "fill-sky-600",
      "fill-amber-400",
    ],
    []
  );

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  useEffect(() => {
    if (wheel.spinning && wheel.targetIndex !== null) {
      const targetIndex = wheel.targetIndex;

      const current = rotationRef.current;
      const currentNorm = ((current % 360) + 360) % 360;

      const centerAngle = targetIndex * SEGMENT_DEGREES + SEGMENT_DEGREES / 2;
      const desiredNorm = (360 - (centerAngle % 360)) % 360;
      const delta = (desiredNorm - currentNorm + 360) % 360;

      // Slower + smoother: duration scales with how far the wheel rotates.
      const spins = 7;
      const totalRotation = spins * 360 + delta;
      const finalRotation = current + totalRotation;

      const msPerFullRotation = 850;
      const durationMs = Math.round((totalRotation / 360) * msPerFullRotation);
      const startTs = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTs;
        const t = Math.min(1, elapsed / durationMs);
        const eased = easeOutCubic(t);
        const value = current + (finalRotation - current) * eased;
        setRotation(value);

        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          dispatch(finishSpin());
        }
      };

      requestAnimationFrame(tick);
    }
  }, [dispatch, wheel.spinning, wheel.targetIndex]);

  useEffect(() => {
    if (wheel.spinning) startSpinSound();
    else stopSpinSound();
  }, [startSpinSound, stopSpinSound, wheel.spinning]);

  useEffect(() => {
    if (!wheel.spinning && wheel.result) {
      if (wheel.result.type === "NO_WIN") {
        playSad();
        setShowNoWin(true);
        return;
      }

      const gift = GIFTS.find((g) => g.id === wheel.result?.giftId);
      if (gift) {
        playWin();
        dispatch(setSelectedGift(gift));
        setShowWinOverlay(true);
        const id = window.setTimeout(() => {
          navigate("/gifts");
        }, 1200);

        return () => window.clearTimeout(id);
      }
    }
  }, [dispatch, navigate, playSad, playWin, wheel.result, wheel.spinning]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      {showWinOverlay ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-6">
          <div className="rounded-2xl bg-slate-950/40 p-6 ring-1 ring-slate-700">
            <img
              src="/gifts/craker.gif"
              alt="Winning celebration"
              className="h-80 w-80"
            />
          </div>
        </div>
      ) : null}
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-semibold">Spin the Wheel</h1>
        <p className="mt-1 text-sm text-slate-300">
          Spin once to win a prize — or get better luck next time.
        </p>

        <div className="mt-8 flex flex-col items-center gap-6">
          <div className="relative" aria-label="Prize wheel" role="img">
            <div className="pointer-events-none absolute left-1/2 -top-7 z-10 -translate-x-1/2">
              <svg
                width="64"
                height="64"
                viewBox="0 0 64 64"
                aria-label="Wheel pointer"
              >
                <circle
                  cx="32"
                  cy="18"
                  r="12"
                  fill="#f1f5f9"
                  stroke="#020617"
                  strokeWidth="3"
                />
                <path
                  d="M32 30 L22 48 Q32 56 42 48 Z"
                  fill="#f1f5f9"
                  stroke="#020617"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <svg
              width="320"
              height="320"
              viewBox="0 0 320 320"
              className="drop-shadow"
              aria-label="Wheel SVG"
            >
              <g transform={`rotate(${rotation} 160 160)`}>
                {WHEEL_SECTIONS.map((section, i) => {
                  const start = i * SEGMENT_DEGREES;
                  const end = (i + 1) * SEGMENT_DEGREES;
                  const d = describeArc(160, 160, 150, start, end);
                  const mid = start + SEGMENT_DEGREES / 2;

                  return (
                    <g key={section.id}>
                      <path
                        d={d}
                        className={`${segmentColors[i]} stroke-slate-950`}
                        strokeWidth="2"
                      />

                      {section.type === "GIFT" ? (
                        <image
                          href={section.image}
                          x={160 - giftIconSize / 2}
                          y={160 - giftIconSize / 2}
                          width={giftIconSize}
                          height={giftIconSize}
                          preserveAspectRatio="xMidYMid meet"
                          transform={`rotate(${mid} 160 160) translate(0 -105) rotate(${-mid} 160 160)`}
                        />
                      ) : (
                        <text
                          x="160"
                          y="160"
                          fill="white"
                          fontSize="12"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${mid} 160 160) translate(0 -105) rotate(${-mid} 160 160)`}
                        >
                          NO WIN
                        </text>
                      )}
                    </g>
                  );
                })}

                <circle cx="160" cy="160" r="26" className="fill-slate-950" />
                <circle cx="160" cy="160" r="24" className="fill-slate-100" />
              </g>
            </svg>
          </div>

          {showNoWin ? (
            <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-center">
              <div className="text-lg font-semibold">
                Better luck next time 😔
              </div>
              <button
                className="mt-4 rounded-xl bg-slate-100 px-4 py-2 font-semibold text-slate-950"
                onClick={() => {
                  setShowNoWin(false);
                  dispatch(resetWheel());
                }}
                aria-label="Retry"
              >
                Retry
              </button>
            </div>
          ) : (
            <button
              className="rounded-xl bg-slate-100 px-6 py-3 font-semibold text-slate-950 disabled:opacity-50"
              disabled={wheel.spinning}
              onClick={() => {
                if (wheel.spinning) return;
                setShowNoWin(false);
                const targetIndex = Math.floor(
                  Math.random() * WHEEL_SECTIONS.length
                );
                dispatch(startSpin({ targetIndex }));
              }}
              aria-label="Spin"
            >
              {wheel.spinning ? "Spinning…" : "Spin"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
