"use client";

import { AppData } from "@/types";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Sparkles } from "lucide-react";
import { useMemo } from "react";

export function SmartAnalysis({ data }: { data: AppData }) {
    const insights = useMemo(() => {
        const tips: string[] = [];

        // 1. Analyze Weight
        if (data.biometrics.length >= 2) {
            const sorted = [...data.biometrics].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
            const current = sorted[0].weight;
            const previous = sorted[1].weight;
            const diff = current - previous;

            if (diff < 0) tips.push(`Great job! You lost ${Math.abs(diff).toFixed(1)}kg since last weigh-in.`);
            else if (diff > 0) tips.push(`Weight slightly up by ${diff.toFixed(1)}kg. Check your hydration and salt intake.`);
            else tips.push("Weight is stable. Consistency is key!");
        } else {
            tips.push("Log your weight regularly to track trends.");
        }

        // 2. Analyze Activity
        const recentWorkouts = data.exercises.slice(0, 5);
        if (recentWorkouts.length > 0) {
            const highIntensity = recentWorkouts.filter(w => w.intensity === 'High').length;
            if (highIntensity > 2) tips.push("You're crushing high-intensity workouts! Make sure to take rest days.");
            else tips.push("Try adding a High Intensity interval to boost metabolism.");
        } else {
            tips.push("No recent workouts found. A 15-min walk is a great start!");
        }

        // 3. Diet
        const today = new Date().toISOString().split('T')[0];
        const todaysDiet = data.diet.find(d => d.date === today);
        if (todaysDiet && todaysDiet.calories < 1200) {
            tips.push("Calorie intake seems low today. Ensure you are fueling your body.");
        }

        return tips;
    }, [data]);

    return (
        <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
                <Sparkles className="w-5 h-5 text-accent" />
                <CardTitle className="text-lg text-accent">Smart Insights</CardTitle>
            </CardHeader>
            <div className="space-y-3 px-6 pb-6">
                {insights.map((tip, i) => (
                    <div key={i} className="bg-white/60 p-3 rounded-lg text-sm text-foreground/80 shadow-sm flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        {tip}
                    </div>
                ))}
                {insights.length === 0 && <div className="text-muted-foreground text-sm">Start logging to unlock insights!</div>}
            </div>
        </Card>
    );
}
