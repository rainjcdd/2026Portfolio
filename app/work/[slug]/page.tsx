import { DesignSystemCaseStudy, DesignSystemCaseStudyHero } from "@/components/design-system-case-study";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { NavigationCaseStudy, NavigationCaseStudyHero } from "@/components/navigation-case-study";
import { SfvCaseStudy, SfvCaseStudyHero } from "@/components/sfv-case-study";
import { CaseStudyHero } from "@/components/case-study-hero";
import { ProjectVisual } from "@/components/project-visual";
import { ScrollReveal } from "@/components/scroll-reveal";
import { UnitFlowCards } from "@/components/unit-flow-cards";
import { projects, isProjectAvailable } from "@/data/projects";

type WorkDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.filter(({ slug }) => isProjectAvailable(slug)).map(({ slug }) => ({ slug }));
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;
  if (slug === "agency-work") redirect("/work#agency-work");
  const projectIndex = projects.findIndex((item) => item.slug === slug);

  if (projectIndex === -1 || !isProjectAvailable(slug)) notFound();

  const project = projects[projectIndex];
  const availableProjects = projects.filter(({ slug }) => isProjectAvailable(slug));
  const availableIndex = availableProjects.findIndex((item) => item.slug === slug);
  const nextProject = availableProjects[(availableIndex + 1) % availableProjects.length];
  const isDesignSystem = project.slug === "ai-powered-design-system";
  const isNavigationRedesign = project.slug === "navigation-redesign";
  const isTrackpoint = project.slug === "trackpoint";
  const isShortFormVideo = project.slug === "short-form-video";
  const usesAlternatingLayout = project.detailLayout === "alternating";
  const usesIntroReveal = usesAlternatingLayout || isDesignSystem;

  const heroArtwork = (
    isDesignSystem ? <DesignSystemCaseStudyHero /> : isNavigationRedesign ? <NavigationCaseStudyHero /> : isShortFormVideo ? <SfvCaseStudyHero /> : (
          <ProjectVisual
            variant={project.visual}
            image={project.image}
            desktopImage={project.desktopImage}
            mobileImage={project.mobileImage}
            alt={`${project.title} hero image`}
            device={project.device}
            size="large"
            standardPhoneFrame={isTrackpoint}
          />
        )
  );

  return (
    <article className="bg-bg pb-section-mobile lg:pb-section">
      <header
        className="featured-content mx-auto max-w-content pb-section-mobile pt-12 lg:pb-section lg:pt-20"
      >
        <div className="mb-10 flex flex-wrap items-center gap-3 text-small font-medium text-text-muted lg:mb-14">
          {project.tag ? (
            <span className="rounded-full border border-border px-2 py-1 uppercase tracking-[0.08em]">
              {project.tag}
            </span>
          ) : null}
          <span className={project.overview ? "text-text" : undefined}>
            {project.overview?.heading ?? project.timeframe}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h1
            className={`font-display text-[clamp(3.25rem,8vw,8.5rem)] font-extrabold leading-[0.9] tracking-[-0.06em] ${
              project.overview ? "text-[#333333] lg:col-span-7" : "lg:col-span-8"
            }`}
          >
            {usesIntroReveal ? (
              <span className="hero-line-mask">
                <span className="trackpoint-intro-title block">{project.title}</span>
              </span>
            ) : (
              project.title
            )}
          </h1>
          <div className={`max-w-text-measure lg:pb-2 ${project.overview ? "lg:col-span-5" : "lg:col-span-4"}`}>
            {project.overview ? (
              <p className="text-h3 font-light leading-[1.45] text-text-muted">
                {usesIntroReveal ? (
                  <span className="hero-line-mask">
                    <span className="trackpoint-intro-copy block">{project.overview.copy}</span>
                  </span>
                ) : (
                  project.overview.copy
                )}
              </p>
            ) : (
              <p className="text-body leading-relaxed text-text-muted lg:text-[1.125rem]">
                {project.summary}
              </p>
            )}
          </div>
        </div>
      </header>

      {isTrackpoint || isDesignSystem ? (
        <div className="featured-content mx-auto max-w-content">
          <div className="mb-section-mobile lg:mb-section">
            <ScrollReveal direction="up" animateOnLoad={usesAlternatingLayout}>
              {heroArtwork}
            </ScrollReveal>
          </div>
        </div>
      ) : (
        <CaseStudyHero animateOnLoad={usesAlternatingLayout}>
          {heroArtwork}
        </CaseStudyHero>
      )}

      <div className="featured-content mx-auto max-w-content">
        <dl
          className={`grid gap-x-8 gap-y-10 border-border py-10 lg:py-14 ${
            project.details
              ? "border-t sm:grid-cols-2 lg:grid-cols-4"
              : "border-y sm:grid-cols-3"
          }`}
        >
          {(project.details ?? [
            { label: "Role", items: [project.role] },
            { label: "Timeframe", items: [project.timeframe] },
            { label: "Tools", items: [project.tools.join(", ")] },
          ]).map((detail) => (
            <div key={detail.label}>
              <dt className="mb-5 text-small font-medium text-text">{detail.label}</dt>
              <dd>
                <ul className="space-y-1 text-body font-light leading-relaxed text-text-muted">
                  {detail.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        {isDesignSystem ? <DesignSystemCaseStudy /> : isNavigationRedesign ? <NavigationCaseStudy /> : isShortFormVideo ? <SfvCaseStudy /> : (
          <>
        <div className="py-section-mobile lg:py-section">
          {[
            { key: "problem", title: "Problem", copy: project.caseStudy.problem },
            ...(isTrackpoint
              ? [{ key: "competitive-landscape", title: "Competitive Landscape", copy: "We mapped the competitive landscape across two dimensions: vendor-neutral versus distributor-native platforms, and back-office procurement versus frontline workflows. The opportunity for TrackPoint was to connect supply ordering with the everyday work of managing stock and supporting care." }]
              : []),
            {
              key: "process",
              title: project.processTitle ?? "Process",
              copy: project.caseStudy.process,
            },
            ...(isTrackpoint
              ? []
              : [{
                  key: "outcome",
                  title: project.outcomeTitle ?? "Outcome",
                  copy: project.caseStudy.outcome,
                }]),
            ...(project.caseStudy.solution
              ? [
                  {
                    key: "solution",
                    title: "Solution",
                    copy: project.caseStudy.solution,
                  },
                ]
              : []),
          ].map(({ key, title, copy }, index) => (
            <section
              key={key}
              className={`grid gap-6 py-12 lg:py-20 ${
                project.details
                  ? "md:grid-cols-4 md:gap-10 lg:gap-14"
                  : "md:grid-cols-12"
              } ${
                index === 0 ? "border-t border-border" : ""
              } ${key === "solution" ? "" : "border-b border-border"}`}
              aria-labelledby={`${project.slug}-${key}`}
            >
              <div
                className={`flex items-baseline gap-4 ${
                  project.details ? "md:col-span-1" : "md:col-span-3"
                }`}
              >
                <p className="shrink-0 text-small uppercase tracking-[0.12em] text-text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                {project.details ? (
                  <h2
                    id={`${project.slug}-${key}`}
                    className="text-h2 leading-[1.05]"
                  >
                    {title}
                  </h2>
                ) : null}
              </div>
              <div className={project.details ? "md:col-span-3" : "md:col-span-9"}>
                {!project.details ? (
                  <h2 id={`${project.slug}-${key}`} className="text-h2">
                    {title}
                  </h2>
                ) : null}
                {key === "solution" && isTrackpoint ? (
                  <h3 className="mb-4 text-h3 text-text">Many entry points, one flow.</h3>
                ) : null}
                {copy ? <p className={`${project.details ? "" : "mt-6"} max-w-text-measure text-body leading-relaxed text-text-muted lg:text-[1.125rem]`}>
                  {copy}
                </p> : null}
                {key === "competitive-landscape" ? (
                  <>
                  <figure className="mt-10 w-full max-w-[760px] lg:mt-14">
                    <Image
                      src="/images/projects/trackpoint/competitive-landscape.svg"
                      alt="Competitive positioning: TrackPoint connects distributor-native supply services with frontline workflows, while Hybrent provides the vendor-neutral experience benchmark."
                      width={1200}
                      height={760}
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="h-auto w-full rounded-2xl"
                    />
                  </figure>
                  <div className="mt-10 grid gap-8 border-t border-border pt-8 lg:mt-14 lg:grid-cols-3 lg:gap-10">
                    {[
                      { title: "Benchmark the experience", copy: "Our review included Oncare / Hybrent, Direct Supply (DSSI), Hospice Cloud Pro, and McKesson Supply Manager. Hybrent served as the benchmark for core functionality and ease of use." },
                      { title: "Connect the daily workflow", copy: "TrackPoint’s intended focus combined self-service ordering, stock visibility, and per-patient-day cost control, bringing procurement closer to the needs of frontline teams." },
                      { title: "Build on the Medline relationship", copy: "The strategy was to make Medline the default supply partner within a useful daily workflow, supporting adoption and continued use through practical value." },
                    ].map((point) => (
                      <div key={point.title}>
                        <h3 className="text-body font-medium leading-snug text-text">{point.title}</h3>
                        <p className="mt-3 text-body leading-relaxed text-text-muted">{point.copy}</p>
                      </div>
                    ))}
                  </div>
                  </>
                ) : null}
                {key === "problem" && project.problemPoints ? (
                  <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-3 lg:mt-14 lg:gap-10 lg:pt-10">
                    {project.problemPoints.map((point) => (
                      <div key={point.title}>
                        <h3 className="text-body font-medium leading-snug text-text">{point.title}</h3>
                        <p className="mt-3 text-body font-light leading-relaxed text-text-muted">
                          {point.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
                {key === "process" && project.processImage ? (
                  <figure className="mt-10 flex justify-start lg:mt-14">
                    <ScrollReveal direction="up" className="w-full max-w-[920px]">
                      <Image
                        src={project.processImage}
                        alt="Healthcare settings prioritized for TrackPoint customer research"
                        width={2282}
                        height={1278}
                        sizes="(max-width: 1024px) 100vw, 80vw"
                        className="h-auto w-full"
                      />
                    </ScrollReveal>
                  </figure>
                ) : null}
                {key === "process" && isTrackpoint ? (
                  <>
                  <div className="mt-10 grid gap-6 sm:grid-cols-3 lg:mt-14">
                    {[
                      { value: "14.7K", label: "Nursing homes", detail: "Estimated market · ~$4.5B TAM" },
                      { value: "41.5K", label: "Assisted living communities", detail: "Estimated market · ~$1.1B TAM" },
                      { value: "6.7K", label: "Medicare hospices", detail: "Estimated market · ~$0.8B TAM" },
                    ].map((metric) => (
                      <div key={metric.label} className="border-l border-border pl-5">
                        <p className="text-4xl font-semibold tracking-tight text-text lg:text-5xl">{metric.value}</p>
                        <h3 className="mt-3 text-body font-medium text-text">{metric.label}</h3>
                        <p className="mt-2 text-small leading-relaxed text-text-muted">{metric.detail}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-small leading-relaxed text-text-muted">Estimated size of our initial target markets.</p>
                  <div className="mt-8 max-w-[920px] rounded-xl bg-[#eef3fa] p-6 lg:p-8">
                    <h3 className="text-body font-semibold text-text">Key finding: simplicity is a strategic advantage</h3>
                    <p className="mt-3 text-body leading-relaxed text-text-muted">With an estimated <strong className="font-semibold text-text">1.8% median margin for nursing homes</strong> and an average of <strong className="font-semibold text-text">33 beds per assisted living community</strong>, our target customers operate with limited resources. We focused on a practical, easy-to-adopt workflow that fits the needs of smaller care providers.</p>
                  </div>
                  </>
                ) : null}
                {key === "process" && isTrackpoint ? (
                  <div className="mt-12 max-w-text-measure lg:mt-16">
                    <h3 className="text-h3 text-text">Understanding the people behind the inventory</h3>
                    <div className="mt-4 space-y-4 text-body leading-relaxed text-text-muted lg:text-[1.125rem]">
                      <p>
                        We interviewed 11 participants across nursing homes, assisted living, surgery centers, and physician offices to learn how supplies moved and where tools fell short. Staff relied on memory and informal notes. Administrators needed reliable stock data, clinicians needed quick access, and directors needed visibility across locations. These needs shaped the personas below.
                      </p>
                    </div>
                  </div>
                ) : null}
                {key === "process" && project.personas ? (
                  <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
                    <h3 className="text-h3 text-text md:col-span-3">Personas</h3>
                    {project.personas.map((persona) => (
                      <div key={persona.title} className="rounded-2xl border border-border bg-white p-6 lg:p-8">
                        {persona.illustration ? (
                          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#eef3fa]">
                            <Image src={persona.illustration.src} alt={persona.illustration.alt} width={32} height={32} className="h-8 w-8" />
                          </div>
                        ) : null}
                        <h3 className="text-body font-medium leading-snug text-text">
                          {persona.title}
                        </h3>
                        <p className="mt-3 text-body font-light leading-relaxed text-text-muted">
                          {persona.copy}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </section>
          ))}
          {project.solutionImage ? (
            <figure className={isTrackpoint ? "mx-auto w-[94%] md:w-[94%] lg:w-[90%]" : undefined}>
              <ScrollReveal direction="up">
                <Image
                  src={project.solutionImage.src}
                  alt={project.solutionImage.alt}
                  width={project.solutionImage.width}
                  height={project.solutionImage.height}
                  sizes={isTrackpoint ? "(max-width: 767px) 100vw, (max-width: 1024px) 94vw, 90vw" : "(max-width: 1024px) 100vw, 90vw"}
                  className="h-auto w-full"
                />
              </ScrollReveal>
            </figure>
          ) : project.caseStudy.solution ? (
            <div
              className="aspect-[16/9] w-full bg-[#e7e7e4]"
              role="img"
              aria-label="Solution image placeholder"
            />
          ) : null}
        </div>

        <div
          className={`space-y-section-mobile lg:space-y-section ${
            project.details && !usesAlternatingLayout ? "lg:ml-[20%]" : ""
          }`}
        >
          {project.gallery.filter((visual) => !visual.hidden).map((visual, index) => (
            usesAlternatingLayout ? (
              <section
                key={visual.label}
                aria-labelledby={`${project.slug}-feature-${index}`}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20"
              >
                <div className={isTrackpoint ? "grid md:col-span-2 md:grid-cols-4 md:gap-10 lg:gap-14" : index % 2 === 1 ? "md:col-start-2 md:row-start-1" : ""}>
                  <div className={isTrackpoint ? "md:col-span-3 md:col-start-2" : ""}>
                  {isTrackpoint ? <p className="mb-3 text-small text-text-muted">{String(index + 1).padStart(2, "0")}</p> : null}
                  <h3 id={`${project.slug}-feature-${index}`} className={isTrackpoint ? "text-h3 text-text" : "text-h2"}>
                    {visual.label}
                  </h3>
                  <div className={`${isTrackpoint ? "mt-4 space-y-4" : "mt-6 space-y-5"} max-w-text-measure text-body leading-relaxed text-text-muted lg:text-[1.125rem]`}>
                    {visual.copy?.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  </div>
                </div>
                {visual.unitFlow ? (
                  <ScrollReveal direction="up" className="mx-auto w-full max-w-[970px] md:col-span-2">
                    <UnitFlowCards cards={visual.unitFlow} />
                  </ScrollReveal>
                ) : null}
                {visual.unitFlowFigure ? (
                  <ScrollReveal direction="up" className="mx-auto w-full max-w-[970px] md:col-span-2">
                    <a href={visual.unitFlowFigure.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${visual.unitFlowFigure.alt}`} className="block">
                      <Image
                        {...visual.unitFlowFigure}
                        alt={visual.unitFlowFigure.alt}
                        unoptimized
                        sizes="(max-width: 767px) 100vw, 970px"
                        className="h-auto w-full"
                      />
                    </a>
                  </ScrollReveal>
                ) : null}
                {visual.introImages?.map((introImage) => (
                  <ScrollReveal key={introImage.src} direction="up" className="mx-auto w-full max-w-[970px] md:col-span-2">
                    <Image
                      {...introImage}
                      alt={introImage.alt}
                      sizes="(max-width: 767px) 100vw, 90vw"
                      className="h-auto w-full"
                    />
                  </ScrollReveal>
                ))}
                <ScrollReveal
                  direction="up"
                  className={isTrackpoint ? "mx-auto w-full max-w-[970px] md:col-span-2" : index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}
                >
                  {visual.image ? (
                    <a href={visual.image.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${visual.image.alt}`}>
                      <Image {...visual.image} alt={visual.image.alt} sizes={isTrackpoint ? "90vw" : "(max-width: 767px) 90vw, 45vw"} className={`h-auto w-full ${isTrackpoint ? "rounded-xl" : ""}`} />
                    </a>
                  ) : <ProjectVisual variant={visual.visual} />}
                </ScrollReveal>
                {visual.supportingImages ? (
                  <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 items-start gap-3 md:col-span-2 md:gap-4 lg:gap-6">
                    {visual.supportingImages.map((img) => (
                      <a key={img.src} href={img.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${img.alt}`}>
                        <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#f0f4fa]">
                          <Image {...img} alt={img.alt} sizes="(max-width: 767px) 48vw, 576px" className="h-full w-full object-contain" />
                        </div>
                      </a>
                    ))}
                  </div>
                ) : index < 2 ? (
                  <div className="grid grid-cols-2 gap-4 md:col-span-2 md:gap-12 lg:gap-20">
                    {[1, 2].map((number) => (
                      <div
                        key={number}
                        className="aspect-[4/3] w-full bg-[#e7e7e4]"
                        role="img"
                        aria-label={`${visual.label} image placeholder ${number}`}
                      />
                    ))}
                  </div>
                ) : null}
                {visual.placeholderMockups ? (
                  <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 items-start gap-3 md:col-span-2 md:gap-4 lg:gap-6">
                    {Array.from({ length: visual.placeholderMockups }, (_, i) => {
                      const img = visual.mockupImages?.[i];
                      return img ? (
                        <a key={img.src} href={img.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${img.alt}`}>
                          <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#f0f4fa]">
                            <Image {...img} alt={img.alt} sizes="(max-width: 767px) 48vw, 588px" className="h-full w-full object-contain" />
                          </div>
                        </a>
                      ) : (
                        <div
                          key={i}
                          className="aspect-[3/2] w-full rounded-xl bg-[#f0f4fa]"
                          role="img"
                          aria-label={`${visual.label} mockup placeholder ${i + 1}`}
                        />
                      );
                    })}
                  </div>
                ) : null}
              </section>
            ) : (
            <figure key={visual.label}>
              <ProjectVisual variant={visual.visual} />
              <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-border pt-4 text-small text-text-muted">
                <span>{visual.label}</span>
                <span>{String(index + 1).padStart(2, "0")} / 03</span>
              </figcaption>
            </figure>
            )
          ))}
        </div>

          </>
        )}

        <nav
          className={`mt-section-mobile border-t border-border pt-10 lg:mt-section lg:pt-14 ${
            project.details ? "lg:ml-[20%]" : ""
          }`}
          aria-label="Next project"
        >
          <p className="mb-4 text-small uppercase tracking-[0.12em] text-text-muted">Next project</p>
          <Link
            href={isShortFormVideo ? "/portfolio/mrs-meyer" : `/work/${nextProject.slug}`}
            className="group flex items-end justify-between gap-8"
          >
            <span className="max-w-[14ch] text-h2 transition-opacity duration-300 group-hover:opacity-55 lg:text-[3.5rem]">
              {isShortFormVideo ? "Mrs. Meyer’s Clean Day" : nextProject.title}
            </span>
            <span className="pb-1 text-h3 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
