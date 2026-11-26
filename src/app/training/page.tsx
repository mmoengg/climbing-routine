import ExerciseCard from "@/components/ExerciseCard";
import { byCategory } from "@/data/exercises";

export default function TrainingPage() {
  const list = byCategory("training");
  return (
    <div>
      <h1 className="text-2xl font-bold leading-tight">트레이닝용</h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        근력·지구력 강화용 {list.length}개예요. 7개 게시물은 세트·횟수가 적혀 있지 않아요.
      </p>
      <div className="mt-6 space-y-4">
        {list.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>
      <p className="mt-6 text-xs leading-relaxed text-stone-400">
        #16은 어깨 충돌증후군 재활 운동이라 통증이 있으면 무리하지 말고 단계적으로 하세요.
        #14 다이노 드릴은 볼더링 벽이 필요해요.
      </p>
    </div>
  );
}
