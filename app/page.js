import Link from 'next/link';
import Intro from '@/components/Intro';
import { CONTACT, TICKER, WHAT, STATS, SIGHTINGS } from '@/lib/site';

const seat = CONTACT.discord || `mailto:${CONTACT.email}?subject=A%20seat%20at%20the%20table`;

export default function Home() {
  return (
    <main className="brand">
      <Intro />

      <section className="b-hero">
        <img src="/img/table.jpg" alt="Six players in green berets and merit badge sashes around a game table" />
        <div className="b-tick">{TICKER.map(t => <span key={t}>{t}</span>)}</div>
        <h1><b>Tabletop games</b><br />for <span className="chip" aria-hidden="true" /> real tables</h1>
      </section>

      <section className="pnl" id="games">
        <div className="b-split">
          <figure className="b-fig"><img src="/img/table-detail.jpg" alt="Dice bag, dice tray and a prop book on a checkered tablecloth" loading="lazy" /></figure>
          <div>
            <span className="k">What we do</span>
            <h2 className="b-h">We run tabletop games for anyone who will sit down. In person at conventions, online from our kitchen, and always with too many props.</h2>
            <div className="b-cols">
              {WHAT.map(([t, d], i) => (
                <div key={t}><h3>{t}<i>{i + 1}</i></h3><p>{d}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="b-tiles">
        <a href="#cons" className="b-tile"><img src="/img/tile-games.jpg" alt="" loading="lazy" /><span><small>Tables</small><b>Games we run</b></span></a>
        <a href="#cons" className="b-tile"><img src="/img/con-floor.jpg" alt="" loading="lazy" /><span><small>On the road</small><b>Conventions</b></span></a>
      </section>

      <section className="pnl" id="cons">
        <div className="b-two">
          <div className="b-stick">
            <span className="k">Sightings</span>
            <h2 className="b-h light">Where to find us next</h2>
            <p className="b-note">Convention schedules, online tables, and what we are making. If it has a date, it is here.</p>
          </div>
          <div className="b-cards">
            {SIGHTINGS.map((s, i) => (
              <article key={s.title} className={i % 2 ? 'odd' : ''}>
                <p>{s.body}</p>
                <div><h3>{s.href ? <a href={s.href} target="_blank" rel="noopener">{s.title}</a> : s.title}</h3><small>{s.kind} · {s.where}</small></div>
                <i aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pnl" id="content">
        <span className="k">Who is behind the screen</span>
        <h2 className="b-h light">Not a studio.<br />A kitchen table.</h2>
        <div className="b-people">
          <figure><img src="/img/alex.jpg" alt="Alex" loading="lazy" /><figcaption><b>Alex</b>Keeper. Goes by MsElderThing at cons.</figcaption></figure>
          <figure><img src="/img/faire.jpg" alt="Curtis" loading="lazy" /><figcaption><b>Curtis</b>Dungeon Master.</figcaption></figure>
          <figure><img src="/img/con-floor.jpg" alt="On a convention floor" loading="lazy" /><figcaption><b>The crew</b>Starts them young.</figcaption></figure>
        </div>
        <div className="b-say">
          <p>We are Alex and Curtis, from Niles, Michigan. We homeschool, we run games at conventions, we review games on That&apos;s a Crit, and we write the scenarios we wish somebody would run for us.</p>
          <div className="b-stats">
            {STATS.map(([n, l, d]) => (
              <div key={l}><div><b>{n}</b><span>{l}</span></div><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="pnl b-shop">
        <div>
          <span className="k">Also</span>
          <h2 className="b-h light">The school shop</h2>
        </div>
        <p>We sell classroom-tested games to schools, libraries, and homeschool co-ops. Played at our table first, scored by our kids, and paid for by purchase order.</p>
        <Link href="/shop" className="b-btn dark">Visit the shop</Link>
      </section>

      <section className="b-cta" id="contact">
        <span className="k">Pull up a chair</span>
        <h2>Want a seat at the table?<br />Start a conversation now.</h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}><a href={seat} className="b-btn" target="_blank" rel="noopener">{CONTACT.discord ? 'Join the Discord' : 'Email us'}</a>{CONTACT.instagram && <a href={CONTACT.instagram} className="b-btn line" target="_blank" rel="noopener">Instagram</a>}</div>
      </section>
    </main>
  );
}
