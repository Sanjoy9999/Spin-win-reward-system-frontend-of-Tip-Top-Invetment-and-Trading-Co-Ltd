import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { useAppSelector } from "../app/hooks";
import { GIFTS, type Gift } from "../config/gifts";
import { useSound } from "../lib/useSound";

export function GiftSelectionPage() {
  const navigate = useNavigate();
  const selectedGift = useAppSelector((s) => s.prize.selectedGift);

  const playReveal = useSound("/sounds/reveal.mp3");

  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const gifts = useMemo(() => GIFTS, []);

  if (!selectedGift) {
    return <Navigate to="/wheel" replace />;
  }

  const canOpen = (gift: Gift) => selectedGift?.id === gift.id;

  useEffect(() => {
    if (!open) {
      setRevealed(false);
      return;
    }

    setRevealed(false);
    const id = window.setTimeout(() => setRevealed(true), 1200);
    return () => window.clearTimeout(id);
  }, [open]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl">
        <h1 className="text-2xl font-semibold">Pick Your Gift</h1>
        <p className="mt-1 text-sm text-slate-300">
          Only the gift you won can be opened.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {gifts.map((gift) => {
            const enabled = canOpen(gift);

            return (
              <motion.button
                key={gift.id}
                type="button"
                className={
                  "rounded-2xl border border-slate-800 bg-slate-900/40 p-4 text-left transition " +
                  (enabled
                    ? "ring-2 ring-slate-100"
                    : "opacity-60 blur-[2px] pointer-events-none")
                }
                animate={
                  enabled
                    ? {
                        scale: [1, 1.03, 1],
                      }
                    : undefined
                }
                transition={
                  enabled
                    ? {
                        duration: 1.25,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                    : undefined
                }
                onClick={() => {
                  if (!enabled) return;
                  playReveal();
                  setOpen(true);
                }}
                disabled={!enabled}
                aria-label={
                  enabled ? `Open ${gift.name}` : `${gift.name} (locked)`
                }
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-slate-950/40 flex items-center justify-center">
                  {/* Closed gift box in the grid */}
                  <img src={gift.image} alt={gift.name} className="h-20 w-20" />
                </div>
                <div className="mt-3 text-sm font-semibold">🎁</div>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {open && selectedGift ? (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label="Prize reveal modal"
            >
              <motion.div
                className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6"
                initial={{ scale: 0.96, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.98, opacity: 0 }}
              >
                <div className="flex items-center justify-center">
                  {revealed ? (
                    <img
                      src={selectedGift.prizeImage}
                      alt={selectedGift.name}
                      className="h-48 w-48 rounded-2xl object-cover"
                    />
                  ) : (
                    <div className="rounded-2xl bg-slate-950/40 p-4 ring-1 ring-slate-700">
                      <img
                        src="/gifts/craker.gif"
                        alt="Revealing prize"
                        className="h-64 w-64"
                      />
                    </div>
                  )}
                </div>
                <h2 className="mt-4 text-center text-xl font-semibold">
                  {selectedGift.name}
                </h2>
                <p className="mt-1 text-center text-sm text-slate-300">
                  {revealed
                    ? "Congratulations! You won this prize."
                    : "Please wait a moment."}
                </p>

                <button
                  className="mt-6 w-full rounded-xl bg-slate-100 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!revealed}
                  onClick={() => {
                    setOpen(false);
                    navigate("/claim");
                  }}
                  aria-label="Continue"
                >
                  Continue
                </button>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
