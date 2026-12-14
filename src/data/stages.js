// "Миний аялал" картууд энэ массиваас map-аар үүснэ.
// Шатны дугаар, нэр нь хичээлийн "Хянах самбар"-ын шатуудтай тохирно.
// TODO: "learned" текстүүдийг өөрийн үгээр засаарай.
export const stages = [
  {
    num: 1,
    title: "HTML + CSS",
    learned: "Утгатай таг (header, main, section) ашиглаж бүтэц гаргаад, Grid/Flexbox-оор эхлээд утсанд, дараа нь том дэлгэцэнд тааруулдаг mobile-first аргыг сурсан.",
    code: `.grid { display: grid; gap: 1rem; }\n@media (min-width: 768px) {\n  .grid { grid-template-columns: 1fr 1fr; }\n}`,
  },
  {
    num: 2,
    title: "JavaScript",
    learned: "Массиваас элемент үүсгэж, товч дарах зэрэг үйлдэлд хариу үзүүлж, хэрэглэгчийн текстийг innerHTML биш textContent-оор аюулгүй харуулж сурсан.",
    code: `items.forEach((item) => {\n  const li = document.createElement("li");\n  li.textContent = item.name;\n  list.appendChild(li);\n});`,
  },
  {
    num: 3,
    title: "React",
    learned: "UI-г жижиг компонентуудад хувааж, state өөрчлөгдөхөд дэлгэц өөрөө шинэчлэгддэг тул DOM-ыг гараар оролдох шаардлагагүй болсон.",
    code: `const [cups, setCups] = useState(1);\nreturn <button onClick={() => setCups(cups + 1)}>\n  ☕ {cups}\n</button>;`,
  },
  {
    num: 4,
    title: "Router ба олон хуудас",
    learned: "Нэг React апп дотор URL-аас хамаарч өөр хуудас харуулж, хуудсыг дахин ачаалалгүйгээр шилжүүлж сурсан.",
    code: `<Routes>\n  <Route path="/" element={<Home />} />\n  <Route path="/album/:id" element={<Album />} />\n</Routes>`,
  },
  {
    num: 5,
    title: "API ба өгөгдөл",
    learned: "fetch-ээр гаднаас өгөгдөл авахдаа ачаалж байна, алдаа гарлаа, амжилттай гэсэн гурван төлөвийг заавал харуулах хэрэгтэй гэдгийг ойлгосон.",
    code: `const res = await fetch("/api/albums");\nif (!res.ok) throw new Error("Алдаа: " + res.status);\nconst albums = await res.json();`,
  },
  {
    num: 6,
    title: "Өгөгдлийн сан ба SQL",
    learned: "Өгөгдлийг хүснэгт хооронд холбож хадгалж, хэрэгтэй мөрөө SELECT, WHERE, JOIN-оор яг шүүж авч сурсан.",
    code: `SELECT a.title, o.quantity\nFROM orders o\nJOIN albums a ON a.id = o.album_id\nWHERE o.user_id = 42;`,
  },
  {
    num: 7,
    title: "Сервер тал",
    learned: "Хөтөч дээр биш серверт ажилладаг код хэрэглэгчийн хүсэлтийг хүлээн авч, өгөгдлийн сантай холбогдож, JSON хариу буцаадгийг ойлгосон.",
    code: `app.get("/api/albums", async (req, res) => {\n  const albums = await db.query("SELECT * FROM albums");\n  res.json(albums.rows);\n});`,
  },
  {
    num: 8,
    title: "Нэвтрэлт ба аюулгүй байдал",
    learned: "Нууц түлхүүрийг кодонд бичихгүй, хэрэглэгч зөвхөн өөрийн өгөгдлийг харах ёстой тул эрхийг сервер/өгөгдлийн сан талд шалгах ёстойг мэдсэн.",
    code: `const { data, error } = await supabase.auth\n  .signInWithPassword({ email, password });\nif (error) setMessage(error.message);`,
  },
  {
    num: 9,
    title: "Deploy ба production",
    learned: "GitHub руу push хиймэгц Vercel шинэ хувилбар гаргадаг ба .env доторх хувьсагчийг Vercel дээр тусад нь оруулах ёстойг практикаар мэдсэн.",
    code: `git add .\ngit commit -m "coffee section"\ngit push origin main`,
  },
  {
    num: 10,
    title: "Тест ба чанар",
    learned: "Гараар дахин дахин шалгахын оронд жижиг тест бичвэл кодоо өөрчлөх бүрт юу эвдэрснийг шууд мэддэг болохыг мэдэрсэн.",
    code: `test("5000₮ × 4 кофе", () => {\n  expect(total(4)).toBe(20000);\n});`,
  },
  {
    num: 11,
    title: "Хүртээмж",
    learned: "Зураг бүрт alt, input бүрт label өгөх нь гараар болон дэлгэц уншигчаар сайт ашигладаг хүмүүст бодит ялгаа гаргадаг.",
    code: `<label htmlFor="name">Нэр</label>\n<input id="name" type="text" />\n<img src="me.jpg" alt="Миний зураг" />`,
  },
];
