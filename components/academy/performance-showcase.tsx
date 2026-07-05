"use client";

import { useState } from "react";
import {
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { demoStudent } from "@/data/misc";
import { GeoAvatar } from "@/components/illustrations/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const tooltipStyle = {
  backgroundColor: "var(--coal)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: "10px",
  color: "var(--cream)",
  fontSize: "12px",
};

/**
 * Sample performance-tracking panel: a demo student's skill radar and
 * six-month rating/attendance trend, as a member would see in the app.
 */
export function PerformanceShowcase() {
  const [tab, setTab] = useState("skills");
  const s = demoStudent;
  const ratingGain = s.progress[s.progress.length - 1].rating - s.progress[0].rating;

  return (
    <div className="glass-dark overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/8 px-6 py-5">
        <div className="flex items-center gap-4">
          <GeoAvatar spec={s.avatar} className="h-14 w-14" showInitials={false} />
          <div>
            <p className="font-display text-2xl tracking-wide text-cream">{s.name}</p>
            <p className="text-xs text-cream/50">
              Spin Lab batch · joined {s.joinedOn} · {s.attendanceRate}% attendance
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="red">{s.level}</Badge>
          <Badge tone="green">
            <TrendingUp className="h-3 w-3" aria-hidden /> +{ratingGain} rating in 6 months
          </Badge>
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab} className="p-6">
        <TabsList>
          <TabsTrigger value="skills">Skill radar</TabsTrigger>
          <TabsTrigger value="progress">Rating trend</TabsTrigger>
        </TabsList>

        <TabsContent value="skills">
          <div className="h-[320px] w-full" aria-label="Skill radar chart for demo student">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={s.skills} outerRadius="78%">
                <PolarGrid stroke="rgba(255,255,255,0.12)" />
                <PolarAngleAxis dataKey="skill" tick={{ fill: "rgba(248,246,242,0.65)", fontSize: 12 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name="Skill score"
                  dataKey="score"
                  stroke="var(--brand)"
                  fill="var(--brand)"
                  fillOpacity={0.32}
                  strokeWidth={2}
                  isAnimationActive
                />
                <Tooltip contentStyle={tooltipStyle} cursor={false} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-center text-xs text-cream/40">
            Coaches score six core skills at every monthly assessment.
          </p>
        </TabsContent>

        <TabsContent value="progress">
          <div className="h-[320px] w-full" aria-label="Six month rating trend chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={s.progress} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                <XAxis dataKey="month" tick={{ fill: "rgba(248,246,242,0.55)", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={["dataMin - 60", "dataMax + 60"]}
                  tick={{ fill: "rgba(248,246,242,0.55)", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="rating"
                  name="Club rating"
                  stroke="var(--brand)"
                  strokeWidth={3}
                  dot={{ fill: "var(--brand)", r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  name="Attendance %"
                  stroke="var(--wood-light)"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-center text-xs text-cream/40">
            Solid line: internal club rating. Dashed: monthly attendance.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
