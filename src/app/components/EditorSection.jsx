"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  Image as ImageIcon,
  ImagePlay,
  Loader2,
  Play,
  RefreshCw,
  Settings2,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  Wand2,
  Zap,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Switch } from "./ui/switch";
import { cn } from "@/app/lib/utils";
import {
  API_BASE_URL,
  uploadErrorMessage,
  uploadImage,
  warmUpApi,
} from "@/app/lib/api";

const STEPS = [
  { id: 1, label: "Upload" },
  { id: 2, label: "Operation" },
  { id: 3, label: "Finish" },
];

const FORMAT_OPTIONS = [
  { value: "", label: "Keep" },
  { value: "jpg", label: "JPG" },
  { value: "png", label: "PNG" },
  { value: "webp", label: "WebP" },
  { value: "avif", label: "AVIF" },
];

const QUALITY_OPTIONS = ["auto", "100", "90", "80", "70"];

const emptyTransformations = {
  format: "",
  quality: "auto",
  width: "",
  height: "",
  crop: "fill",
  enhance: false,
  brightness: 0,
  contrast: 0,
  saturation: 0,
  blur: 0,
  sharpen: 0,
};

const EditorSection = () => {
  // Step + image state
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [transformedImage, setTransformedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [selectedOperation, setSelectedOperation] = useState(null);
  const [transformations, setTransformations] = useState(emptyTransformations);

  // Wake the free backend while the visitor is still reading the hero.
  useEffect(() => {
    warmUpApi();
  }, []);

  // Step 1 — upload
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLoading(true);
    setUploadStatus(null);

    try {
      const data = await uploadImage(file, {
        onRetry: (attempt, stage) =>
          setUploadStatus(
            stage === "server"
              ? `Waking the image server — retry ${attempt} of 3…`
              : `Retrying upload — attempt ${attempt} of 3…`,
          ),
      });

      setUploadedImage(data);
      setCurrentStep(2);
    } catch (error) {
      console.error("Upload error:", error);
      alert(uploadErrorMessage(error));
    } finally {
      setUploadStatus(null);
      setLoading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png", ".webp", ".gif"],
    },
    multiple: false,
  });

  // Step 2 — one-click operations
  async function handleOptimize() {
    if (!uploadedImage) return;

    setLoading(true);
    setSelectedOperation("optimize");

    try {
      const response = await axios.post(
        `${API_BASE_URL}/optimize`,
        { public_id: uploadedImage.public_id },
        { timeout: 60000 },
      );

      setTransformedImage(response.data);
      setCurrentStep(3);
    } catch (error) {
      console.error("Optimize error:", error);
      alert("Failed to optimize image");
    } finally {
      setLoading(false);
    }
  }

  async function handleRemoveBackground() {
    if (!uploadedImage) return;

    setLoading(true);
    setSelectedOperation("remove-bg");

    try {
      const response = await axios.post(
        `${API_BASE_URL}/remove-background`,
        { public_id: uploadedImage.public_id },
        { timeout: 60000 },
      );

      setTransformedImage(response.data);
      setCurrentStep(3);
    } catch (error) {
      console.error("Background removal error:", error);
      alert("Failed to remove background");
    } finally {
      setLoading(false);
    }
  }

  // Step 3 — custom transform
  const handleTransform = async () => {
    if (!uploadedImage) return;

    setLoading(true);
    try {
      const response = await axios.post(
        `${API_BASE_URL}/transform`,
        {
          public_id: uploadedImage.public_id,
          transformations,
        },
        { timeout: 60000 },
      );

      setTransformedImage(response.data);
    } catch (error) {
      console.error("Transform error:", error);
      alert("Failed to transform image");
    } finally {
      setLoading(false);
    }
  };

  // Download
  const downloadImage = async (url, filename) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Download error:", error);
    }
  };

  // Reset
  const resetEditor = () => {
    setCurrentStep(1);
    setUploadedImage(null);
    setTransformedImage(null);
    setSelectedOperation(null);
    setTransformations(emptyTransformations);
  };

  const operations = [
    {
      id: "optimize",
      title: "Auto optimise",
      description:
        "Find the smallest file that still looks right on screen. Best for photos and hero images.",
      icon: Zap,
      accent: "text-lime border-lime/20 bg-lime/[0.08]",
      action: handleOptimize,
    },
    {
      id: "remove-bg",
      title: "Remove background",
      description:
        "Cut the subject out cleanly and keep transparency in PNG or WebP.",
      icon: Wand2,
      accent: "text-cyan border-cyan/20 bg-cyan/[0.08]",
      action: handleRemoveBackground,
    },
    {
      id: "transform",
      title: "Custom transform",
      description:
        "Choose a format, quality and exact dimensions, then apply them in one pass.",
      icon: Settings2,
      accent: "text-[#ffb08a] border-[#ffb08a]/20 bg-[#ffb08a]/[0.08]",
      action: () => {
        setSelectedOperation("transform");
        setCurrentStep(3);
      },
    },
  ];

  const transformedUrl =
    transformedImage?.transformed_url ||
    transformedImage?.optimized_url ||
    transformedImage?.bg_removed_url;

  const simpleResultUrl =
    transformedImage?.optimized_url || transformedImage?.bg_removed_url;

  const resultLabel =
    selectedOperation === "optimize"
      ? "Optimised"
      : selectedOperation === "remove-bg"
        ? "Background removed"
        : "Transformed";

  return (
    <section
      id="editor"
      className="relative scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge className="gap-2">
              <span className="size-1 rounded-full bg-lime" />
              The studio
            </Badge>
            <h2 className="mt-5 max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
              Upload once.
              <span className="block text-white/35">
                Leave with the{" "}
                <span className="font-display font-normal italic text-lime">right file.</span>
              </span>
            </h2>
          </div>
          <p className="max-w-[37ch] text-[13.5px] leading-relaxed text-muted lg:pb-2">
            Three steps, no account, no settings you did not ask for. Your
            original is never overwritten — only the new file is yours to keep.
          </p>
        </div>

        <StepIndicator currentStep={currentStep} />

        <AnimatePresence mode="wait">
          {/* ---------------------------------------------------------- */}
          {/* Step 1 — upload                                            */}
          {/* ---------------------------------------------------------- */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="overflow-hidden rounded-[30px] border border-line bg-surface/95 shadow-[0_40px_110px_-60px_rgba(0,0,0,1)]">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="flex gap-1.5">
                      <span className="size-2 rounded-full bg-white/15" />
                      <span className="size-2 rounded-full bg-white/10" />
                      <span className="size-2 rounded-full bg-white/[0.07]" />
                    </span>
                    <span className="ml-2 font-mono text-[9px] tracking-[0.04em] text-white/30">
                      studio / upload
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-white/20">
                    01 / 03
                  </span>
                </div>

                <div className="grid lg:grid-cols-5">
                  <div className="border-b border-white/[0.06] p-6 sm:p-8 lg:col-span-2 lg:border-b-0 lg:border-r">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-lime/70">
                      Step one
                    </p>
                    <h3 className="mt-4 text-[clamp(1.5rem,3vw,2rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                      Start with the
                      <span className="font-display font-normal italic text-lime">
                        {" "}
                        file you have.
                      </span>
                    </h3>
                    <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
                      The studio reads the image, keeps its proportions and
                      gives it a private ID for the next step. Nothing is
                      published.
                    </p>

                    <ul className="mt-7 space-y-3">
                      {[
                        "JPG, PNG, WebP, AVIF or GIF",
                        "Up to 10 MB per image",
                        "Original left untouched",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-[11.5px] text-white/55"
                        >
                          <span className="grid size-4 shrink-0 place-items-center rounded-full border border-lime/25 bg-lime/[0.08]">
                            <Check className="size-2.5 text-lime" strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex items-center gap-2 border-t border-white/[0.06] pt-5 text-[10px] text-white/25">
                      <ShieldCheck className="size-3.5 text-lime/60" />
                      Transferred over HTTPS · files expire automatically
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <div className="p-3 sm:p-4">
                      <div
                        {...getRootProps()}
                        className={cn(
                          "group relative flex min-h-[340px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[22px] border border-dashed px-6 py-12 text-center outline-none transition-[border-color,background-color,transform] duration-300 sm:min-h-[420px]",
                          isDragActive
                            ? "scale-[1.01] border-lime bg-lime/[0.06]"
                            : "border-white/12 bg-black/20 hover:border-lime/40 hover:bg-white/[0.025]",
                        )}
                      >
                        <input {...getInputProps()} />
                        <div className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_60%_at_50%_50%,black,transparent)]" />

                        {loading ? (
                          <div className="relative z-10 flex flex-col items-center">
                            <div className="relative grid size-20 place-items-center">
                              <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-lime border-r-lime/40" />
                              <span className="absolute inset-2 animate-pulse rounded-full border border-lime/20" />
                              <Loader2 className="size-7 animate-spin text-lime" />
                            </div>
                            <p className="mt-6 text-[13px] font-semibold text-ink">
                              Reading your image…
                            </p>
                            <p className="mt-1.5 font-mono text-[9.5px] text-white/30">
                              {uploadStatus ||
                                "uploading and preparing the canvas"}
                            </p>
                          </div>
                        ) : (
                          <div className="relative z-10 flex flex-col items-center">
                            <motion.div
                              animate={isDragActive ? { scale: 1.08, y: -3 } : { scale: 1 }}
                              transition={{ duration: 0.25 }}
                              className="relative grid size-16 place-items-center rounded-2xl border border-lime/20 bg-lime/[0.07] text-lime shadow-[0_18px_50px_-24px_rgba(215,255,95,0.6)]"
                            >
                              <UploadCloud className="size-7" strokeWidth={1.6} />
                              <span className="pulse-ring absolute inset-0 rounded-2xl border border-lime/25" />
                            </motion.div>

                            <p className="mt-6 text-[clamp(1rem,2.4vw,1.25rem)] font-semibold tracking-[-0.02em] text-ink">
                              {isDragActive
                                ? "Let it go — we have it."
                                : "Drag an image into the studio"}
                            </p>
                            <p className="mt-2 text-[11.5px] text-white/35">
                              or click anywhere in this frame to choose a file
                            </p>

                            <span className="mt-6 inline-flex h-9 items-center gap-2 rounded-full bg-lime px-4 text-[11.5px] font-semibold text-[#0a0b06] shadow-[0_14px_38px_-16px_rgba(215,255,95,0.65)] transition-transform duration-300 group-hover:-translate-y-0.5">
                              Choose a file
                              <ArrowUpRight className="size-3.5" />
                            </span>

                            <p className="mt-5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/20">
                              JPG · PNG · WEBP · GIF — max 10 MB
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ---------------------------------------------------------- */}
          {/* Step 2 — operation                                         */}
          {/* ---------------------------------------------------------- */}
          {currentStep === 2 && uploadedImage && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 lg:grid-cols-12"
            >
              <Card className="overflow-hidden lg:col-span-5">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                    <ImageIcon className="size-3 text-lime" />
                    Source file
                  </span>
                  <Badge variant="muted" className="font-mono">
                    {uploadedImage.original?.format?.toUpperCase() || "IMG"}
                  </Badge>
                </div>

                <div className="p-3">
                  <div className="checkerboard relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-[18px] border border-white/[0.06] p-3 sm:min-h-[330px]">
                    <img
                      src={uploadedImage.url}
                      alt="Uploaded"
                      className="max-h-[380px] w-auto max-w-full rounded-lg object-contain shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)]"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-full border border-white/10 bg-black/65 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-white/60">
                      Original
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/[0.06] border-t border-white/[0.06]">
                  <Meta label="Size">
                    {(uploadedImage.original?.size / 1024).toFixed(2)} KB
                  </Meta>
                  <Meta label="Dimensions">
                    {uploadedImage.original?.width} ×{" "}
                    {uploadedImage.original?.height}
                  </Meta>
                  <Meta label="Format">
                    {uploadedImage.original?.format?.toUpperCase()}
                  </Meta>
                </div>
              </Card>

              <div className="space-y-4 lg:col-span-7">
                <Card className="p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-lime/70">
                        Step two
                      </p>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-ink">
                        What should happen to it?
                      </h3>
                    </div>
                    <span className="hidden font-mono text-[9px] text-white/20 sm:block">
                      02 / 03
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {operations.map((operation) => {
                      const Icon = operation.icon;
                      const busy =
                        loading && selectedOperation === operation.id;

                      return (
                        <button
                          key={operation.id}
                          type="button"
                          onClick={operation.action}
                          disabled={loading}
                          className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5 text-left outline-none transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.04] focus-visible:border-lime/40 focus-visible:ring-2 focus-visible:ring-lime/20 disabled:cursor-wait disabled:opacity-70 sm:p-4"
                        >
                          <span
                            className={cn(
                              "grid size-11 shrink-0 place-items-center rounded-xl border",
                              operation.accent,
                            )}
                          >
                            {busy ? (
                              <Loader2 className="size-5 animate-spin" />
                            ) : (
                              <Icon className="size-5" strokeWidth={1.8} />
                            )}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="block text-[13.5px] font-semibold text-ink">
                              {operation.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] leading-relaxed text-white/40">
                              {operation.description}
                            </span>
                          </span>

                          <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/[0.07] text-white/30 transition-colors duration-300 group-hover:border-lime/30 group-hover:text-lime">
                            {busy ? (
                              <Loader2 className="size-3.5 animate-spin" />
                            ) : (
                              <ArrowUpRight className="size-3.5" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </Card>

                <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                  <Button variant="subtle" onClick={() => setCurrentStep(1)}>
                    <ArrowLeft className="size-4" />
                    Upload a different image
                  </Button>
                  <span className="flex items-center gap-1.5 text-[10px] text-white/25">
                    <Sparkles className="size-3 text-lime/60" />
                    One operation is applied per pass
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {/* ---------------------------------------------------------- */}
          {/* Step 3 — preview / transform                               */}
          {/* ---------------------------------------------------------- */}
          {currentStep === 3 && uploadedImage && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {selectedOperation === "transform" ? (
                <div className="grid gap-4 xl:grid-cols-12">
                  <Card className="h-fit p-5 xl:col-span-4 xl:sticky xl:top-24">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        <Settings2 className="size-3 text-lime" />
                        Transform settings
                      </span>
                      <span className="font-mono text-[9px] text-white/20">
                        03 / 03
                      </span>
                    </div>

                    <div className="mt-6 space-y-5">
                      <div>
                        <FieldLabel>Format</FieldLabel>
                        <div className="grid grid-cols-5 gap-1 rounded-xl border border-white/[0.07] bg-black/25 p-1">
                          {FORMAT_OPTIONS.map((option) => (
                            <button
                              key={option.value || "keep"}
                              type="button"
                              onClick={() =>
                                setTransformations((prev) => ({
                                  ...prev,
                                  format: option.value,
                                }))
                              }
                              className={cn(
                                "rounded-lg py-2 text-[10px] font-semibold transition-colors duration-200",
                                transformations.format === option.value
                                  ? "bg-lime text-[#0a0b06]"
                                  : "text-white/35 hover:bg-white/[0.05] hover:text-white/70",
                              )}
                            >
                              {option.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <FieldLabel>Quality</FieldLabel>
                        <div className="relative">
                          <select
                            value={transformations.quality}
                            onChange={(event) =>
                              setTransformations((prev) => ({
                                ...prev,
                                quality: event.target.value,
                              }))
                            }
                            className="h-11 w-full appearance-none rounded-xl border border-white/10 bg-black/25 px-3.5 text-[13px] text-ink outline-none transition-colors hover:border-white/20 focus:border-lime/45 focus:ring-[3px] focus:ring-lime/10"
                          >
                            {QUALITY_OPTIONS.map((value) => (
                              <option
                                key={value}
                                value={value}
                                className="bg-[#15181a] text-ink"
                              >
                                {value === "auto" ? "Auto (recommended)" : `${value}%`}
                              </option>
                            ))}
                          </select>
                          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[9px] text-white/25">
                            ▾
                          </span>
                        </div>
                      </div>

                      <div>
                        <FieldLabel>Dimensions</FieldLabel>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="relative">
                            <Input
                              type="text"
                              inputMode="numeric"
                              placeholder="Width"
                              value={transformations.width}
                              onChange={(event) => {
                                const value = event.target.value.replace(/\D/g, "");
                                setTransformations((prev) => ({
                                  ...prev,
                                  width: value,
                                }));
                              }}
                              className="pr-7"
                            />
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[8px] text-white/25">
                              px
                            </span>
                          </div>
                          <div className="relative">
                            <Input
                              type="text"
                              inputMode="numeric"
                              placeholder="Height"
                              value={transformations.height}
                              onChange={(event) => {
                                const value = event.target.value.replace(/\D/g, "");
                                setTransformations((prev) => ({
                                  ...prev,
                                  height: value,
                                }));
                              }}
                              className="pr-7"
                            />
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[8px] text-white/25">
                              px
                            </span>
                          </div>
                        </div>
                        <p className="mt-2 text-[9.5px] leading-relaxed text-white/25">
                          Leave a field empty to keep the original dimension.
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3">
                        <div>
                          <p className="text-[11.5px] font-medium text-ink">
                            Auto enhance
                          </p>
                          <p className="mt-0.5 text-[9.5px] text-white/30">
                            A subtle lift to colour and contrast
                          </p>
                        </div>
                        <Switch
                          checked={transformations.enhance}
                          onCheckedChange={(checked) =>
                            setTransformations((prev) => ({
                              ...prev,
                              enhance: checked,
                            }))
                          }
                          label="Auto enhance"
                        />
                      </div>
                    </div>

                    <Button
                      onClick={handleTransform}
                      disabled={loading}
                      className="mt-6 w-full"
                    >
                      {loading ? (
                        <Loader2 className="size-4 animate-spin" />
                      ) : (
                        <Play className="size-4" />
                      )}
                      {loading ? "Applying…" : "Apply transform"}
                    </Button>
                  </Card>

                  <Card className="p-3 sm:p-4 xl:col-span-8">
                    <div className="flex items-center justify-between px-1 pb-3">
                      <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        <ImagePlay className="size-3 text-lime" />
                        Compare
                      </span>
                      <span className="font-mono text-[9px] text-white/20">
                        {transformations.width || uploadedImage.original?.width} ×{" "}
                        {transformations.height || uploadedImage.original?.height}
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <ImagePanel
                        label="Original"
                        meta={uploadedImage.original?.format?.toUpperCase()}
                      >
                        <img
                          src={uploadedImage.url}
                          alt="Original"
                          className="max-h-[420px] w-auto max-w-full rounded-lg object-contain"
                        />
                      </ImagePanel>

                      <ImagePanel
                        label={resultLabel}
                        meta={
                          transformedImage
                            ? transformations.format?.toUpperCase() || "READY"
                            : "WAITING"
                        }
                        action={
                          transformedImage ? (
                            <button
                              type="button"
                              onClick={() =>
                                downloadImage(
                                  transformedUrl,
                                  "transformed-image",
                                )
                              }
                              aria-label="Download transformed image"
                              className="grid size-7 cursor-pointer place-items-center rounded-full border border-lime/25 bg-lime/10 text-lime transition-colors hover:bg-lime/20"
                            >
                              <Download className="size-3.5" />
                            </button>
                          ) : null
                        }
                        checkerboard
                      >
                        {transformedImage ? (
                          <motion.img
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            src={transformedUrl}
                            alt="Transformed"
                            className="max-h-[420px] w-auto max-w-full rounded-lg object-contain"
                          />
                        ) : (
                          <EmptyPreview
                            icon={Settings2}
                            title="Your preview lands here"
                            copy="Set the format, quality and size, then apply the transform."
                          />
                        )}
                      </ImagePanel>
                    </div>
                  </Card>
                </div>
              ) : (
                <div className="mx-auto max-w-5xl">
                  <Card className="p-3 sm:p-4">
                    <div className="flex items-center justify-between px-1 pb-3">
                      <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
                        <ImagePlay className="size-3 text-lime" />
                        {selectedOperation === "optimize"
                          ? "Optimisation complete"
                          : "Background removed"}
                      </span>
                      <Badge variant="muted" className="font-mono">
                        03 / 03
                      </Badge>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <ImagePanel
                        label="Original"
                        meta={uploadedImage.original?.format?.toUpperCase()}
                      >
                        <img
                          src={uploadedImage.url}
                          alt="Original"
                          className="max-h-[460px] w-auto max-w-full rounded-lg object-contain"
                        />
                      </ImagePanel>

                      <ImagePanel
                        label={resultLabel}
                        meta={simpleResultUrl ? "READY" : "PROCESSING"}
                        checkerboard
                        action={
                          transformedImage ? (
                            <Button
                              size="sm"
                              onClick={() =>
                                downloadImage(
                                  simpleResultUrl,
                                  `${selectedOperation}-image`,
                                )
                              }
                            >
                              <Download className="size-3.5" />
                              Download
                            </Button>
                          ) : null
                        }
                      >
                        {transformedImage ? (
                          <motion.img
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            src={simpleResultUrl}
                            alt="Processed"
                            className="max-h-[460px] w-auto max-w-full rounded-lg object-contain"
                          />
                        ) : (
                          <div className="flex flex-col items-center py-10">
                            <Loader2 className="size-7 animate-spin text-lime" />
                            <p className="mt-4 text-[12px] text-white/45">
                              Processing your image…
                            </p>
                          </div>
                        )}
                      </ImagePanel>
                    </div>
                  </Card>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Button variant="subtle" onClick={() => setCurrentStep(2)}>
                  <ArrowLeft className="size-4" />
                  Back to operations
                </Button>

                <div className="flex items-center gap-2">
                  {transformedImage ? (
                    <span className="hidden items-center gap-1.5 text-[10px] text-white/25 sm:flex">
                      <CheckCircle2 className="size-3.5 text-lime/70" />
                      Ready to download
                    </span>
                  ) : null}
                  <Button variant="outline" onClick={resetEditor}>
                    <RefreshCw className="size-4" />
                    Start over
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

function StepIndicator({ currentStep }) {
  return (
    <div className="mx-auto mb-8 flex max-w-md items-center sm:mb-10">
      {STEPS.map((step, index) => {
        const complete = currentStep > step.id;
        const active = currentStep >= step.id;

        return (
          <React.Fragment key={step.id}>
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full border font-mono text-[11px] transition-colors duration-300",
                  complete
                    ? "border-lime bg-lime text-[#0a0b06]"
                    : active
                      ? "border-lime/45 bg-lime/10 text-lime"
                      : "border-white/10 bg-white/[0.02] text-white/25",
                )}
              >
                {complete ? (
                  <Check className="size-3.5" strokeWidth={3} />
                ) : (
                  `0${step.id}`
                )}
              </span>
              <span
                className={cn(
                  "hidden text-[11px] font-medium transition-colors duration-300 sm:block",
                  active ? "text-ink" : "text-white/25",
                )}
              >
                {step.label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <span className="relative mx-3 h-px flex-1 overflow-hidden rounded-full bg-white/[0.08]">
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 rounded-full bg-lime transition-[width] duration-500",
                    currentStep > step.id ? "w-full" : "w-0",
                  )}
                />
              </span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

function FieldLabel({ children }) {
  return (
    <p className="mb-2 text-[10.5px] font-medium uppercase tracking-[0.12em] text-white/45">
      {children}
    </p>
  );
}

function Meta({ label, children }) {
  return (
    <div className="px-3 py-3 text-center">
      <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/25">
        {label}
      </p>
      <p className="mt-1 truncate text-[10.5px] font-semibold text-white/70">
        {children}
      </p>
    </div>
  );
}

function ImagePanel({
  label,
  meta,
  action,
  checkerboard = false,
  children,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-black/20">
      <div className="flex h-10 items-center justify-between gap-2 border-b border-white/[0.06] px-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
          {label}
        </span>
        <span className="flex items-center gap-2">
          <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-white/20">
            {meta}
          </span>
          {action}
        </span>
      </div>
      <div
        className={cn(
          "flex min-h-[240px] items-center justify-center p-3 sm:min-h-[300px]",
          checkerboard && "checkerboard",
        )}
      >
        {children}
      </div>
    </div>
  );
}

function EmptyPreview({ icon: Icon, title, copy }) {
  return (
    <div className="px-4 py-10 text-center">
      <span className="mx-auto grid size-11 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-white/25">
        <Icon className="size-5" />
      </span>
      <p className="mt-4 text-[12px] font-medium text-white/55">{title}</p>
      <p className="mx-auto mt-1.5 max-w-[24ch] text-[10px] leading-relaxed text-white/25">
        {copy}
      </p>
    </div>
  );
}

export default EditorSection;
