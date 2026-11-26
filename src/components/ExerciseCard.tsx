import type { Exercise } from "@/data/exercises";

function Badge({ children, tone }: { children: string; tone: "amber" | "rose" | "sky" | "stone" }) {
  const tones = {
    amber: "bg-amber-100 text-amber-800",
    rose: "bg-rose-100 text-rose-800",
    sky: "bg-sky-100 text-sky-800",
    stone: "bg-stone-200 text-stone-700",
  } as const;
  return (
    <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  );
}

export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-stone-400">{exercise.id}</p>
          <h3 className="mt-1 text-lg font-bold leading-snug text-stone-900">{exercise.title}</h3>
          <p className="mt-0.5 text-sm text-stone-500">{exercise.author}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {exercise.bodyParts.map((part) => (
          <Badge key={part} tone="stone">
            {part}
          </Badge>
        ))}
        {exercise.needsPartner && <Badge tone="amber">파트너 필요</Badge>}
        {exercise.needsWall && <Badge tone="amber">벽 필요</Badge>}
        {exercise.rehab && <Badge tone="rose">재활 주의</Badge>}
        {exercise.generalFitness && <Badge tone="sky">클라이밍 전용 아님</Badge>}
      </div>

      {exercise.setsReps && (
        <p className="mt-3 text-sm font-medium text-stone-700">{exercise.setsReps}</p>
      )}

      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-stone-700">
        {exercise.steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      {exercise.notes && exercise.notes.length > 0 && (
        <ul className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-sm text-stone-500">
          {exercise.notes.map((note, i) => (
            <li key={i}>· {note}</li>
          ))}
        </ul>
      )}

      <a
        href={exercise.source}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block text-sm font-medium text-amber-700 underline underline-offset-2 hover:text-amber-900"
      >
        원본 게시물 보기 ↗
      </a>
    </article>
  );
}
