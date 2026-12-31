"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  FileText,
  Layers,
  Mail,
  MessageSquareHeart,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { CONTACT_HERO_DATA } from "@/app/contact/contactData";

type ChatStep = "topic" | "details" | "contact" | "done";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  meta?: string;
}

const TOPIC_OPTIONS = [
  {
    id: "Platform Walkthrough",
    label: "Platform Walkthrough",
    sub: "HRMS, School ERP, Travel & Events",
    icon: Layers,
    cardTone:
      "border-cyan-200/90 bg-gradient-to-br from-cyan-50/90 via-white to-sky-50/70 hover:border-cyan-400 hover:shadow-[0_14px_30px_-10px_rgba(6,182,212,0.35)]",
    accent:
      "bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-[0_6px_16px_-4px_rgba(6,182,212,0.45)]",
    arrowTone: "bg-cyan-100/80 text-cyan-700 group-hover:bg-cyan-500 group-hover:text-white",
    reply:
      "Nice! Which platform or module would you like a walkthrough of — HRMS, School ERP, Travel CRM, or Baethak?",
    suggestions: [
      "HRMS & Face Verification",
      "Travel CRM & Auto PDF",
      "School ERP or Baethak Events",
    ],
  },
  {
    id: "AI & Automation",
    label: "AI & Automation",
    sub: "Voice AI, Face Match & PDFs",
    icon: Bot,
    cardTone:
      "border-indigo-200/90 bg-gradient-to-br from-indigo-50/90 via-white to-violet-50/70 hover:border-indigo-400 hover:shadow-[0_14px_30px_-10px_rgba(79,70,229,0.35)]",
    accent:
      "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.45)]",
    arrowTone: "bg-indigo-100/80 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white",
    reply:
      "Great choice. Tell me a bit about the Voice AI, Face Verification, or automation workflow you want to discuss.",
    suggestions: [
      "Voice AI call pipeline",
      "Face Verification anti-spoof",
      "Automated PDF & WhatsApp alerts",
    ],
  },
  {
    id: "Web & UI Collaboration",
    label: "Web & UI Collaboration",
    sub: "Next.js, Tailwind & Interfaces",
    icon: Code2,
    cardTone:
      "border-emerald-200/90 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 hover:border-emerald-400 hover:shadow-[0_14px_30px_-10px_rgba(16,185,129,0.35)]",
    accent:
      "bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_6px_16px_-4px_rgba(16,185,129,0.45)]",
    arrowTone: "bg-emerald-100/80 text-emerald-700 group-hover:bg-emerald-500 group-hover:text-white",
    reply:
      "Awesome — share a quick note on the web interface, Next.js build, or collaboration idea you have in mind.",
    suggestions: [
      "Next.js & Tailwind web app",
      "Interactive product showcase",
      "UI/UX architecture chat",
    ],
  },
  {
    id: "Other / Custom Note",
    label: "Other / Custom Note",
    sub: "Anything else, feedback or quick hi",
    icon: MessageSquareHeart,
    cardTone:
      "border-fuchsia-200/90 bg-gradient-to-br from-fuchsia-50/90 via-white to-pink-50/70 hover:border-fuchsia-400 hover:shadow-[0_14px_30px_-10px_rgba(217,70,239,0.32)]",
    accent:
      "bg-gradient-to-br from-fuchsia-500 to-indigo-600 text-white shadow-[0_6px_16px_-4px_rgba(217,70,239,0.42)]",
    arrowTone: "bg-fuchsia-100/80 text-fuchsia-700 group-hover:bg-fuchsia-500 group-hover:text-white",
    reply:
      "Sure! Share whatever you have in mind — question, idea, or feedback.",
    suggestions: [
      "Question about tech stack",
      "Custom project / idea",
      "Just connecting",
    ],
  },
] as const;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEP_LABELS = [
  { key: "topic", num: "01", label: "Topic" },
  { key: "details", num: "02", label: "Note" },
  { key: "contact", num: "03", label: "Send" },
] as const;

