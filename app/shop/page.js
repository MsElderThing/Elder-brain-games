import Link from 'next/link';
import { getSession } from '@/lib/supabase/server';
import { GRADES, ageText, panelNotes } from '@/lib/catalog';
import Art from '@/components/Art';
import Tentacles from '@/components/Tentacles';
import { PHOTOS, NOTE, NUMBERS, CAPTIONS } from '@/lib/site';
import { money } from '@/lib/roles';
import AddButton from '@/components/AddButton';

function Chapter({ n, roman, children }) {
  return (
    <section className="wrap chapter">
      <div className="idx"><b>{roman}</b><span>{n} / 4</span></div>
      <div className="body">{children}</div>
    </section>
  );
}

export const metadata = { title: "The school shop" };
export default async function Shop() {
  const { supabase, profile } = await getSession();
  const { data: games } = await supabase.from('games').select('*').eq('approved', true).order('score', { ascending: false, nullsFirst: false });
  const all = games || [];
  const pick = all[0];
  const notes = pick ? panelNotes(pick) : [];
  return (
    <main className="content gutter ink">
      <div className="wrap">
        <section className="hero">
          {PHOTOS.hero ? <img className="bg" src={PHOTOS.hero} alt="Six players in green berets and merit badge sashes around a game table with a checkered cloth" /> : <Tentacles />}
          <span className="stamp">Kid tested · Teacher approved</span>
          {PHOTOS.hero && <span className="cap">{CAPTIONS.hero}</span>}
        </section>
        <div className="lead">
          <h1>Games your students <span className="chip" aria-hidden="true" /> will <b>beg to play again.</b></h1>
          <div>
            <p>Picked by teachers, scored by our kids, shipped with a lesson plan. Schools pay by purchase order.</p>
            <div className="cta"><Link href="/catalog" className="btn">Shop by grade</Link><Link href="/for-schools" className="btn ghost">How quotes work</Link></div>
          </div>
        </div>
        <div className="nums">
          {NUMBERS.map(([n, l]) => <div key={n}><b>{n}</b><span>{l}</span></div>)}
        </div>
      </div>

      <Chapter n={1} roman="I">
        <header><h2>Shop by grade</h2><span className="note">Teachers think in grades. So do we.</span></header>
        <div className="split">
          <div className="rows">
            {GRADES.map(g => (
              <Link key={g.key} href={`/catalog?f=${encodeURIComponent(g.key)}`}>
                <b>{g.label}</b><span>{g.sub}</span><i aria-hidden="true">&rarr;</i>
              </Link>
            ))}
          </div>
          <figure className="ph wide"><img src="/img/table-detail.jpg" alt="Dice bag, dice tray and a prop book on a checkered tablecloth" loading="lazy" /><figcaption>{CAPTIONS.detail}</figcaption></figure>
        </div>
      </Chapter>

      <Chapter n={2} roman="II">
        <div className="split flip">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h2>School money</h2>
            <p className="big">Your business office does not want a shopping cart.</p>
            <p style={{ maxWidth: '54ch', fontSize: '1.08rem' }}>It wants a quote with a W-9 attached, a PO number, and thirty days to pay. So that is how this shop works. Build the quote, send it down the hall, and we ship when they say yes.</p>
            <Link href="/for-schools" className="more">How quotes and POs work</Link>
          </div>
          <figure className="ph tall"><img src="/img/alex.jpg" alt="Alex" loading="lazy" /><figcaption>{CAPTIONS.alex}</figcaption></figure>
        </div>
      </Chapter>

      <Chapter n={3} roman="III">
        {!pick && (
          <div className="shelf">
            <div>
              <span className="kicker">The shelf</span>
              <h2 style={{ marginTop: 10 }}>The first games are being played right now.</h2>
              <p className="lede" style={{ marginTop: 14 }}>Every game we sell gets demoed at our table and scored by our kids before it goes up. The first round is in review. Leave your email and we'll tell you the day the shelf opens, or send us the game you wish your classroom had.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Link href="/signup?role=teacher" className="btn">Tell me when it opens</Link>
              <Link href="/publishers" className="btn ghost">I make games</Link>
            </div>
          </div>
        )}
        {pick && (
          <div className="feature">
            <div className="art"><Art game={pick} /></div>
            <div className="body">
              <span className="kicker">Top of the shelf</span>
              <h2 style={{ marginTop: 8 }}>{pick.title}</h2>
              <p>{pick.description || `${pick.teaches}. ${ageText(pick)}, ${pick.play_minutes} minutes, ${pick.players_min} to ${pick.players_max} players.`}</p>
              <div className="score">
                <span className="t">Kid panel · {pick.score} / 25</span>
                {notes.map((n, i) => <span key={i} style={{ gridColumn: '1/-1' }}>{n.name}{n.age ? `, ${n.age}` : ''}: “{n.quote}”</span>)}
              </div>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 18, flexWrap: 'wrap' }}>
                <span className="price">{money(pick.msrp)}</span>
                <AddButton game={pick} role={profile?.role} />
                <Link href={`/games/${pick.slug}`} className="btn ghost sm">See the lesson plan</Link>
              </div>
            </div>
          </div>
        )}
      </Chapter>

      <Chapter n={4} roman="IV">
        <div className="letter">
          <div className="pair">
            <figure className="ph"><img src="/img/con-floor.jpg" alt="On a convention floor with the youngest member of the team" loading="lazy" /></figure>
            <figure className="ph"><img src="/img/faire.jpg" alt="At a renaissance faire, in costume" loading="lazy" /></figure>
          </div>
          <div>
            <span className="date">{NOTE.date} · from the kitchen table</span>
            <h3>{NOTE.title}</h3>
            <p>{NOTE.body}</p>
            <p className="sig">{NOTE.sig}</p>
          </div>
        </div>
      </Chapter>

      <section className="wrap strip">
        <span className="kicker">Who we work with</span>
        <Link href="/signup?role=teacher">Teachers</Link>
        <Link href="/signup?role=district">Districts and schools</Link>
        <Link href="/signup?role=nonprofit">Libraries and non-profits</Link>
        <Link href="/signup?role=individual">Families and co-ops</Link>
        <Link href="/publishers">Publishers</Link>
      </section>
    </main>
  );
}
