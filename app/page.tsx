const serviceCards = [
  {
    title: "정보통신공사",
    body: "사무실, 상가, 공장, 공공시설 환경에 맞춘 통신 인프라 시공과 현장 대응을 진행합니다.",
  },
  {
    title: "네트워크 구축",
    body: "운영 목적과 규모에 맞춰 스위치, 라우터, 케이블링, 장비 배치를 체계적으로 구성합니다.",
  },
  {
    title: "하드웨어 설치",
    body: "서버, 단말기, 주변기기까지 현장 사용성을 고려해 설치하고 안정적으로 연결합니다.",
  },
  {
    title: "유지보수",
    body: "구축 이후 점검과 장애 대응, 추가 공사와 교체 지원까지 이어지는 관리 서비스를 제공합니다.",
  },
  {
    title: "제품소개",
    body: "현장 조건과 예산에 맞는 장비 구성을 제안해 도입 전 검토 부담을 줄여드립니다.",
  },
  {
    title: "구축사례 대응",
    body: "업무 공간과 산업 현장에 적합한 시공 흐름을 기준으로 실무적인 구축 방향을 안내합니다.",
  },
];

const strengths = [
  "상담부터 시공 후 관리까지 한 흐름으로 진행",
  "정보통신공사와 장비 구축을 동시에 대응",
  "납기와 안정성을 함께 고려한 제안",
  "현장 중심의 빠른 커뮤니케이션",
];

