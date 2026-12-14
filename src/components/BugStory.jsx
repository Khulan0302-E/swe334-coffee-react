
export default function BugStory() {
  return (
    <section id="bug" className="section">
      <h2>Хамгийн их гацсан алдаа</h2>
      <article className="bug-card">
        <h3>Локал дээр ажилладаг, Vercel дээр хоосон дэлгэц</h3>
        <dl className="bug-meta">
          <div>
            <dt>Шинж тэмдэг</dt>
            <dd>
              Компьютер дээр <code>npm run dev</code> хийхэд бүх өгөгдөл гарч байсан ч Vercel-д
              байршуулсны дараа хуудас хоосон, Console-д <code>supabaseUrl is required</code> гэсэн
              улаан алдаа гарсан.
            </dd>
          </div>
          <div>
            <dt>Аль давхаргад</dt>
            <dd>Deploy / тохиргооны давхарга. Код буруу биш, орчны хувьсагч Vercel дээр огт байгаагүй.</dd>
          </div>
        </dl>
        <h4>Яаж олж зассан бэ (4 алхам)</h4>
        <ol className="steps">
          <li><strong>Алдааг уншина:</strong> DevTools → Console нээгээд улаан мөрийг бүтнээр нь уншсан.</li>
          <li><strong>Давхаргыг тодорхойлно:</strong> Локал дээр ажиллаж байгаа тул код биш, орчны ялгаа гэж дүгнэсэн.</li>
          <li><strong>Таамаглалаа шалгана:</strong> <code>console.log(import.meta.env)</code> хийхэд <code>VITE_SUPABASE_URL</code> undefined байсан.</li>
          <li><strong>Засаад дахин шалгана:</strong> Vercel → Settings → Environment Variables-д нэмээд Redeploy хийсэн. <code>.env</code>-ээ GitHub руу push хийхгүй гэдгийг ойлгосон.</li>
        </ol>
      </article>
    </section>
  );
}
