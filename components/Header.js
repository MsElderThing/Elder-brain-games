'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ROLE_NAV, ROLE_LABEL } from '@/lib/roles';
import { createClient } from '@/lib/supabase/client';

// The numerals are the page order, the way a module numbers its chapters.
const NAV = [['/catalog', 'Shop by grade', 'I'], ['/catalog?f=Kits', 'Kits', 'II'], ['/for-schools', 'For schools', 'III'], ['/publishers', 'For publishers', 'IV']];

export default function Header({ profile }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const role = profile?.role;
  async function signOut() { await createClient().auth.signOut(); router.push('/'); router.refresh(); }
  const isOn = href => href.split('?')[0] === path && (href.includes('?') ? false : true);
  return (
    <>
      <header className="hdr gutter">
        <div className="row wrap">
          <Link href="/" className="brand"><img src="/logo.jpg" alt="Elder Brain Games" /></Link>
          <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
            {NAV.map(([h, l, n]) => <Link key={h} href={h} className={isOn(h) ? 'on' : ''}>{l}<sup>{n}</sup></Link>)}
            {role && <Link href={ROLE_NAV[role][0][0]} className="on">My account</Link>}
            {!role && <Link href="/signin">Sign in<sup>V</sup></Link>}
          </nav>
          <div className="right">
            {profile ? (
              <><span className="who"><b>{profile.orgs?.name || profile.full_name}</b> · {ROLE_LABEL[role]}</span><button className="btnlink" onClick={signOut}>Sign out</button></>
            ) : (
              <Link href="/signup" className="join">Create account</Link>
            )}
            <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? 'Close' : 'Menu'}</button>
          </div>
        </div>
      </header>
      {role && (ROLE_NAV[role] || []).length > 1 && (
        <div className="subnav gutter"><div className="row wrap">
          <span className="lab">{role === 'publisher' ? 'Publisher' : role === 'admin' ? 'Staff' : 'Your account'}</span>
          {ROLE_NAV[role].map(([h, l]) => <Link key={h} href={h} className={path === h ? 'on' : ''}>{l}</Link>)}
        </div></div>
      )}
    </>
  );
}
