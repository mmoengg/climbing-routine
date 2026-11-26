# climbing-routine

인스타그램 클라이밍 운동 게시물 18개를 정리한 웹앱이에요. 매일 루틴 체크리스트,
워밍업 목록, 트레이닝 목록을 볼 수 있어요.

## 기술 스택

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- 배포: Vercel

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인해요.

## 빌드

```bash
npm run build
npm start
```

## 페이지

- `/` — 오늘의 매일 루틴 (5단계 체크리스트, 날짜별 로컬 저장)
- `/warmup` — 워밍업용 8개
- `/training` — 트레이닝용 9개

## 데이터

운동 데이터는 `src/data/exercises.ts`에 있어요. 원본 정리는
`~/workspace/climbing-exercises/정리.md`, 매일 루틴은
`~/workspace/climbing-exercises/매일_루틴.md`에서 가져왔어요.

#6(Ella Mills) 게시물은 캡션이 없고 내용을 확인할 수 없어 제외했어요.

## 배포 (Vercel)

1. 이 레포를 GitHub에 푸시해요.
2. [Vercel](https://vercel.com/new)에서 GitHub 레포를 Import해요.
3. 프레임워크는 Next.js가 자동 감지돼요. 별도 설정 없이 Deploy하면 돼요.
