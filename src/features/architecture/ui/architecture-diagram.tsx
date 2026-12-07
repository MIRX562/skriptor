"use client";

import { useMemo, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ALL_EDGES, ARCHITECTURE_STEPS, INITIAL_NODES } from "../const/flow-data";
import { CustomNode } from "./custom-node";
import { PacketEdge } from "./packet-edge";

export function ArchitectureDiagram() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeStep = ARCHITECTURE_STEPS[activeStepIndex];

  const nodeTypes = useMemo(
    () => ({
      custom: CustomNode,
    }),
    [],
  );
  const edgeTypes = useMemo(
    () => ({
      packet: PacketEdge,
    }),
    [],
  );

  const activeEdgeIds = activeStep.edges;
  const activeNodeIds = useMemo(() => {
    const nodeIds = new Set<string>();
    ALL_EDGES.forEach((edge) => {
      if (activeEdgeIds.includes(edge.id)) {
        nodeIds.add(edge.source);
        nodeIds.add(edge.target);
      }
    });
    return nodeIds;
  }, [activeEdgeIds]);

  const nodes = useMemo(
    () =>
      INITIAL_NODES.map((node) => ({
        ...node,
        data: {
          ...node.data,
          isActive: activeNodeIds.has(node.id),
        },
      })),
    [activeNodeIds],
  );

  const edges = useMemo(
    () =>
      ALL_EDGES.map((edge) => {
        const isActive = activeEdgeIds.includes(edge.id);
        return {
          ...edge,
          animated: isActive && !prefersReducedMotion,
          style: { opacity: isActive ? 1 : 0.3 },
          data: {
            ...edge.data,
            isActive,
          },
        };
      }),
    [activeEdgeIds, prefersReducedMotion],
  );

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Highlight a stage in the transcription flow"
        className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4"
      >
        {ARCHITECTURE_STEPS.map((step, index) => {
          const isActive = activeStepIndex === index;

          return (
            <button
              key={step.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveStepIndex(index)}
              className={cn(
                "min-h-12 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300",
                isActive
                  ? "border-teal-400/50 bg-teal-400/10 text-white"
                  : "border-white/10 bg-white/[0.03] text-white/55 hover:border-white/20 hover:bg-white/[0.06] hover:text-white",
              )}
            >
              <span className="mr-2 font-mono text-xs text-teal-300">
                0{index + 1}
              </span>
              <span className="font-semibold">{step.title}</span>
            </button>
          );
        })}
      </div>

      <div
        aria-live="polite"
        aria-atomic="true"
        className="flex flex-col gap-1 border-l-2 border-teal-400/60 py-1 pl-4 sm:flex-row sm:items-baseline sm:gap-4"
      >
        <h3 className="shrink-0 text-sm font-bold text-teal-200">
          {activeStep.title}
        </h3>
        <p className="max-w-4xl text-sm leading-relaxed text-white/55">
          {activeStep.description}
        </p>
      </div>

      <div
        role="group"
        aria-label="Interactive system architecture diagram"
        className="h-[min(70vh,720px)] min-h-[480px] w-full overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur-3xl"
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          fitView
          fitViewOptions={{ padding: 0.18 }}
          colorMode="dark"
          proOptions={{ hideAttribution: true }}
          minZoom={0.1}
          maxZoom={1.5}
          defaultEdgeOptions={{ type: "packet" }}
          zoomOnScroll={false}
          panOnScroll={false}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={20}
            size={1}
            color="rgba(255,255,255,0.07)"
          />
          <Controls className="!border-white/10 !bg-neutral-900 !fill-white" />
        </ReactFlow>
      </div>

      <details className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white/60">
        <summary className="cursor-pointer font-semibold text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300">
          Read the architecture as text
        </summary>
        <ol className="mt-3 flex flex-col gap-3 pl-5">
          {ARCHITECTURE_STEPS.map((step) => (
            <li key={step.id} className="pl-1 leading-relaxed">
              <span className="font-semibold text-teal-200">
                {step.title}:
              </span>{" "}
              {step.description}
            </li>
          ))}
        </ol>
      </details>
    </div>
  );
}
