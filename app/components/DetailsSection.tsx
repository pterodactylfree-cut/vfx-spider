const FACTS = [
  ["Release", "July 31, 2026"],
  ["Director", "Destin Daniel Cretton"],
  ["Writers", "Chris McKenna and Erik Sommers"],
  ["Story", "Set about four years after No Way Home"],
];
const CAST = [
  ["Tom Holland", "Peter Parker"], ["Zendaya", "MJ"], ["Jacob Batalon", "Ned"],
  ["Jon Bernthal", "Frank Castle (Punisher)"], ["Mark Ruffalo", "Bruce Banner (Hulk)"],
  ["Michael Mando", "Mac Gargan (Scorpion)"], ["Sadie Sink", "New to the series"],
  ["Tramell Tillman", "New to the series"],
];
const FILMS = [
  ["2002", "Spider-Man"], ["2004", "Spider-Man 2"], ["2007", "Spider-Man 3"],
  ["2012", "The Amazing Spider-Man"], ["2014", "The Amazing Spider-Man 2"],
  ["2017", "Spider-Man: Homecoming"], ["2019", "Spider-Man: Far From Home"],
  ["2021", "Spider-Man: No Way Home"], ["2026", "Spider-Man: Brand New Day"],
];
const MARVEL = [
  ["First comic appearance", "Amazing Fantasy #15, 1962"],
  ["Created by", "Stan Lee and Steve Ditko"],
  ["First MCU appearance", "Captain America: Civil War, 2016"],
];
const PHOTOS = ["1410160", "25811764", "22845447", "1367972", "1401620"];

function List({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div>
      <h3 style={{ color: "var(--red)", fontSize: 24, fontWeight: 900, margin: "48px 0 12px" }}>{title}</h3>
      <dl className="grid sm:grid-cols-2 gap-x-10">
        {rows.map(([a, b]) => (
          <div key={a + b} style={{ padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
            <dt style={{ fontWeight: 700 }}>{a}</dt>
            <dd style={{ color: "rgba(240,240,240,.6)", fontSize: 14 }}>{b}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function DetailsSection() {
  return (
    <section id="details" style={{ fontFamily: "sans-serif", padding: "96px 20px" }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="red-gradient" style={{ fontSize: "clamp(36px, 8vw, 80px)", fontWeight: 900 }}>All details</h2>
        <List title="The film" rows={FACTS} />
        <List title="Cast" rows={CAST} />
        <List title="Marvel background" rows={MARVEL} />
        <List title="Spider-Man films in order" rows={FILMS} />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2" style={{ marginTop: 48 }}>
          {PHOTOS.map((p) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={p} src={`/gallery%20section/${p}.webp`} alt="" loading="lazy"
              style={{ width: "100%", height: "100%", aspectRatio: "4 / 3", objectFit: "cover" }} />
          ))}
        </div>
        <p style={{ marginTop: 32, fontSize: 12, opacity: 0.5 }}>Unofficial fan site. Not affiliated with Marvel or Sony.</p>
      </div>
    </section>
  );
}
