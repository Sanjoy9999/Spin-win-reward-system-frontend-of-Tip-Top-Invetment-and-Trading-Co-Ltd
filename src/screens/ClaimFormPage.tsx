import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../app/hooks";
import { submitClaimForm } from "../features/claim/claimSlice";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value: string) {
  const digitsOnly = /^\d+$/.test(value);
  if (!digitsOnly) return false;
  return value.length >= 7 && value.length <= 15;
}

export function ClaimFormPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const selectedGift = useAppSelector((s) => s.prize.selectedGift);
  const loading = useAppSelector((s) => s.claim.loading);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const canSubmit = useMemo(() => {
    return !loading;
  }, [loading]);

  if (!selectedGift) {
    return <Navigate to="/wheel" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
        <h1 className="text-2xl font-semibold text-center">Claim Your Prize</h1>
        <p className="mt-1 text-sm text-slate-300 text-center">
          Enter your details to claim the reward.
        </p>

        {selectedGift ? (
            <div className="mt-6 flex flex-col items-center justify-center">
            <img
              src={selectedGift.prizeImage}
              alt={selectedGift.name}
              className="h-24 w-24 rounded-xl object-cover"
            />
            <h3 className="mt-2">{selectedGift.name}</h3>
            </div>
        ) : null}

        <form
          className="mt-6 grid grid-cols-1 gap-4"
          onSubmit={async (e) => {
            e.preventDefault();

            const nextErrors: Record<string, string> = {};

            if (!fullName.trim())
              nextErrors.fullName = "Full name is required.";
            if (!email.trim()) nextErrors.email = "Email is required.";
            else if (!isValidEmail(email.trim()))
              nextErrors.email = "Enter a valid email.";

            if (!phone.trim()) nextErrors.phone = "Phone number is required.";
            else if (!isValidPhone(phone.trim()))
              nextErrors.phone = "Enter a valid numeric phone number.";

            if (!address.trim()) nextErrors.address = "Address is required.";

            setErrors(nextErrors);
            if (Object.keys(nextErrors).length > 0) return;

            await dispatch(
              submitClaimForm({
                fullName: fullName.trim(),
                email: email.trim(),
                phone: phone.trim(),
                address: address.trim(),
              })
            );

            navigate("/thank-you", { replace: true });
          }}
        >
          <div>
            <label className="block text-sm font-medium" htmlFor="fullName">
              Full Name
            </label>
            <input
              id="fullName"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-label="Full Name"
            />
            {errors.fullName ? (
              <div className="mt-1 text-sm text-rose-300">
                {errors.fullName}
              </div>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email"
            />
            {errors.email ? (
              <div className="mt-1 text-sm text-rose-300">{errors.email}</div>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-medium" htmlFor="phone">
              Phone Number
            </label>
            <input
              id="phone"
              inputMode="numeric"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-label="Phone Number"
            />
            {errors.phone ? (
              <div className="mt-1 text-sm text-rose-300">{errors.phone}</div>
            ) : null}
          </div>

          <div>
            <label className="block text-sm font-medium" htmlFor="address">
              Address
            </label>
            <textarea
              id="address"
              className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950/50 px-3 py-2 outline-none focus:ring-2 focus:ring-slate-400"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              aria-label="Address"
            />
            {errors.address ? (
              <div className="mt-1 text-sm text-rose-300">{errors.address}</div>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="mt-2 w-full rounded-xl bg-slate-100 px-4 py-2 font-semibold text-slate-950 disabled:opacity-50"
            aria-label="Submit claim form"
          >
            {loading ? "Submitting…" : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
