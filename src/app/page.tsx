"use client";

import * as React from "react";

import { useSpeedTest } from "@/hooks/use-speed-test";
import { SpeedTestHeader } from "@/components/speed-test/header";
import { SpeedTestHero } from "@/components/speed-test/hero";
import { MetricCards } from "@/components/speed-test/metric-cards";
import { QualityAnalysis } from "@/components/speed-test/quality-analysis";
import { DashboardPanel } from "@/components/speed-test/dashboard-panel";
import { HistoryPanel } from "@/components/speed-test/history-panel";

export default function Home() {
  const { status, progress, metrics, history, handleStart } = useSpeedTest();

  return (
    <div className="app-shell">
      <div className="absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-chart-2/30 blur-3xl" />

      <div className="relative z-10">
        <SpeedTestHeader />

        <main className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-16 pt-12 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-8">
            <SpeedTestHero status={status} onStart={handleStart} />
            <MetricCards metrics={metrics} status={status} />
            <QualityAnalysis status={status} progress={progress} />
          </section>

          <section className="space-y-6">
            <DashboardPanel status={status} />
            <HistoryPanel history={history} />
          </section>
        </main>
      </div>
    </div>
  );
}
