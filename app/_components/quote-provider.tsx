"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { Calendar, X, Check, User, Send, Copy, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "./button";

const STUDIO_WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_STUDIO_WHATSAPP_NUMBER;
const EVENT_OPTIONS = [
  { id: "Pre-Wedding", label: "Pre-Wedding", desc: "Couple portraits & teaser film" },
  { id: "Wedding", label: "Wedding", desc: "Full wedding ceremonies & cinema" },
  { id: "Baby & Maternity", label: "Baby & Maternity", desc: "Expecting & newborn milestones" },
  { id: "Business Shoot", label: "Business Shoot", desc: "Brand, product & founder films" },
  { id: "Other", label: "Other", desc: "Engagement, anniversary or custom shoot" }
];

const BUDGET_OPTIONS = [
  {
    id: "₹1 Lakh – ₹1.5 Lakhs",
    label: "₹1 Lakh – ₹1.5 Lakhs",
    tag: "Essential Collection",
    detail: "Ideal for single-day celebrations, intimate shoots & curated digital + print deliverables."
  },
  {
    id: "₹1.5 Lakhs – ₹2 Lakhs",
    label: "₹1.5 Lakhs – ₹2 Lakhs",
    tag: "Signature Cinema + Stills",
    detail: "Our most loved package combining candid photography, 4K highlight film & heirloom album."
  },
  {
    id: "₹2 Lakhs+",
    label: "₹2 Lakhs+",
    tag: "Bespoke Luxury Production",
    detail: "Multi-day destination crew, full theatrical wedding feature, drone cinema & luxury editions."
  }
];

const STEP_META = [
  { step: 1, label: "Occasion" },
  { step: 2, label: "Date" },
  { step: 3, label: "Budget" },
  { step: 4, label: "WhatsApp" }
];

const QuoteContext = createContext<(event?: string) => void>(() => {
  throw new Error("Quote controls must be inside QuoteProvider");
});

export const useQuote = () => useContext(QuoteContext);

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<{ event?: string } | null>(null);
  const closeQuote = useCallback(() => setRequest(null), []);
  return (
    <QuoteContext.Provider value={(event) => setRequest({ event })}>
      {children}
      {request && <QuoteDialog event={request.event} closeQuote={closeQuote} />}
    </QuoteContext.Provider>
  );
}

