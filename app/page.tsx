export default function Home() {
  const services = [
    {
      title: "정보통신공사",
      body: "사무실, 공장, 상가, 공공시설까지 현장 여건에 맞춘 정보통신 인프라를 설계하고 시공합니다.",
    },
    {
      title: "하드웨어 구축",
      body: "네트워크 장비, 서버, 단말기, 주변 하드웨어까지 운영 목적에 맞는 장비 구성을 제안하고 구축합니다.",
    },
    {
      title: "유지보수 대응",
      body: "설치 이후의 점검, 장애 대응, 확장 공사까지 이어지는 실무형 지원으로 운영 부담을 낮춥니다.",
    },
  ];

  const strengths = [
    "현장 중심의 실무 커뮤니케이션",
    "통신공사와 장비 구축을 아우르는 일괄 대응",
    "납기와 안정성을 함께 고려한 제안",
    "상담부터 시공 후 관리까지 한 흐름으로 진행",
  ];

  const process = [
    "현장 및 요구사항 확인",
    "장비 구성과 공사 범위 제안",
    "시공 및 설치 진행",
    "점검, 인수, 사후 지원",
  ];

  return (
    <main className="min-h-screen px-5 py-5 text-slate-900 sm:px-8 lg:px-10">
      <div className="grid-outline relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/60 bg-[rgba(248,244,236,0.78)]">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand/12 to-transparent" />
        <div className="relative">
          <header className="flex flex-col gap-5 border-b border-line/80 px-6 py-6 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.36em] text-brand">
                EasyWeb Co., Ltd.
              </p>
              <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">㈜이지웹</h1>
            </div>
            <div className="flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
              <a
                href="tel:0519370030"
                className="rounded-full border border-line bg-white/70 px-4 py-2 transition hover:border-brand hover:text-brand"
              >
                대표전화 051-937-0030
              </a>
              <a
                href="tel:01066553034"
                className="rounded-full bg-brand px-4 py-2 font-medium text-white transition hover:bg-brand-deep"
              >
                모바일 010-6655-3034
              </a>
            </div>
          </header>

          <section className="px-6 pb-8 pt-10 sm:px-10 lg:px-14 lg:pb-12 lg:pt-14">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
              <div className="space-y-6">
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted">
                  Information & Hardware Infrastructure
                </p>
                <div className="space-y-4">
                  <h2 className="display-font max-w-4xl text-5xl leading-[0.92] sm:text-6xl lg:text-7xl">
                    현장에 맞는 정보통신공사와
                    <br />
                    하드웨어 구축을
                    <br />
                    한 번에 제공합니다.
                  </h2>
                  <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                    ㈜이지웹은 정보통신공사와 하드웨어 구축을 중심으로,
                    실사용 환경에 맞춘 안정적인 인프라를 제안하고 시공하는
                    회사입니다. 상담부터 설치, 점검까지 실무적인 대응으로
                    프로젝트 완성도를 높입니다.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href="tel:0519370030"
                    className="rounded-full bg-slate-950 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-deep"
                  >
                    전화 상담 바로가기
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-line px-6 py-3 text-center text-sm font-semibold transition hover:border-brand hover:text-brand"
                  >
                    문의 정보 보기
                  </a>
                </div>
              </div>

              <aside className="section-card rounded-[1.75rem] border border-white/70 p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
                  Core Focus
                </p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-3xl bg-brand-deep px-5 py-5 text-white">
                    <p className="text-sm text-white/70">주요 분야</p>
                    <p className="mt-2 text-2xl font-semibold">정보통신공사</p>
                  </div>
                  <div className="rounded-3xl border border-line bg-surface-strong px-5 py-5">
                    <p className="text-sm text-muted">구축 범위</p>
                    <p className="mt-2 text-2xl font-semibold">네트워크 · 장비 · 현장 시공</p>
                  </div>
                  <div className="rounded-3xl border border-dashed border-brand/30 px-5 py-5">
                    <p className="text-sm text-muted">상담 문의</p>
                    <p className="mt-2 text-xl font-semibold">오시호 대표</p>
                    <p className="mt-1 text-sm text-muted">051-937-0030 / 010-6655-3034</p>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          <section className="px-6 pb-8 sm:px-10 lg:px-14">
            <div className="grid gap-4 md:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="section-card rounded-[1.5rem] border border-white/70 p-6"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                    Service
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{service.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[1.75rem] bg-slate-950 p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/60">
                  Why EasyWeb
                </p>
                <h3 className="display-font mt-4 text-4xl leading-tight sm:text-5xl">
                  복잡한 현장도
                  <br />
                  실행 가능한 계획으로 정리합니다.
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/72">
                  단순 납품이 아니라 실제 운용 환경을 고려한 공사와 구축을
                  목표로 합니다. 필요한 범위를 분명히 하고, 현장 여건에 맞는
                  방식으로 진행해 불필요한 시행착오를 줄입니다.
                </p>
              </div>

              <div className="section-card rounded-[1.75rem] border border-white/70 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                  Strength
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {strengths.map((item) => (
                    <div
                      key={item}
                      className="rounded-3xl border border-line bg-white/70 px-5 py-5 text-sm leading-7"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <article className="section-card rounded-[1.75rem] border border-white/70 p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                  About
                </p>
                <h3 className="mt-4 text-3xl font-semibold">
                  신뢰할 수 있는 구축 파트너를 찾는 현장에 맞춥니다.
                </h3>
                <p className="mt-5 text-sm leading-8 text-muted">
                  사무공간, 상업공간, 산업현장 등 다양한 환경에서 필요한
                  정보통신 설비와 하드웨어 구성을 실무적으로 검토하고,
                  실제 사용 단계까지 고려해 구축합니다.
                </p>
              </article>

              <article className="rounded-[1.75rem] border border-line bg-[linear-gradient(135deg,#fff8eb_0%,#f0f4ef_100%)] p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand">
                  Work Flow
                </p>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {process.map((step, index) => (
                    <div
                      key={step}
                      className="rounded-3xl border border-white/80 bg-white/72 p-5"
                    >
                      <p className="text-sm font-semibold text-brand">
                        0{index + 1}
                      </p>
                      <p className="mt-3 text-lg font-medium">{step}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <section id="contact" className="px-6 pb-10 pt-8 sm:px-10 lg:px-14 lg:pb-14">
            <div className="rounded-[2rem] bg-brand-deep px-7 py-8 text-white sm:px-10 sm:py-10">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-white/60">
                Contact
              </p>
              <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h3 className="display-font text-4xl sm:text-5xl">
                    정보통신공사와 하드웨어 구축,
                    <br />
                    상담부터 시작해보세요.
                  </h3>
                  <p className="mt-5 max-w-2xl text-sm leading-8 text-white/78 sm:text-base">
                    프로젝트 성격과 현장 조건을 알려주시면 필요한 공사 범위와
                    장비 구성을 함께 검토해드립니다. 빠른 상담이 필요하시면
                    아래 연락처로 바로 문의하실 수 있습니다.
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-white/10 p-6 backdrop-blur-sm">
                  <p className="text-sm text-white/70">대표</p>
                  <p className="mt-2 text-2xl font-semibold">오시호</p>
                  <div className="mt-6 space-y-3 text-sm sm:text-base">
                    <a
                      href="tel:0519370030"
                      className="block rounded-2xl border border-white/18 px-4 py-3 transition hover:bg-white/8"
                    >
                      051-937-0030
                    </a>
                    <a
                      href="tel:01066553034"
                      className="block rounded-2xl border border-white/18 px-4 py-3 transition hover:bg-white/8"
                    >
                      010-6655-3034
                    </a>
                  </div>
                  <div className="mt-6 rounded-2xl border border-white/18 px-4 py-4">
                    <p className="text-sm text-white/70">회사 주소</p>
                    <p className="mt-2 leading-7">
                      부산 연제구 거제대로 146, 2층
                      <br />
                      (거제동)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
