"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { dailyRoutine, exerciseById } from "@/data/exercises";

/** 오늘 날짜 키 (YYYY-MM-DD, 로컬 시간 기준) */
function todayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `climbing-routine-${y}-${m}-${d}`;
}

export default function RoutineChecklist() {
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [loaded, setLoaded] = useState(false);

  // 날짜가 바뀌면 체크가 초기화되도록 날짜별 키로 저장
  useEffect(() => {
    try {
      const raw = localStorage.getItem(todayKey());
      if (raw) setChecked(new Set(JSON.parse(raw) as number[]));
    } catch {
      // 저장된 값이 깨졌으면 무시하고 새로 시작
    }
    setLoaded(true);
  }, []);

  const toggle = (order: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(order)) next.delete(order);
      else next.add(order);
      try {
        localStorage.setItem(todayKey(), JSON.stringify([...next]));
      } catch {
        // 저장 실패해도 화면 체크는 유지
      }
      return next;
    });
  };

  const totalMinutes = dailyRoutine.reduce((sum, s) => sum + s.minutes, 0);
  const done = checked.size;
  const total = dailyRoutine.length;
  const allDone = done === total;

  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <p className="text-sm text-stone-500">
          약 {totalMinutes}분 · 코어 빼면 약 {totalMinutes - 5}분 · 맨몸 위주
        </p>
        <p className="text-sm font-semibold text-stone-700">
          {done}/{total} 완료
        </p>
      </div>

      <div
        className="mb-6 h-2 overflow-hidden rounded-full bg-stone-200"
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-amber-500 transition-all"
          style={{ width: `${(done / total) * 100}%` }}
        />
      </div>

      {allDone && (
        <p className="mb-6 rounded-xl bg-amber-100 px-4 py-3 text-sm font-medium text-amber-900">
          오늘 루틴 완료! 고생했어요.
        </p>
      )}

      <ol className="space-y-3">
        {dailyRoutine.map((step) => {
          const exercise = exerciseById(step.exerciseId);
          const isChecked = checked.has(step.order);
          return (
            <li
              key={step.order}
              className={`rounded-2xl border p-4 transition-colors sm:p-5 ${
                isChecked
                  ? "border-amber-300 bg-amber-50"
                  : "border-stone-200 bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  onClick={() => toggle(step.order)}
                  aria-pressed={isChecked}
                  aria-label={`${step.order}번 단계 완료 표시`}
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 text-base font-bold transition-colors ${
                    isChecked
                      ? "border-amber-500 bg-amber-500 text-white"
                      : "border-stone-300 bg-white text-transparent hover:border-amber-400"
                  }`}
                >
                  ✓
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-xs font-semibold text-stone-400">
                      {step.order}단계 · 약 {step.minutes}분
                    </span>
                    {step.optional && (
                      <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-600">
                        시간 없으면 생략 가능
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-1 font-semibold leading-snug ${
                      isChecked ? "text-stone-400 line-through" : "text-stone-900"
                    }`}
                  >
                    {step.label}
                  </p>
                  {exercise && (
                    <details className="mt-2 text-sm text-stone-600">
                      <summary className="cursor-pointer font-medium text-stone-500 hover:text-stone-700">
                        동작 자세히 보기
                      </summary>
                      <ol className="mt-2 list-decimal space-y-1 pl-5 leading-relaxed">
                        {exercise.steps.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ol>
                      {exercise.setsReps && (
                        <p className="mt-2 font-medium text-stone-700">{exercise.setsReps}</p>
                      )}
                      <Link
                        href={
                          exercise.categories.includes("warmup")
                            ? "/warmup"
                            : "/training"
                        }
                        className="mt-2 inline-block font-medium text-amber-700 underline underline-offset-2"
                      >
                        {exercise.title} —{" "}
                        {exercise.categories.includes("warmup")
                          ? "워밍업"
                          : "트레이닝"}{" "}
                        목록에서 보기
                      </Link>
                    </details>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {!loaded && <p className="mt-4 text-xs text-stone-400">체크 상태를 불러오는 중…</p>}
    </div>
  );
}
