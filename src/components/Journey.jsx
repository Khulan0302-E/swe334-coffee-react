// 02 · Миний аялал — картууд массиваас map-аар үүснэ
import { stages } from "../data/stages.js";

export default function Journey() {
  return (
    <section id="journey" className="section">
      <h2>Миний аялал</h2>
      <p className="section-intro">Хичээлийн 14 шатнаас надад хамгийн их зүйл үлдээсэн шатууд.</p>
      <div className="grid journey-grid">
        {stages.map((stage) => (
          <article key={stage.title} className="card journey-card">
            <span className="stage-num">Шат {stage.num}</span>
            <h3>{stage.title}</h3>
            <p>{stage.learned}</p>
            <pre><code>{stage.code}</code></pre>
          </article>
        ))}
      </div>
    </section>
  );
}
