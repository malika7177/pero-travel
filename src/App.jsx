import { useEffect, useState } from "react";


/* ---------- data ---------- */
const TOURS = [
  { id: 1, title: "Golden Ring of Abkhazia (from Adler)", days: 1, price: 45, type: "Sightseeing", hot: 0, text: "Lake Ritsa, Gegsky Waterfall, New Athos Cave and the old Abkhazian villages in one day." },
  { id: 2, title: "Lake Ritsa and Gagra Gorge", days: 1, price: 40, type: "Nature", hot: 1, text: "A mountain road through the Yupshara canyon to the alpine lake and a picnic by the water." },
  { id: 3, title: "Waterfalls of Sochi and the Mountains", days: 1, price: 35, type: "Nature", hot: 2, text: "Thirty-three Waterfalls, the Agura gorge and a tea tasting with mountain honey." },
  { id: 4, title: "Krasnaya Polyana Panorama", days: 2, price: 95, type: "Active", hot: 3, text: "Cable cars to 2,200 m, a mountain lunch and a night in a village guesthouse." },
];
const TYPES = ["Sightseeing", "Nature", "Active"];
const REVIEWS = [
  { name: "Anna Petrova", tour: "Lake Ritsa", text: "The guide knew every corner of the route. The lake at sunrise was worth the early start." },
  { name: "Mark Ellis", tour: "Golden Ring of Abkhazia", text: "Smooth border crossing, small group and great food. Booking took two minutes." },
];
const KINDS = [
  ["Sightseeing", "Historic towns, monasteries, caves and fortresses with a local guide."],
  ["Nature", "Lakes, waterfalls and gorges, with time to walk and take photos."],
  ["Active", "Hiking, rafting and cable cars for people who prefer to move."],
  ["Private", "Your own car, your own pace and a route built around your plans."],
];
const PALETTES = [
  ["#1b4d3e", "#2f7d6b", "#0e2a24", "#8fd3c8"],
  ["#2a6f97", "#61a5c2", "#1b3a57", "#bfe3f2"],
  ["#5b3a6b", "#e08a6a", "#2c1e4a", "#f7c59f"],
  ["#2d5016", "#6a994e", "#1a2e0c", "#c7e3a0"],
];

/* ---------- small pieces ---------- */
function Scene({ n = 0, className = "" }) {
  const [a, b, c, sky] = PALETTES[n % PALETTES.length];
  return (
    <svg className={`scene ${className}`} viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Landscape illustration">
      <defs>
        <linearGradient id={`s${n}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor={sky} />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#s${n})`} />
      <polygon points="0,200 90,90 170,190 250,70 340,180 400,130 400,300 0,300" fill={b} />
      <polygon points="0,240 120,150 220,230 320,140 400,220 400,300 0,300" fill={a} />
      <rect y="250" width="400" height="50" fill={c} opacity=".55" />
    </svg>
  );
}
const Stat = ({ icon, value, label }) => (
  <div className="stat"><span className="ico">{icon}</span><b>{value}</b><small>{label}</small></div>
);
const go = (path) => (e) => { e.preventDefault(); location.hash = path; window.scrollTo({ top: 0, behavior: "instant" }); };

function Header() {
  return (
    <header className="head">
      <a className="logo" href="#/" onClick={go("/")}>🎈 PERO TRAVEL</a>
      <nav>
        <a href="#/" onClick={go("/")}>Home</a>
        <a href="#/tours" onClick={go("/tours")}>Excursions</a>
        <a href="#/tour" onClick={go("/tour")}>Featured tour</a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <div className="logo dark">🎈 PERO TRAVEL</div>
      <div><b>Company</b><br />About us<br />Excursions<br />Reviews</div>
      <div><b>Contacts</b><br />+7 (900) 123-45-67<br />info@perotravel.com</div>
      <div><b>Address</b><br />12 Seaside Avenue<br />Adler, Sochi</div>
    </footer>
  );
}

function BookingForm({ title = "Have questions?" }) {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <section className="book">
      <Scene n={3} className="bg" />
      <div className="card form">
        <h2>{title}</h2>
        {sent ? (
          <p role="status">Thank you! We will contact you within one working day.</p>
        ) : (
          <form onSubmit={submit}>
            <input required placeholder="Your name" aria-label="Your name" />
            <input required type="tel" placeholder="Phone number" aria-label="Phone number" />
            <input type="email" placeholder="Email (optional)" aria-label="Email" />
            <button className="btn" type="submit">Send request</button>
          </form>
        )}
      </div>
    </section>
  );
}