const STEP_INDEX: Record<ChatStep, number> = {
  topic: 1,
  details: 2,
  contact: 3,
  done: 4,
};

export default function ContactForm() {
  const reduceMotion = useReducedMotion();
  const scrollRef = useRef<HTMLDivElement>(null);
  const detailsInputRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState<ChatStep>("topic");
  const [selectedTopicId, setSelectedTopicId] = useState<string>("");
  const [detailsNote, setDetailsNote] = useState("");
  const [isOtherFocus, setIsOtherFocus] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [lastRefCode, setLastRefCode] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_HERO_DATA.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "assistant",
      text: "Hey! Welcome to TechSahayata Lab. What brings you here today?",
      meta: "Lab Assistant · Online",
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages, isTyping, step]);

  const activeTopicObj =
    TOPIC_OPTIONS.find((t) => t.id === selectedTopicId) ?? TOPIC_OPTIONS[0];
  const currentProgress = STEP_INDEX[step];

  const pushAssistantReply = (
    text: string,
    nextStep: ChatStep,
    meta?: string
  ) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `ast-${Date.now()}`,
          sender: "assistant",
          text,
          meta,
        },
      ]);
      setStep(nextStep);
    }, 360);
  };

  const handleSelectTopic = (topicId: string) => {
    if (isTyping) return;
    const found = TOPIC_OPTIONS.find((t) => t.id === topicId);
    if (!found) return;

    setSelectedTopicId(topicId);
    setDetailsNote("");
    setIsOtherFocus(false);
    setContactError(null);

    if (step !== "topic") {
      // Allow switching topics directly from the Left Rail at any step
      setMessages([
        {
          id: "welcome-1",
          sender: "assistant",
          text: "Hey! Welcome to TechSahayata Lab. What brings you here today?",
          meta: "Lab Assistant · Online",
        },
        {
          id: `usr-${Date.now()}`,
          sender: "user",
          text: found.label,
          meta: "✓ Selected",
        },
      ]);
      pushAssistantReply(found.reply, "details");
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `usr-${Date.now()}`,
        sender: "user",
        text: found.label,
        meta: "✓ Selected",
      },
    ]);
    pushAssistantReply(found.reply, "details");
  };

  const handleSendDetails = (textToSend?: string) => {
    if (isTyping) return;
    const clean = (textToSend ?? detailsNote).trim();
    if (clean.length < 3) return;

    setDetailsNote("");
    setIsOtherFocus(false);
    setMessages((prev) => [
      ...prev,
      { id: `usr-${Date.now()}`, sender: "user", text: clean, meta: "✓ Sent" },
    ]);
    pushAssistantReply(
      "Got it! Share your contact details and any description below so I can reply properly.",
      "contact"
    );
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTyping) return;

    const cleanName = nameInput.trim();
    const cleanEmail = emailInput.trim();
    const cleanPhone = phoneInput.trim();
    const cleanDescription = descriptionInput.trim();
    const digitsOnly = cleanPhone.replace(/\D/g, "");

    if (cleanName.length < 2) {
      setContactError("Please enter your name (at least 2 characters).");
      return;
    }
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setContactError("Please enter a valid email address.");
      return;
    }
    if (cleanPhone && (digitsOnly.length < 7 || digitsOnly.length > 15)) {
      setContactError("Please enter a valid 7–15 digit mobile number.");
      return;
    }

    setContactError(null);
    const refCode = `TS-${Math.floor(1000 + Math.random() * 9000)}`;
    setLastRefCode(refCode);

    const summaryParts = [cleanName, cleanEmail];
    if (cleanPhone) summaryParts.push(cleanPhone);
    const bubbleText = cleanDescription
      ? `${summaryParts.join(" · ")} — ${cleanDescription}`
      : summaryParts.join(" · ");

    setMessages((prev) => [
      ...prev,
      {
        id: `usr-${Date.now()}`,
        sender: "user",
        text: bubbleText,
        meta: "✓ Submitted",
      },
    ]);

    pushAssistantReply(
      `Thanks ${cleanName}! Your note has been logged (${refCode}). I'll reply to ${cleanEmail} soon.`,
      "done",
      `Ref · ${refCode}`
    );
  };

  const handleBack = () => {
    if (isTyping) return;
    if (step === "details") {
      setStep("topic");
      setSelectedTopicId("");
      setMessages((prev) => prev.slice(0, 1));
    } else if (step === "contact") {
      setStep("details");
      setContactError(null);
      setMessages((prev) => prev.slice(0, 3));
    }
  };

  const handleCopyRef = async () => {
    if (!lastRefCode) return;
    try {
      await navigator.clipboard.writeText(lastRefCode);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts
    }
  };

  const handleReset = () => {
    setStep("topic");
    setSelectedTopicId("");
    setDetailsNote("");
    setIsOtherFocus(false);
    setNameInput("");
    setEmailInput("");
    setPhoneInput("");
    setDescriptionInput("");
    setContactError(null);
    setLastRefCode(null);
    setCopiedRef(false);
    setIsTyping(false);
    setMessages([
      {
        id: "welcome-1",
        sender: "assistant",
        text: "Hey! Welcome to TechSahayata Lab. What brings you here today?",
        meta: "Lab Assistant · Online",
      },
    ]);
  };

  return (
    <div className="relative w-full">
      {/* Floating Multi-Color Mesh Halo Behind Card */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-[36px] bg-gradient-to-tr from-indigo-400/20 via-cyan-300/20 to-fuchsia-400/20 blur-2xl"
      />

      <div className="relative w-full rounded-[30px] bg-gradient-to-br from-indigo-500/35 via-cyan-400/30 to-fuchsia-400/35 p-[1.5px] shadow-[0_32px_90px_-24px_rgba(79,70,229,0.25)]">
        <div className="overflow-hidden rounded-[28.5px] bg-white/95 backdrop-blur-2xl">
          {/* Sleek Frosted Studio Header */}
          <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 bg-gradient-to-r from-indigo-50/80 via-white to-cyan-50/80 px-5 py-4 sm:px-6">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400"
            />
            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 text-white shadow-[0_10px_24px_-6px_rgba(79,70,229,0.5)]">
                <Bot className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-slate-950 sm:text-base">
                    TechSahayata Assistant
                  </p>
                  <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[9px] font-semibold uppercase tracking-wider text-emerald-700 sm:inline-flex">
                    <span className="flex h-2.5 items-end gap-[2px]">
                      {[45, 90, 65].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={
                            reduceMotion
                              ? undefined
                              : { height: ["35%", `${h}%`, "40%"] }
                          }
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: i * 0.15,
                          }}
                          style={{ height: `${h}%` }}
                          className="w-[2px] rounded-full bg-emerald-500"
                        />
                      ))}
                    </span>
                    Live
                  </span>
                </div>

                {/* Named Step Tracker */}
                <div className="mt-0.5 flex items-center gap-2 font-[family-name:var(--font-mono)] text-[10px] font-semibold">
                  {STEP_LABELS.map((item, idx) => {
                    const stepNum = idx + 1;
                    const active = currentProgress === stepNum;
                    const completed = currentProgress > stepNum;
                    return (
                      <span
                        key={item.key}
                        className={`inline-flex items-center gap-1 ${
                          active
                            ? "text-indigo-600"
                            : completed
                              ? "text-emerald-600"
                              : "text-slate-400"
                        }`}
                      >
                        <span>
                          {completed ? "✓" : item.num} {item.label}
                        </span>
                        {idx < STEP_LABELS.length - 1 && (
                          <span className="text-slate-300">·</span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {(step === "details" || step === "contact") && !isTyping && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Restart</span>
              </button>
            </div>
          </div>

          {/* Unified 12-Col Workspace Body: Left Info Rail + Right Chat Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Rail inside Card (4 cols) */}
            <div className="flex flex-col justify-between gap-6 border-b border-slate-200/80 bg-gradient-to-b from-indigo-50/55 via-slate-50/40 to-cyan-50/45 p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-600">
                      Direct Inbox
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                      &lt; 24h
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white p-3 shadow-2xs">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-500 text-white">
                        <Mail className="h-4 w-4" />
                      </div>
                      <a
                        href={`mailto:${CONTACT_HERO_DATA.email}`}
                        className="truncate font-[family-name:var(--font-mono)] text-xs font-bold text-slate-900 hover:text-indigo-600"
                      >
                        {CONTACT_HERO_DATA.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-600" />
                          <span className="text-emerald-700">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    Quick Topics
                  </p>
                  <div className="mt-2.5 space-y-2">
                    {[
                      {
                        topicId: "Platform Walkthrough",
                        label: "9+ Cloud Platforms",
                        sub: "HRMS, School ERP, Travel & Baethak",
                        dot: "bg-cyan-500",
                      },
                      {
                        topicId: "AI & Automation",
                        label: "Voice AI & Face Match",
                        sub: "Automated calls & liveness check",
                        dot: "bg-indigo-500",
                      },
                      {
                        topicId: "Web & UI Collaboration",
                        label: "Next.js & Web UI",
                        sub: "Modern responsive interfaces",
                        dot: "bg-emerald-500",
                      },
                      {
                        topicId: "Other / Custom Note",
                        label: "Other / Custom Note",
                        sub: "Feedback, ideas or quick hi",
                        dot: "bg-fuchsia-500",
                      },
                    ].map((item) => {
                      const active = selectedTopicId === item.topicId;
                      return (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleSelectTopic(item.topicId)}
                          className={`group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-3 py-2.5 text-left shadow-2xs transition-all duration-150 ${
                            active
                              ? "border-indigo-300 bg-indigo-50/70 ring-1 ring-indigo-200/70"
                              : "border-slate-200/70 bg-white/85 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white"
                          }`}
                        >
                          <div className="flex min-w-0 items-start gap-2.5">
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.dot}`}
                            />
                            <div className="min-w-0">
                              <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-slate-900">
                                {item.label}
                              </p>
                              <p className="truncate text-[11px] font-medium text-slate-500">
                                {item.sub}
                              </p>
                            </div>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-all ${
                              active
                                ? "text-indigo-600 opacity-100"
                                : "-translate-x-1 text-slate-300 opacity-0 group-hover:translate-x-0 group-hover:text-indigo-500 group-hover:opacity-100"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-auto space-y-3 border-t border-slate-200/80 pt-4">
                <Link
                  href="/products"
                  className="flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105"
                >
                  <span>Explore 9+ Platforms</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <div className="flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-slate-500">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Async-friendly · Zero spam</span>
                </div>
              </div>
            </div>

            {/* Right Main Chat Area (8 cols) */}
            <div className="flex flex-col justify-between lg:col-span-8">
          {/* Luminous Chat Stream */}
          <div
            ref={scrollRef}
            className="relative max-h-[340px] min-h-[175px] space-y-4 overflow-y-auto bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.1),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(6,182,212,0.09),transparent_55%),radial-gradient(#cbd5e1_0.85px,transparent_0.85px)] bg-slate-50/45 [background-size:100%_100%,100%_100%,20px_20px] px-5 py-6 sm:px-7"
          >
            <AnimatePresence initial={false}>
              {messages.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 360,
                      damping: 26,
                    }}
                    className={`flex items-end gap-2.5 ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    {!isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-white text-indigo-600 shadow-2xs">
                        <Sparkles className="h-4 w-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3.5 text-sm leading-relaxed sm:max-w-[78%] ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 font-medium text-white shadow-[0_10px_26px_-8px_rgba(79,70,229,0.48)]"
                          : "rounded-bl-sm border border-indigo-100/90 border-l-[3px] border-l-indigo-500 bg-white font-medium text-slate-800 shadow-[0_14px_34px_-12px_rgba(79,70,229,0.18)]"
                      }`}
                    >
                      <p className="text-[14.5px] leading-relaxed">
                        {msg.text}
                      </p>
                      {msg.id === "welcome-1" && (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
                          {[
                            {
                              label: "9+ Cloud Platforms",
                              cls: "border-cyan-200/80 bg-cyan-50/90 text-cyan-700",
                            },
                            {
                              label: "Voice AI & Face Match",
                              cls: "border-indigo-200/80 bg-indigo-50/90 text-indigo-700",
                            },
                            {
                              label: "Next.js & Web UI",
                              cls: "border-emerald-200/80 bg-emerald-50/90 text-emerald-700",
                            },
                          ].map((chip) => (
                            <span
                              key={chip.label}
                              className={`rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${chip.cls}`}
                            >
                              {chip.label}
                            </span>
                          ))}
                        </div>
                      )}
                      {msg.meta && (
                        <p
                          className={`mt-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold ${
                            isUser ? "text-cyan-100" : "text-indigo-600"
                          }`}
                        >
                          {msg.meta}
                        </p>
                      )}
                    </div>

                    {isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-2xs">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-end gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-indigo-200/80 bg-white text-indigo-600 shadow-2xs">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200/90 bg-white px-4 py-3.5 shadow-2xs">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-500" />
                </div>
              </div>
            )}
          </div>

          {/* Interactive Response Composer */}
          <div className="border-t border-slate-200/80 bg-gradient-to-b from-white to-slate-50/70 p-4 sm:p-5">
            <AnimatePresence mode="wait">
              {step === "topic" && !isTyping && (
                <motion.div
                  key="composer-topic"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Pick a topic to start
                    </p>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-indigo-600">
                      Tap any card
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {TOPIC_OPTIONS.map((topic, idx) => {
                      const Icon = topic.icon;
                      return (
                        <motion.button
                          key={topic.id}
                          type="button"
                          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25, delay: idx * 0.05 }}
                          whileHover={
                            reduceMotion ? undefined : { y: -3, scale: 1.01 }
                          }
                          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                          onClick={() => handleSelectTopic(topic.id)}
                          className={`group relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-2xl border p-4 text-left shadow-2xs transition-all duration-200 ${topic.cardTone}`}
                        >
                          <span
                            aria-hidden
                            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                          />
                          <div className="flex min-w-0 items-center gap-3.5">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${topic.accent}`}
                            >
                              <Icon className="h-4.5 w-4.5" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="font-[family-name:var(--font-heading)] text-xs font-bold text-slate-900 sm:text-sm">
                                  {topic.label}
                                </p>
                                <span className="font-[family-name:var(--font-mono)] text-[9px] font-bold text-slate-400">
                                  0{idx + 1}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                                {topic.sub}
                              </p>
                            </div>
                          </div>
                          <div
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-200 group-hover:translate-x-0.5 ${topic.arrowTone}`}
                          >
                            <ArrowRight className="h-3.5 w-3.5" />
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {step === "details" && !isTyping && (
                <motion.div
                  key="composer-details"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-[family-name:var(--font-mono)] text-[10px] font-semibold text-slate-400">
                      Quick reply:
                    </span>
                    {activeTopicObj.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => handleSendDetails(suggestion)}
                        className="cursor-pointer rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-700 transition-all hover:bg-indigo-600 hover:text-white"
                      >
                        + {suggestion}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setIsOtherFocus(true);
                        detailsInputRef.current?.focus();
                      }}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-all ${
                        isOtherFocus
                          ? "border-indigo-600 bg-indigo-600 text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                      }`}
                    >
                      + Other
                    </button>
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendDetails();
                    }}
                    className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-xs transition-all focus-within:border-indigo-400 focus-within:ring-4 focus-within:ring-indigo-500/10"
                  >
                    <input
                      ref={detailsInputRef}
                      type="text"
                      value={detailsNote}
                      onChange={(e) => setDetailsNote(e.target.value)}
                      placeholder={
                        isOtherFocus
                          ? "Type your custom question or note..."
                          : "Type your message here..."
                      }
                      autoFocus
                      className="flex-1 bg-transparent px-3 py-2 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
                    />
                    <motion.button
                      type="submit"
                      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
                      disabled={detailsNote.trim().length < 3}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-4 text-xs font-bold text-white shadow-sm transition-all hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
                    >
                      <span>Send</span>
                      <Send className="h-3.5 w-3.5" />
                    </motion.button>
                  </form>
                </motion.div>
              )}

              {step === "contact" && !isTyping && (
                <motion.form
                  key="composer-contact"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleContactSubmit}
                  className="rounded-2xl border border-indigo-100/90 bg-gradient-to-br from-indigo-50/50 via-white to-cyan-50/45 p-3.5 shadow-2xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
                    <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-[0.14em] text-indigo-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                      03 · Contact Details
                    </span>
                    <span className="rounded-full border border-slate-200/80 bg-white px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-slate-500">
                      Mobile &amp; description optional
                    </span>
                  </div>

                  {contactError && (
                    <p className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">
                      {contactError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-indigo-500" />
                      <input
                        type="text"
                        value={nameInput}
                        onChange={(e) => {
                          setNameInput(e.target.value);
                          setContactError(null);
                        }}
                        placeholder="Your Name *"
                        autoFocus
                        className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/12"
                      />
                    </div>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-blue-500" />
                      <input
                        type="email"
                        value={emailInput}
                        onChange={(e) => {
                          setEmailInput(e.target.value);
                          setContactError(null);
                        }}
                        placeholder="Email Address *"
                        className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/12"
                      />
                    </div>
                    <div className="relative">
                      <Phone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-600" />
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => {
                          setPhoneInput(e.target.value);
                          setContactError(null);
                        }}
                        placeholder="Mobile (Optional)"
                        className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-cyan-500 focus:outline-none focus:ring-4 focus:ring-cyan-500/12"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <FileText className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={descriptionInput}
                        onChange={(e) => setDescriptionInput(e.target.value)}
                        placeholder="Add a short note or details (optional)"
                        className="w-full rounded-xl border border-slate-200/90 bg-white py-2.5 pl-10 pr-3 text-sm font-medium text-slate-900 placeholder-slate-400 shadow-2xs transition-all focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-500/12"
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                      className="inline-flex h-[42px] w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 px-6 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(79,70,229,0.5)] transition-all hover:brightness-105 sm:w-auto"
                    >
                      <span>Send Note</span>
                      <Send className="h-3.5 w-3.5" />
                    </motion.button>
                  </div>
                </motion.form>
              )}

              {step === "done" && !isTyping && (
                <motion.div
                  key="composer-done"
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200/80">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span>Conversation logged · Reply incoming</span>
                    </div>
                    {lastRefCode && (
                      <button
                        type="button"
                        onClick={handleCopyRef}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-[family-name:var(--font-mono)] text-[11px] font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700"
                      >
                        {copiedRef ? (
                          <>
                            <Check className="h-3 w-3 text-emerald-600" />
                            <span className="text-emerald-700">
                              Copied {lastRefCode}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>{lastRefCode}</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/70 px-4 py-2 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-600 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Start New Chat</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Sleek Studio Footer Bar inside Chat */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-2.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-slate-400 sm:px-6">
            <span>Private note · Direct to inbox</span>
            <span>TechSahayata Lab · Async Friendly</span>
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
