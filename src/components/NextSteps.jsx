// 04 · Дараагийн алхам
// TODO: өөрийн төлөвлөгөөгөөр солиорой
const nextSteps = [
  { icon: "🧩", title: "TypeScript", text: "React төслүүдээ төрөлтэй болгож, алдааг ажиллуулахаас өмнө барьж сурах." },
  { icon: "🔐", title: "Supabase Auth + RLS", text: "Нэвтрэлт болон мөрийн түвшний эрхийг зөв тохируулж сурах." },
  { icon: "🚀", title: "Бодит жижиг апп", text: "Оюутнуудад хэрэгтэй нэг апп бүтээж, бодит хэрэглэгчидтэй болгох." },
];

export default function NextSteps() {
  return (
    <section id="next" className="section">
      <h2>Дараагийн алхам</h2>
      <ul className="grid next-list">
        {nextSteps.map((s) => (
          <li key={s.title} className="card">
            <span aria-hidden="true">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
