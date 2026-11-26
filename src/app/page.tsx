import Link from "next/link";
import RoutineChecklist from "@/components/RoutineChecklist";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold leading-tight">오늘의 매일 루틴</h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        순서대로 하면 돼요. 통증이 있는 날은 무리하지 말고 가벼운 단계만 하세요.
        체크 상태는 오늘 날짜 기준으로 저장돼요.
      </p>

      <div className="mt-6">
        <RoutineChecklist />
      </div>

      <section className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <h2 className="font-bold">주의할 점</h2>
        <ul className="mt-2 space-y-1">
          <li>· 정적 스트레칭은 매일 루틴에서 빼고 쿨다운·휴식일에 하세요.</li>
          <li>· #16 어깨 외회전 재활은 통증 있을 때만 단계적으로, 매일 루틴이 아니에요.</li>
          <li>· #11의 5번 동작은 파트너가 필요해요.</li>
        </ul>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-3">
        <Link
          href="/warmup"
          className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm hover:border-amber-300"
        >
          <p className="text-lg font-bold">워밍업 →</p>
          <p className="mt-1 text-sm text-stone-500">클라이밍 전 몸 풀기 8개</p>
        </Link>
        <Link
          href="/training"
          className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm hover:border-amber-300"
        >
          <p className="text-lg font-bold">트레이닝 →</p>
          <p className="mt-1 text-sm text-stone-500">근력·지구력 강화 9개</p>
        </Link>
      </section>
    </div>
  );
}