const stats = [
  { value: "01", label: "현장 확인" },
  { value: "02", label: "구성 제안" },
  { value: "03", label: "시공 진행" },
  { value: "04", label: "사후 지원" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="hero-photo relative min-h-[720px] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(87,167,255,0.28),transparent_22%)]" />
        <div className="relative mx-auto flex min-h-[720px] max-w-7xl flex-col px-6 pb-14 pt-6 sm:px-10 lg:px-14">
          <header className="flex flex-col gap-5 text-white lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">
                EasyWeb Co., Ltd.
              </p>
              <p className="mt-2 text-2xl font-semibold">(주)이지웹</p>
            </div>

            <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/78">
              <a href="#company" className="transition hover:text-white">
                회사소개
              </a>
              <a href="#services" className="transition hover:text-white">
                사업소개
              </a>
              <a href="#strength" className="transition hover:text-white">
                경쟁력
              </a>
              <a href="#contact" className="transition hover:text-white">
                상담문의
              </a>
            </nav>
          </header>

          <div className="flex flex-1 items-center">
            <div className="max-w-3xl py-16 text-white sm:py-24">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-white/62">
                Reliable ICT Construction Partner
              </p>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
                정보통신공사와
                <br />
                하드웨어 구축의
                <br />
                기준을 세웁니다
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-white/78 sm:text-lg">
                (주)이지웹은 현장 중심의 정보통신공사와 하드웨어 구축을 수행하는
                기업입니다. 설계 검토부터 장비 구성, 시공, 설치, 사후 대응까지
                실무 흐름에 맞춰 안정적으로 지원합니다.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:0519370030"
                  className="rounded-sm bg-brand px-7 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#16629f]"
                >
                  대표전화 051-937-0030
                </a>
                <a
                  href="#contact"
                  className="rounded-sm border border-white/35 px-7 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  문의정보 보기
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="company" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14 lg:py-18">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
              Company
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              성공적인 구축은
              <br />
              현장 이해에서 시작됩니다.
            </h2>
          </div>
          <div className="space-y-5 text-sm leading-8 text-muted sm:text-base">
            <p>
              (주)이지웹은 정보통신공사 및 하드웨어 구축을 중심으로, 실제 현장에
              필요한 설비와 장비를 안정적으로 구성하는 데 집중하고 있습니다.
            </p>
            <p>
              단순한 장비 납품이 아니라 사용 목적, 공간 구조, 유지관리까지 함께
              고려하여 실행 가능한 구축안을 제안합니다.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="bg-[#f5f7fb]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-14 lg:py-18">
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                Business Area
              </p>
              <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
                주요 사업영역
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
              정보통신 설비 시공부터 네트워크 및 하드웨어 구성, 유지관리까지
              연속된 흐름으로 대응합니다.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
            {serviceCards.map((card) => (
              <article key={card.title} className="bg-white p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-semibold">{card.title}</h3>
                  <span className="text-2xl text-brand/35">+</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{card.body}</p>
                <div className="mt-8 h-px w-10 bg-brand" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="strength" className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:px-10 lg:grid-cols-[0.92fr_1.08fr] lg:px-14 lg:py-18">
          <div className="bg-brand-deep px-8 py-10 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
              Why EasyWeb
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
              구축 과정의
              <br />
              복잡함을 줄이고
              <br />
              실행력을 높입니다.
            </h2>
            <p className="mt-6 text-sm leading-8 text-white/78 sm:text-base">
              요구사항 정리, 현장 조건 확인, 장비 제안, 시공 후 대응까지 실무에
              필요한 흐름을 놓치지 않고 이어갑니다.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item} className="bg-white px-7 py-8 text-sm leading-7 text-foreground">
                  {item}
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-[1fr_0.95fr]">
              <div className="section-card rounded-[1.75rem] border border-white/70 px-7 py-7">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                  Workflow
                </p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {stats.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-line bg-surface-strong px-5 py-5"
                    >
                      <p className="text-2xl font-semibold text-brand">{item.value}</p>
                      <p className="mt-2 text-sm text-muted">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[1.75rem] bg-brand-deep px-7 py-7 text-white">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(11,47,75,0.92)_0%,rgba(11,47,75,0.78)_55%,rgba(11,47,75,0.56)_100%),url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(87,167,255,0.24),transparent_34%)]" />
                <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Contact Point
                </p>
                <h3 className="mt-4 text-2xl font-semibold leading-tight">
                  빠른 상담이 필요하시면
                  <br />
                  바로 연락주세요.
                </h3>
                <div className="relative mt-6 overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0.04)_100%)] p-5">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(87,167,255,0.22),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0))]" />
                  <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/12" />
                  <div className="absolute -left-6 bottom-0 h-20 w-20 rounded-full border border-white/10" />
                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                      <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4 6h16" />
                        <path d="M4 12h10" />
                        <path d="M4 18h16" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white/90">정보통신 구축 상담</p>
                      <p className="mt-1 text-sm leading-6 text-white/72">
                        상담, 시공, 유지보수를 하나의 흐름으로 정리해드립니다.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <a
                    href="tel:0519370030"
                    className="block rounded-2xl border border-white/15 bg-white/8 px-4 py-3 transition hover:bg-white/12"
                  >
                    051-937-0030
                  </a>
                  <a
                    href="mailto:shoh@ezeb.co.kr"
                    className="block rounded-2xl border border-white/15 bg-white/8 px-4 py-3 transition hover:bg-white/12"
                  >
                    shoh@ezeb.co.kr
                  </a>
                </div>
                <p className="mt-6 text-sm leading-7 text-white/72">
                  정보통신공사, 하드웨어 구축, 유지보수까지 한 번에 검토하고
                  싶다면 상담부터 시작해보세요.
                </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#eef3f9]">
        <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-14 lg:py-18">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                정보통신공사와 하드웨어 구축,
                <br />
                상담부터 편하게 문의하세요.
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-8 text-muted sm:text-base">
                프로젝트 개요와 현장 조건을 알려주시면 필요한 범위와 장비
                구성을 함께 검토해드립니다.
              </p>
            </div>

            <div className="grid gap-px border border-line bg-line">
              <div className="bg-white px-7 py-6">
                <p className="text-sm text-muted">대표</p>
                <p className="mt-2 text-2xl font-semibold">오시호</p>
              </div>
              <a href="tel:0519370030" className="bg-white px-7 py-6 transition hover:bg-[#f8fbff]">
                <p className="text-sm text-muted">대표전화</p>
                <p className="mt-2 text-xl font-semibold">051-937-0030</p>
              </a>
              <a href="tel:01066553034" className="bg-white px-7 py-6 transition hover:bg-[#f8fbff]">
                <p className="text-sm text-muted">모바일</p>
                <p className="mt-2 text-xl font-semibold">010-6655-3034</p>
              </a>
              <a
                href="mailto:shoh@ezeb.co.kr"
                className="bg-white px-7 py-6 transition hover:bg-[#f8fbff]"
              >
                <p className="text-sm text-muted">이메일</p>
                <p className="mt-2 text-xl font-semibold break-all">shoh@ezeb.co.kr</p>
              </a>
              <div className="bg-white px-7 py-6">
                <p className="text-sm text-muted">회사주소</p>
                <p className="mt-2 text-base font-medium leading-8">
                  부산광역시 부산진구 동평로44번길 62-16(당감동) 3층
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
