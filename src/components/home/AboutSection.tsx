export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 border-b border-border bg-bg py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-border bg-surface p-6 text-center sm:p-10">
          <p className="text-xs font-semibold text-accent sm:text-sm">من نحن</p>
          <h2 className="mt-1.5 text-2xl font-bold text-text sm:text-3xl">
            وفرنالك صنايعي السويس
          </h2>

          <div className="mx-auto mt-5 max-w-2xl space-y-4 text-sm leading-relaxed text-muted sm:text-base sm:leading-loose">
            <p>
              منصة متكاملة لخدمات المنازل والتشطيبات والصيانة، بنجمع لك نخبة من
              الفنيين والصنايعية المتخصصين في مختلف المجالات، علشان نوفر لك
              حلولًا متكاملة تبدأ من أبسط أعمال الصيانة وتوصل لأكبر مشروعات
              التشطيب والتجديد.
            </p>
            <p>
              هدفنا نوفر عليك وقتك ومجهودك، ونقرّب لك الخدمة المناسبة بخطوات
              سهلة وسريعة، مع الاهتمام بالجودة والالتزام وراحة العميل.
            </p>
          </div>

          <p className="mt-6 text-base font-bold text-accent sm:text-lg">
            وفرنالك كل اللي بيتك محتاجه… في مكان واحد!
          </p>
        </div>
      </div>
    </section>
  );
}