function QuoteDialog({ event, closeQuote }: { event?: string; closeQuote: () => void }) {
  const [quoteStep, setQuoteStep] = useState(1); // 1 | 2 | 3 | 4
  const [stepDirection, setStepDirection] = useState("forward"); // 'forward' | 'back'
  const [selectedEvents, setSelectedEvents] = useState([event ?? "Wedding"]);
  const [otherEventNote, setOtherEventNote] = useState("");
  const [shootDate, setShootDate] = useState("");
  const [dateFlexible, setDateFlexible] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState("₹1.5 Lakhs – ₹2 Lakhs");
  const [clientPhone, setClientPhone] = useState("");
  const [clientName, setClientName] = useState("");
  const [formError, setFormError] = useState("");
  const [copiedToast, setCopiedToast] = useState(false);

  // Minimum selectable date (today)
  const todayStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeQuote();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeQuote]);

  // Toggle event selection (supports single or multiple selections)
  const toggleEventOption = (eventId: string) => {
    setFormError("");
    setSelectedEvents((prev) => {
      if (prev.includes(eventId)) {
        return prev.length > 1 ? prev.filter((item) => item !== eventId) : prev;
      }
      return [...prev, eventId];
    });
  };

  // Navigate forward through the sequential question cards with validation per card
  const handleNextCard = () => {
    setFormError("");

    if (quoteStep === 1) {
      if (selectedEvents.length === 0) {
        setFormError("Please select at least one shoot category to continue.");
        return;
      }
      setStepDirection("forward");
      setQuoteStep(2);
      return;
    }

    if (quoteStep === 2) {
      if (!dateFlexible && !shootDate) {
        setFormError("Please pick a date from the calendar or choose 'Date not finalized yet'.");
        return;
      }
      setStepDirection("forward");
      setQuoteStep(3);
      return;
    }

    if (quoteStep === 3) {
      if (!selectedBudget) {
        setFormError("Please select an ideal budget range to continue.");
        return;
      }
      setStepDirection("forward");
      setQuoteStep(4);
    }
  };

  const handlePrevCard = () => {
    setFormError("");
    setStepDirection("back");
    setQuoteStep((prev) => Math.max(1, prev - 1));
  };

  // Format date nicely for WhatsApp message
  const formattedShootDate = useMemo(() => {
    if (dateFlexible) return "Flexible / Dates Not Finalized Yet";
    if (!shootDate) return "Not selected yet";
    try {
      const parsed = new Date(shootDate + "T00:00:00");
      return parsed.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch {
      return shootDate;
    }
  }, [shootDate, dateFlexible]);

  // Format event list including custom "Other" note if entered
  const formattedEventsSummary = useMemo(() => {
    return selectedEvents
      .map((ev) => {
        if (ev === "Other" && otherEventNote.trim()) {
          return `Other (${otherEventNote.trim()})`;
        }
        return ev;
      })
      .join(", ");
  }, [selectedEvents, otherEventNote]);

  // Construct formatted WhatsApp inquiry message
  const whatsappMessageText = useMemo(() => {
    const nameLine = clientName.trim() ? `• Name: ${clientName.trim()}\n` : "";
    const phoneLine = clientPhone.trim() ? `+91 ${clientPhone.trim()}` : "Not provided";

    return (
      `Hello Saga Of Souls! ✨ I would like to inquire about a shoot.\n\n` +
      `${nameLine}` +
      `• Event Type: ${formattedEventsSummary}\n` +
      `• Shoot Date: ${formattedShootDate}\n` +
      `• Ideal Budget: ${selectedBudget}\n` +
      `• My Contact Number: ${phoneLine}\n\n` +
      `Looking forward to checking your availability and packages!`
    );
  }, [formattedEventsSummary, formattedShootDate, selectedBudget, clientPhone, clientName]);

  // Handle Final WhatsApp Submission on Card 4
  const handleSendWhatsApp = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const cleanDigits = clientPhone.replace(/\D/g, "");
    if (cleanDigits.length < 10) {
      setFormError("Please enter a valid 10-digit WhatsApp / mobile number.");
      return;
    }

    setFormError("");
    if (!STUDIO_WHATSAPP_NUMBER) {
      setFormError("WhatsApp isn’t configured for this prototype. Use Copy to save your inquiry.");
      return;
    }

    const encodedText = encodeURIComponent(whatsappMessageText);
    const waUrl = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodedText}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  // Copy inquiry message fallback
  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessageText);
    } catch {
      setFormError("Couldn’t copy the inquiry. Please select and copy the preview.");
      return;
    }
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#181112]/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Request a quote"
      onClick={closeQuote}
    >
      <div
        key={quoteStep}
        className={`relative w-full max-w-xl bg-white border border-[#E8D5D7] rounded-[2rem] shadow-[0_30px_90px_rgba(24,17,18,0.35)] overflow-y-auto max-h-[calc(100dvh-2rem)] my-auto ${
          stepDirection === "forward" ? "animate-card-forward" : "animate-card-back"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Crimson Progress Strip */}
        <div className="h-1.5 w-full bg-[#FDF6F6]">
          <div
            className="h-full bg-[#9E1928] transition-all duration-500 ease-out"
            style={{ width: `${(quoteStep / 4) * 100}%` }}
          />
        </div>

        {/* Card Top Bar: Step Indicator & Close Button */}
        <div className="px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between border-b border-[#F2E6E8]">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#9E1928] text-white text-[11px] font-bold tracking-wider uppercase">
              Question {quoteStep} of 4
            </span>
            <div className="hidden sm:flex items-center gap-1.5">
              {STEP_META.map((item) => (
                <span
                  key={item.step}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    item.step === quoteStep
                      ? "w-6 bg-[#9E1928]"
                      : item.step < quoteStep
                      ? "w-2 bg-[#9E1928]/45"
                      : "w-2 bg-[#E8D5D7]"
                  }`}
                />
              ))}
            </div>
          </div>

          <Button
            onClick={() => closeQuote()}
            className="p-2 rounded-full bg-[#FDF6F6] hover:bg-[#9E1928] text-[#5C4A4D] hover:text-white transition-colors cursor-pointer"
            autoFocus
            aria-label="Close Quote Card"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* ---------------------------------------------------------------
            CARD 1 OF 4: EVENT TYPE SELECTION (INCLUDING 'OTHER')
        ---------------------------------------------------------------- */}
        {quoteStep === 1 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#9E1928] font-bold mb-1">
                Saga Of Souls Concierge
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#181112] leading-tight">
                What kind of events are you planning to shoot?
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                Select one or multiple categories so we can tailor your team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EVENT_OPTIONS.map((ev) => {
                const active = selectedEvents.includes(ev.id);
                return (
                  <Button
                    type="button"
                    key={ev.id}
                    onClick={() => toggleEventOption(ev.id)}
                    className={`text-left p-4 rounded-2xl border transition-all duration-200 flex items-start justify-between gap-3 cursor-pointer ${
                      active
                        ? "bg-[#FDF6F6] border-[#9E1928] shadow-[0_6px_20px_rgba(158,25,40,0.1)]"
                        : "bg-white border-[#E8D5D7] hover:border-[#9E1928]/50"
                    } ${ev.id === "Other" ? "sm:col-span-2" : ""}`}
                  >
                    <div>
                      <p
                        className={`text-sm font-bold ${
                          active ? "text-[#9E1928]" : "text-[#181112]"
                        }`}
                      >
                        {ev.label}
                      </p>
                      <p className="text-xs text-[#5C4A4D] mt-0.5">{ev.desc}</p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 border ${
                        active
                          ? "bg-[#9E1928] border-[#9E1928] text-white"
                          : "border-[#D4BFC2]"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </Button>
                );
              })}
            </div>

            {/* Optional Event Note revealed when 'Other' is selected */}
            {selectedEvents.includes("Other") && (
              <div className="p-4 rounded-2xl bg-[#FDF6F6] border border-[#E8D5D7]">
                <label
                  htmlFor="other-event-note"
                  className="block text-xs font-bold uppercase tracking-wider text-[#9E1928] mb-1.5"
                >
                  Specify Your Occasion (Optional)
                </label>
                <input
                  id="other-event-note"
                  type="text"
                  placeholder="e.g., Engagement / Roka, 25th Anniversary, Rice Ceremony..."
                  value={otherEventNote}
                  onChange={(e) => setOtherEventNote(e.target.value)}
                  className="w-full bg-white border border-[#E8D5D7] focus:border-[#9E1928] rounded-xl px-3.5 py-2.5 text-sm text-[#181112] placeholder-[#8C7A7D] focus:outline-none"
                />
              </div>
            )}

            {formError && (
              <p className="text-xs font-medium text-[#9E1928] bg-[#FDF6F6] border border-[#9E1928]/30 px-4 py-2.5 rounded-xl">
                {formError}
              </p>
            )}

            <div className="pt-2 flex items-center justify-end">
              <Button
                type="button"
                onClick={handleNextCard}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-[0_10px_25px_rgba(158,25,40,0.28)] transition-all cursor-pointer"
              >
                <span>Continue to Date</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------
            CARD 2 OF 4: CALENDAR SHOOT DATE SELECTION
        ---------------------------------------------------------------- */}
        {quoteStep === 2 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#9E1928] font-bold mb-1">
                Selected: {formattedEventsSummary}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#181112] leading-tight">
                What is your date of the shoot?
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                Choose your primary event date on the calendar below.
              </p>
            </div>

            <div className="space-y-4">
              <div
                className={`flex items-center bg-[#FDF6F6] border rounded-2xl px-4 py-4 transition-colors ${
                  dateFlexible
                    ? "border-[#E8D5D7] opacity-50"
                    : "border-[#9E1928]/40 focus-within:border-[#9E1928]"
                }`}
              >
                <Calendar className="w-5 h-5 text-[#9E1928] mr-3 shrink-0" />
                <input
                  id="shoot-date-input"
                  type="date"
                  min={todayStr}
                  disabled={dateFlexible}
                  value={shootDate}
                  onChange={(e) => {
                    setShootDate(e.target.value);
                    setFormError("");
                  }}
                  className="w-full bg-transparent text-base font-medium text-[#181112] focus:outline-none"
                />
              </div>

              {/* Formatted Selected Date Pill */}
              {shootDate && !dateFlexible && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FDF6F6] border border-[#E8D5D7] text-xs font-semibold text-[#9E1928]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Shoot Date: {formattedShootDate}</span>
                </div>
              )}

              {/* Flexible Date Option */}
              <div className="pt-1">
                <Button
                  type="button"
                  onClick={() => {
                    setDateFlexible(!dateFlexible);
                    setFormError("");
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    dateFlexible
                      ? "bg-[#FDF6F6] border-[#9E1928] text-[#9E1928]"
                      : "bg-white border-[#E8D5D7] text-[#5C4A4D] hover:border-[#9E1928]/50"
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-[#181112]">
                      Date not finalized yet
                    </p>
                    <p className="text-xs text-[#5C4A4D]">
                      We’re still exploring venues &amp; auspicious dates
                    </p>
                  </div>
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      dateFlexible
                        ? "bg-[#9E1928] border-[#9E1928] text-white"
                        : "border-[#D4BFC2]"
                    }`}
                  >
                    {dateFlexible && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </Button>
              </div>
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#9E1928] bg-[#FDF6F6] border border-[#9E1928]/30 px-4 py-2.5 rounded-xl">
                {formError}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              <Button
                type="button"
                onClick={handlePrevCard}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-[#E8D5D7] text-[#5C4A4D] hover:text-[#181112] hover:border-[#181112]/30 text-sm font-semibold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              <Button
                type="button"
                onClick={handleNextCard}
                className="inline-flex items-center justify-center gap-2 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-[0_10px_25px_rgba(158,25,40,0.28)] transition-all cursor-pointer"
              >
                <span>Continue to Budget</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------
            CARD 3 OF 4: IDEAL BUDGET SELECTION
        ---------------------------------------------------------------- */}
        {quoteStep === 3 && (
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#9E1928] font-bold mb-1">
                {formattedEventsSummary} • {formattedShootDate}
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#181112] leading-tight">
                What is your ideal budget for the shoot?
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                Select an investment range that best aligns with your celebration.
              </p>
            </div>

            <div className="space-y-3">
              {BUDGET_OPTIONS.map((budget) => {
                const active = selectedBudget === budget.id;
                return (
                  <Button
                    type="button"
                    key={budget.id}
                    onClick={() => {
                      setSelectedBudget(budget.id);
                      setFormError("");
                    }}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start justify-between gap-4 ${
                      active
                        ? "bg-[#FDF6F6] border-[#9E1928] shadow-[0_8px_24px_rgba(158,25,40,0.12)]"
                        : "bg-white border-[#E8D5D7] hover:border-[#9E1928]/50"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-base font-bold ${
                            active ? "text-[#9E1928]" : "text-[#181112]"
                          }`}
                        >
                          {budget.label}
                        </span>
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#E8D5D7] text-[#9E1928]">
                          {budget.tag}
                        </span>
                      </div>
                      <p className="text-xs text-[#5C4A4D] mt-1 leading-relaxed">
                        {budget.detail}
                      </p>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-1 border ${
                        active
                          ? "bg-[#9E1928] border-[#9E1928] text-white"
                          : "border-[#D4BFC2]"
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </Button>
                );
              })}
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#9E1928] bg-[#FDF6F6] border border-[#9E1928]/30 px-4 py-2.5 rounded-xl">
                {formError}
              </p>
            )}

            <div className="pt-2 flex items-center justify-between gap-3">
              <Button
                type="button"
                onClick={handlePrevCard}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-full border border-[#E8D5D7] text-[#5C4A4D] hover:text-[#181112] hover:border-[#181112]/30 text-sm font-semibold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              <Button
                type="button"
                onClick={handleNextCard}
                className="inline-flex items-center justify-center gap-2 bg-[#9E1928] hover:bg-[#B81D2E] text-white font-semibold text-sm px-8 py-3.5 rounded-full shadow-[0_10px_25px_rgba(158,25,40,0.28)] transition-all cursor-pointer"
              >
                <span>Final Step</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* ---------------------------------------------------------------
            CARD 4 OF 4: YOUR NUMBER & WHATSAPP DISPATCH
        ---------------------------------------------------------------- */}
        {quoteStep === 4 && (
          <form onSubmit={handleSendWhatsApp} className="p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#9E1928] font-bold mb-1">
                Almost Done • Instant WhatsApp Concierge
              </p>
              <h3 className="font-editorial text-3xl sm:text-4xl text-[#181112] leading-tight">
                What is your WhatsApp number?
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4A4D] mt-1">
                We’ll send your customized brochure &amp; availability directly on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="client-name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5C4A4D] mb-1.5"
                >
                  Your Name <span className="font-normal">(Optional)</span>
                </label>
                <div className="flex items-center bg-[#FDF6F6] border border-[#E8D5D7] focus-within:border-[#9E1928] rounded-2xl px-3.5 py-3">
                  <User className="w-4 h-4 text-[#9E1928] mr-2 shrink-0" />
                  <input
                    id="client-name"
                    type="text"
                    placeholder="e.g., Riya & Kabir"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-transparent text-sm text-[#181112] placeholder-[#8C7A7D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="client-phone"
                  className="block text-xs font-bold uppercase tracking-wider text-[#5C4A4D] mb-1.5"
                >
                  Your Number <span className="text-[#9E1928]">*</span>
                </label>
                <div className="flex items-center bg-[#FDF6F6] border border-[#9E1928]/40 focus-within:border-[#9E1928] rounded-2xl px-3.5 py-3">
                  <span className="text-sm font-bold text-[#9E1928] pr-2.5 mr-2.5 border-r border-[#E8D5D7]">
                    +91
                  </span>
                  <input
                    id="client-phone"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="98765 43210"
                    value={clientPhone}
                    onChange={(e) => {
                      setClientPhone(e.target.value.replace(/[^\d\s]/g, ""));
                      setFormError("");
                    }}
                    className="w-full bg-transparent text-sm font-medium text-[#181112] placeholder-[#8C7A7D] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Live WhatsApp Message Preview Card */}
            <div className="rounded-2xl bg-[#FDF6F6] border border-[#E8D5D7] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] uppercase tracking-wider text-[#9E1928] font-bold">
                  Ready-to-Send WhatsApp Summary
                </span>
                <Button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#9E1928] hover:underline cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedToast ? "Copied!" : "Copy"}</span>
                </Button>
              </div>
              <pre className="text-xs text-[#181112]/85 whitespace-pre-wrap font-sans leading-relaxed">
                {whatsappMessageText}
              </pre>
            </div>

            {formError && (
              <p className="text-xs font-medium text-[#9E1928] bg-[#FDF6F6] border border-[#9E1928]/30 px-4 py-2.5 rounded-xl">
                {formError}
              </p>
            )}

            <div className="pt-1 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
              <Button
                type="button"
                onClick={handlePrevCard}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-full border border-[#E8D5D7] text-[#5C4A4D] hover:text-[#181112] text-sm font-semibold transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Back</span>
              </Button>

              <Button
                type="submit"
                className="w-full sm:flex-1 py-4 px-6 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#062412] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_12px_30px_rgba(37,211,102,0.35)] transition-all cursor-pointer active:scale-[0.99]"
              >
                <Send className="w-4 h-4" />
                <span>Send Message on WhatsApp</span>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
