// 05 · Надад кофе аваад өгөөч
// React нь {name} гэж бичсэн текстийг автоматаар textContent шиг аюулгүй харуулдаг
// (dangerouslySetInnerHTML / innerHTML огт ашиглаагүй).
import { useEffect, useRef, useState } from "react";
import Button from "./Button.jsx";
import CoffeeIcon from "./CoffeeIcon.jsx";
import { supabase } from "../lib/supabase.js";

const PRICE_PER_CUP = 5000;
const STORAGE_KEY = "coffeeSupporters";
const SIZES = [1, 2, 4];

const formatMNT = (n) => n.toLocaleString("en-US") + "₮";

// localStorage-аас унших (JSON.parse) — Supabase-гүй үед болон анх ачаалахад кэш болгож ашиглана
function loadSupporters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : [];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

// Supabase-ийн мөрийг манай хэлбэрт хөрвүүлэх
const fromRow = (row) => ({
  id: row.id,
  name: row.name,
  message: row.message ?? "",
  cups: row.cups,
  date: Date.parse(row.created_at),
});

// Давхардлыг арилгаж, шинэ нь эхэнд
function addUnique(list, item) {
  return list.some((s) => s.id === item.id) ? list : [item, ...list];
}

export default function Coffee() {
  const [cups, setCups] = useState(1);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [sending, setSending] = useState(false);
  const [thanks, setThanks] = useState("");
  const [supporters, setSupporters] = useState(loadSupporters);
  const nameRef = useRef(null);

  // Supabase-ээс бүх зочдын нэг жагсаалтыг татаж, шинэ хандивыг realtime-аар сонсоно
  useEffect(() => {
    if (!supabase) return;
    let active = true;

    supabase
      .from("supporters")
      .select("id, name, message, cups, created_at")
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) {
          console.warn("Supabase-ээс уншиж чадсангүй:", error.message);
          return;
        }
        setSupporters(data.map(fromRow));
      });

    const channel = supabase
      .channel("supporters-feed")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "supporters" }, (payload) =>
        setSupporters((prev) => addUnique(prev, fromRow(payload.new)))
      )
      .subscribe();

    return () => {
      active = false;
      supabase.removeChannel(channel);
    };
  }, []);

  // Жагсаалт өөрчлөгдөх бүрт localStorage-д хадгална (JSON.stringify)
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(supporters));
    } catch {
      /* хадгалах боломжгүй орчин */
    }
  }, [supporters]);

  const totalCups = supporters.reduce((sum, s) => sum + s.cups, 0);

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    const cleanName = name.trim();
    if (!cleanName) {
      setError(true);
      nameRef.current?.focus();
      return; // нэр хоосон бол илгээхгүй
    }
    setError(false);
    setSubmitError("");

    const entry = { name: cleanName, message: message.trim() || null, cups };

    if (supabase) {
      setSending(true);
      const { data, error: dbError } = await supabase.from("supporters").insert(entry).select().single();
      setSending(false);
      if (dbError) {
        setSubmitError("Хадгалж чадсангүй, дахин оролдоно уу.");
        console.warn("Supabase insert алдаа:", dbError.message);
        return;
      }
      setSupporters((prev) => addUnique(prev, fromRow(data)));
    } else {
      setSupporters((prev) => [
        { id: Date.now(), ...entry, message: entry.message ?? "", date: Date.now() },
        ...prev,
      ]);
    }

    setThanks(`Баярлалаа, ${cleanName}! ${cups} кофе хүлээн авлаа 💛`);
    setName("");
    setMessage("");
  }

  return (
    <section id="coffee" className="section coffee">
      <h2 className="coffee-title"><CoffeeIcon size="1.3em" className="brown" /> Надад кофе аваад өгөөч</h2>
      <p className="section-intro">
        Сайт таалагдсан бол нэг кофе аваад өгөөрэй. (Жинхэнэ төлбөр авахгүй, зөвхөн дэмжлэг.)
      </p>

      <div className="coffee-layout">
        <form className="card coffee-form" onSubmit={handleSubmit} noValidate>
          <fieldset className="sizes">
            <legend>Хэдэн кофе вэ?</legend>
            <div className="size-buttons">
              {SIZES.map((n) => (
                <button
                  key={n}
                  type="button"
                  className="size-btn"
                  aria-pressed={cups === n}
                  onClick={() => setCups(n)}
                >
                  <CoffeeIcon size="1.75em" />
                  {n} кофе
                  <small>{formatMNT(n * PRICE_PER_CUP)}</small>
                </button>
              ))}
            </div>
          </fieldset>

          <label htmlFor="donor-name">Таны нэр <span aria-hidden="true">*</span></label>
          <input
            ref={nameRef}
            id="donor-name"
            type="text"
            maxLength={40}
            autoComplete="name"
            required
            value={name}
            aria-invalid={error || undefined}
            onChange={(e) => {
              setName(e.target.value);
              if (e.target.value.trim()) setError(false);
            }}
          />
          {error && <p className="error" role="alert">Нэрээ бичнэ үү.</p>}

          <label htmlFor="donor-message">Мессеж (заавал биш)</label>
          <textarea
            id="donor-message"
            rows={3}
            maxLength={200}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <Button type="submit" size="lg" className="btn-block" disabled={sending}>
            {sending ? "Илгээж байна…" : `Хандивлах (${formatMNT(cups * PRICE_PER_CUP)})`}
          </Button>
          {submitError && <p className="error" role="alert">{submitError}</p>}
          <p className="thanks" role="status" aria-live="polite">
            {thanks && <CoffeeIcon size="1.4em" className="brown" />} {thanks}
          </p>
        </form>

        <div className="card board">
          <h3>Дэмжигчдийн самбар</h3>
          <p className="board-mode">
            {supabase ? "🟢 Бүх зочин нэг жагсаалт харна" : "Энэ төхөөрөмж дээр хадгалагдана"}
          </p>
          <p className="total"><CoffeeIcon size="1.4em" className="brown" /> {totalCups} кофе · {formatMNT(totalCups * PRICE_PER_CUP)}</p>
          {supporters.length === 0 ? (
            <p className="empty">Одоохондоо хандив алга. Анхных нь болоорой!</p>
          ) : (
            <ul className="supporters">
              {supporters.map((s) => (
                <li key={s.id ?? s.date} className="supporter">
                  <div className="supporter-head">
                    <span className="supporter-name">{s.name}</span>
                    <span className="supporter-cups"><CoffeeIcon className="brown" /> {s.cups} · {formatMNT(s.cups * PRICE_PER_CUP)}</span>
                  </div>
                  {s.message && <p className="supporter-msg">{s.message}</p>}
                  <time dateTime={new Date(s.date).toISOString()}>
                    {new Date(s.date).toLocaleString("mn-MN", { dateStyle: "medium", timeStyle: "short" })}
                  </time>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
