import ExerciseCard from "@/components/ExerciseCard";
import { byCategory } from "@/data/exercises";

export default function WarmupPage() {
  const list = byCategory("warmup");
  return (
    <div>
      <h1 className="text-2xl font-bold leading-tight">워밍업용</h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        클라이밍 전 몸 풀기용 {list.length}개예요. 가벼운 모빌리티 위주라 매일 해도 좋아요.
      </p>
      <div className="mt-6 space-y-4">
        {list.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-stone-400">
        #6(Ella Mills) 게시물은 캡션이 없고 내용을 확인할 수 없어 정리에서 제외했어요.
      </p>
    </div>
  );
}
