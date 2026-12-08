import Link from 'next/link';
import { CONTACT } from '@/lib/site';

export default function Footer() {
  const social = [['Discord', CONTACT.discord], ['Instagram', CONTACT.instagram], ['YouTube', CONTACT.youtube], ['Podcast', CONTACT.podcast]].filter(([, u]) => u);
  return (
    <footer className="ftr">
      <div className="a">
        <h3>We run games,<br />make things,<br />and show up.</h3>
        <a className="mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        {social.length > 0 && <div className="soc">{social.map(([l, u]) => <a key={l} href={u} target="_blank" rel="noopener">{l}</a>)}</div>}
      </div>
      <div className="b">
        <div><b>Elder Brain Games</b><span>Niles, Michigan</span></div>
        <ul>
          <li><Link href="/shop">The school shop</Link></li>
          <li><Link href="/for-schools">Quotes and purchase orders</Link></li>
          <li><Link href="/publishers">Bring us your game</Link></li>
        </ul>
      </div>
    </footer>
  );
}
