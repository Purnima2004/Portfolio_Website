import type { Project } from "../data/portfolio";
import {
  Camera,
  FileText,
  Layers,
  Mic,
  Network,
  Package,
  ScanFace,
  ShieldAlert,
  Sparkles,
  UserRound,
  Workflow,
} from "lucide-react";

const steps: Record<
  Project["visual"],
  { icon: typeof FileText; label: string }[]
> = {
  policypal: [
    { icon: FileText, label: "PDF" },
    { icon: Layers, label: "Chunks" },
    { icon: Network, label: "Embed" },
    { icon: Sparkles, label: "LLM" },
    { icon: FileText, label: "Answer" },
  ],
  catalyst: [
    { icon: FileText, label: "Resume" },
    { icon: Network, label: "Skill graph" },
    { icon: Sparkles, label: "Agents" },
    { icon: Layers, label: "Score 0–5" },
  ],
  voice: [
    { icon: Mic, label: "Speech" },
    { icon: Sparkles, label: "Intent" },
    { icon: Network, label: "Router" },
    { icon: Camera, label: "Agent" },
  ],
  sentinel: [
    { icon: Camera, label: "Camera" },
    { icon: Sparkles, label: "Gemini" },
    { icon: ShieldAlert, label: "Violation" },
    { icon: Layers, label: "Dashboard" },
  ],
  fake: [
    { icon: UserRound, label: "Profile" },
    { icon: Layers, label: "Features" },
    { icon: Network, label: "ANN" },
    { icon: ShieldAlert, label: "Fake / Real" },
  ],
  facekey: [
    { icon: Camera, label: "Face" },
    { icon: ScanFace, label: "Landmarks" },
    { icon: Network, label: "CNN" },
    { icon: ShieldAlert, label: "Auth" },
  ],
  automl: [
    { icon: FileText, label: "Data" },
    { icon: Workflow, label: "10+ models" },
    { icon: Sparkles, label: "Train" },
    { icon: Package, label: "Joblib" },
  ],
};

export default function ProjectVisual({ visual }: { visual: Project["visual"] }) {
  const pipeline = steps[visual];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-black/40 p-5 sm:p-8">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(182,0,168,0.16), transparent 42%), radial-gradient(circle at 80% 80%, rgba(190,76,0,0.14), transparent 46%)",
        }}
      />
      <ol className="relative flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {pipeline.map((step, i) => {
          const Icon = step.icon;
          return (
            <li key={step.label} className="flex items-center gap-3 sm:gap-4">
              <div className="flex min-w-[4.5rem] flex-col items-center gap-2">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-white/[0.04] text-ink-2">
                  <Icon size={18} aria-hidden />
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                  {step.label}
                </span>
              </div>
              {i < pipeline.length - 1 ? (
                <span className="hidden h-px w-6 bg-ink-2/30 sm:block" aria-hidden />
              ) : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
