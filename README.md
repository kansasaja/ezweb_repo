# (주)이지웹 홈페이지

(주)이지웹의 정보통신공사 및 하드웨어 구축 회사 홈페이지입니다.

## 사이트 정보

- 회사명: `(주)이지웹`
- 대표: `오시호`
- 대표전화: `051-937-0030`
- 휴대전화: `010-6655-3034`
- 이메일: `shoh@ezeb.co.kr`
- 주소: `부산 연제구 거제대로 146, 2층 (거제동)`

## 개발

이 저장소는 `Next.js` 기반이며, 현재는 다음 두 가지 실행 경로를 함께 지원합니다.

- `Sites` 배포용 빌드
- `Vercel` 배포용 `Next.js` 빌드

### 실행

```bash
npm ci
npm run build
npm run vercel:build
```

### 주요 파일

- [app/page.tsx](./app/page.tsx): 홈페이지 본문
- [app/globals.css](./app/globals.css): 전역 스타일과 폰트
- [vercel.json](./vercel.json): Vercel 빌드 설정
- [VERCEL-DEPLOY.md](./VERCEL-DEPLOY.md): Vercel 및 Ncloud DNS 연결 메모

## 배포 메모

- `Sites` 배포는 현재 별도 프로덕션 URL로 운영 중입니다.
- `Vercel`에 올릴 때는 `npm run vercel:build`를 사용하세요.
