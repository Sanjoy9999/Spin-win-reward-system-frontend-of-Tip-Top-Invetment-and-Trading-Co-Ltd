import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { useAppSelector } from "../app/hooks";

export function ThankYouPage() {
  const navigate = useNavigate();

  const selectedGift = useAppSelector((s) => s.prize.selectedGift);
  const success = useAppSelector((s) => s.claim.success);

  useEffect(() => {
    if (!success) {
      navigate("/wheel", { replace: true });
      return;
    }

    // Prevent back navigation to avoid duplicate submissions.
    // This is a best-effort client-side guard.
    history.pushState(null, "", location.href);
    const onPopState = () => {
      history.pushState(null, "", location.href);
    };
    window.addEventListener("popstate", onPopState);

    return () => {
      window.removeEventListener("popstate", onPopState);
    };
  }, [navigate, success]);

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/40 p-6 text-center">
        <h1 className="text-2xl font-semibold">Thank you!</h1>
        <p className="mt-2 text-slate-300">
          Your details have been submitted successfully. Our team will contact
          you soon.
        </p>

        {selectedGift ? (
          <div className="mt-6 flex flex-col items-center gap-3">
            <img
              src={selectedGift.prizeImage}
              alt={selectedGift.name}
              className="h-24 w-24 rounded-xl object-cover"
            />
            <div className="text-sm font-semibold">{selectedGift.name}</div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
