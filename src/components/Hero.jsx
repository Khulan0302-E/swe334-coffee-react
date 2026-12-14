
import Button from "./Button.jsx";
import CoffeeArt from "./CoffeeArt.jsx";
import CoffeeIcon from "./CoffeeIcon.jsx";

const MY_NAME = "Хулан";

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-heading">
      <div className="hero-left">
        <div className="hero-inner">
          <p className="hero-badge fade-up">
            <span role="img" aria-label="Програмист">👩‍💻</span> {MY_NAME} · SWE334
          </p>

          <h1 id="hero-heading" className="hero-title fade-up">
            Миний интернэт програмчлалын{" "}
            <span className="underline-wrap">
              <span className="hero-script">аялал</span>
              <svg className="hero-underline" viewBox="0 0 170 30" fill="none" preserveAspectRatio="none" aria-hidden="true">
                <path
                  d="M2 9C32.8203 5.34032 108.769 -0.881146 166 3.51047"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-lead fade-up delay-1">
            Энэ хичээл надад хоосон файлаас эхлээд интернэтэд ажилладаг сайт хүртэл
            өөрөө бүтээж чадна гэсэн итгэлийг өгсөн.
          </p>

          <div className="hero-actions fade-up delay-2">
            <Button as="a" href="#coffee" size="lg"><CoffeeIcon /> Надад кофе аваад өгөөч</Button>
            <Button as="a" href="#journey" size="lg" variant="outline">Аяллыг үзэх</Button>
          </div>

          <ul className="hero-tags fade-up delay-2" aria-label="Хичээлийн гол сэдвүүд">
            <li>HTML</li><li>CSS</li><li>JavaScript</li><li>React</li><li>Deploy</li>
          </ul>
        </div>
      </div>

      <div className="hero-right">
        <CoffeeArt />
      </div>
    </section>
  );
}