const Reviews = () => (
  <section className="wrap">
    <h2 className="h">Reviews</h2>
    <div className="reviews">
      {REVIEWS.map((r, i) => (
        <article key={r.name} className="review">
          <Scene n={i + 1} className="avatar" />
          <div><b>{r.name}</b><small>{r.tour}</small><p>{r.text}</p></div>
        </article>
      ))}
    </div>
  </section>
);

const Gallery = () => (
  <section className="wrap">
    <h2 className="h">Gallery</h2>
    <div className="gallery">{[0, 1, 2, 3, 1, 2].map((n, i) => <Scene key={i} n={n + i} />)}</div>
  </section>
);

/* ---------- pages ---------- */
function Home() {
  return (
    <>
      <section className="hero">
        <Scene n={0} className="bg" />
        <div className="wrap hero-in">
          <h1>Travel with<br /><em>PERO TRAVEL</em></h1>
          <a className="btn" href="#/tours" onClick={go("/tours")}>Choose an excursion</a>
        </div>
      </section>

      <section className="wrap">
        <div className="row"><h2 className="h">Popular excursions</h2><a href="#/tours" onClick={go("/tours")}>See all</a></div>
        <div className="cards4">
          {TOURS.map((t, i) => (
            <article key={t.id} className="tile">
              <Scene n={i} />
              <div className="over">
                <b>{t.title}</b><small>{t.days} day · from ${t.price}</small>
                <a className="btn sm" href="#/tour" onClick={go("/tour")}>Details</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about wrap">
        <Scene n={1} className="pic" />
        <div className="note">
          <h2 className="h">About us</h2>
          <p>PERO TRAVEL organizes small-group excursions around Sochi, Abkhazia and the Caucasus mountains. Every route is led by a licensed local guide.</p>
          <p>We keep groups to 15 people, pick comfortable vehicles and plan time for photos and lunch, so you see the place and not only the road.</p>
        </div>
      </section>

      <section className="wrap">
        <h2 className="h">Types of excursions</h2>
        <div className="kinds">
          {KINDS.map(([k, d]) => (
            <div key={k} className="kind"><span className="ico">☀</span><div><b>{k}</b><p>{d}</p></div></div>
          ))}
        </div>
        <div className="center"><a className="btn" href="#/tours" onClick={go("/tours")}>Choose an excursion</a></div>
      </section>

      <Gallery />
      <Reviews />
      <BookingForm />
    </>
  );
}

function Tours() {
  const [q, setQ] = useState("");
  const [max, setMax] = useState(100);
  const [types, setTypes] = useState([]);
  const list = TOURS.filter((t) =>
    t.title.toLowerCase().includes(q.toLowerCase()) && t.price <= max && (!types.length || types.includes(t.type))
  );
  const flip = (t) => setTypes(types.includes(t) ? types.filter((x) => x !== t) : [...types, t]);
  return (
    <>
      <section className="hero short">
        <Scene n={1} className="bg" />
        <div className="wrap hero-in"><h1>OUR EXCURSIONS</h1></div>
      </section>
      <section className="wrap">
        <div className="card search">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name" aria-label="Search excursions" />
          <input type="date" aria-label="Date" />
          <select aria-label="Guests" defaultValue="2">{[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}</select>
          <button className="btn">Search</button>
        </div>
        <div className="split">
          <aside className="card filters">
            <h3>Filters</h3>
            <label>Max price: <b>${max}</b>
              <input type="range" min="20" max="100" step="5" value={max} onChange={(e) => setMax(+e.target.value)} />
            </label>
            <fieldset><legend>Type</legend>
              {TYPES.map((t) => (
                <label key={t} className="chk"><input type="checkbox" checked={types.includes(t)} onChange={() => flip(t)} /> {t}</label>
              ))}
            </fieldset>
            <button className="btn sm" onClick={() => { setQ(""); setMax(100); setTypes([]); }}>Reset</button>
          </aside>
          <div className="list">
            <h2 className="h">Hot tours</h2>
            {list.length === 0 && <p>No excursions match these filters. Try raising the price limit.</p>}
            {list.map((t) => (
              <article key={t.id} className="item">
                <Scene n={t.id} />
                <div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                  <small>{t.days} {t.days > 1 ? "days" : "day"} · {t.type}</small>
                </div>
                <div className="buy"><b>${t.price}</b><small>per person</small>
                  <a className="btn sm" href="#/tour" onClick={go("/tour")}>Book</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function Calendar() {
  const now = new Date();
  const [m, setM] = useState(new Date(now.getFullYear(), now.getMonth() + 1, 1));
  const [pick, setPick] = useState(null);
  const first = (m.getDay() + 6) % 7; // Monday first
  const count = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const open = (d) => [2, 4, 6].includes(new Date(m.getFullYear(), m.getMonth(), d).getDay());
  const shift = (n) => { setM(new Date(m.getFullYear(), m.getMonth() + n, 1)); setPick(null); };
  return (
    <div className="card cal">
      <div className="row">
        <button className="x" onClick={() => shift(-1)} aria-label="Previous month">‹</button>
        <b>{m.toLocaleString("en-US", { month: "long", year: "numeric" })}</b>
        <button className="x" onClick={() => shift(1)} aria-label="Next month">›</button>
      </div>
      <div className="grid7">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <small key={d}>{d}</small>)}
        {cells.map((d, i) => d ? (
          <button key={i} disabled={!open(d)} className={pick === d ? "day on" : "day"} onClick={() => setPick(d)}>{d}</button>
        ) : <span key={i} />)}
      </div>
      <p className="hint">{pick ? `Selected: ${m.toLocaleString("en-US", { month: "long" })} ${pick}` : "Departures on Tuesday, Thursday and Saturday."}</p>
    </div>
  );
}

function Tour() {
  const t = TOURS[0];
  return (
    <>
      <section className="hero">
        <Scene n={1} className="bg" />
        <div className="wrap hero-in">
          <small>Featured tour</small>
          <h1>{t.title.toUpperCase()}</h1>
          <a className="btn" href="#book" onClick={(e) => { e.preventDefault(); document.getElementById("book").scrollIntoView({ behavior: "smooth" }); }}>Book this tour</a>
        </div>
      </section>

      <section className="wrap">
        <h2 className="h">About the excursion</h2>
        <div className="split2">
          <p>{t.text} You leave Adler at 7:00 and return around 20:00. Lunch is not included, but we stop at a local restaurant with set menus from $8.</p>
          <div className="stats">
            <Stat icon="⏱" value="13 hours" label="Duration" />
            <Stat icon="👥" value="Up to 15" label="Group size" />
            <Stat icon="🚌" value="Minibus" label="Transport" />
          </div>
        </div>
      </section>

      <section className="wrap split2">
        <Scene n={1} className="pic" />
        <div><h2 className="h">Tour calendar</h2><Calendar /></div>
      </section>

      <section className="wrap">
        <h2 className="h">Tour program</h2>
        <div className="split2">
          <ol className="prog">
            <li><b>07:00</b> Pick-up in Adler and border crossing</li>
            <li><b>09:30</b> Gegsky Waterfall and Lake Ritsa</li>
            <li><b>13:00</b> Lunch in a local restaurant</li>
            <li><b>15:00</b> New Athos Monastery and the cave</li>
            <li><b>20:00</b> Return to Adler</li>
          </ol>
          <div className="gallery two"><Scene n={2} /><Scene n={3} /></div>
        </div>
      </section>

      <section className="wrap">
        <h2 className="h">Price per person</h2>
        <div className="stats">
          <Stat icon="$" value="$45" label="Adult" />
          <Stat icon="$" value="$30" label="Child 6–12" />
          <Stat icon="$" value="Free" label="Child under 6" />
          <Stat icon="$" value="$8" label="Lunch (optional)" />
        </div>
      </section>

      <section className="wrap">
        <h2 className="h">Useful information</h2>
        <div className="split2">
          <ul className="info">
            <li>Take your passport. Foreign citizens may need a visa for Abkhazia.</li>
            <li>Bring a jacket: it can be 10 °C cooler at the lake.</li>
            <li>Free cancellation up to 48 hours before departure.</li>
          </ul>
          <div className="note yellow">The route may change in bad weather. We will tell you the day before and offer an equal alternative.</div>
        </div>
      </section>

      <Gallery />
      <Reviews />
      <div id="book"><BookingForm title="Book this tour" /></div>
    </>
  );
}

export default function App() {
  const [route, setRoute] = useState(location.hash.replace("#", "") || "/");
  useEffect(() => {
    const on = () => setRoute(location.hash.replace("#", "") || "/");
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  const Page = route === "/tours" ? Tours : route === "/tour" ? Tour : Home;
  return (
    <>
      <Header />
      <main key={route} className="page"><Page /></main>
      <Footer />
    </>
  );
}
