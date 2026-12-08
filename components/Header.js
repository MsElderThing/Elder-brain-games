'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ROLE_NAV, ROLE_LABEL } from '@/lib/roles';
import { createClient } from '@/lib/supabase/client';

const NAV = [['/#games', 'Games'], ['/#cons', 'Sightings'], ['/#content', 'About'], ['/shop', 'Shop'], ['/#contact', 'Contact']];

export default function Header({ profile }) {
  const path = usePathname(); const router = useRouter(); const [open, setOpen] = useState(false);
  const role = profile?.role;
  const inShop = path !== '/';
  async function signOut() { await createClient().auth.signOut(); router.push('/'); router.refresh(); }
  return (
    <>
      <header className="hdr">
        <Link href="/" className="brand"><img src="/logo.jpg" alt="Elder Brain Games" /></Link>
        <nav className={open ? 'open' : ''} onClick={() => setOpen(false)}>
          {NAV.map(([h, l]) => <Link key={h} href={h} className={h === '/shop' && inShop ? 'on' : ''}>{l}</Link>)}
          {role && <Link href={ROLE_NAV[role][0][0]}>My account</Link>}
          {!role && inShop && <Link href="/signin">Sign in</Link>}
        </nav>
        <div className="right">
          {profile && <><span className="who"><b>{profile.orgs?.name || profile.full_name}</b> · {ROLE_LABEL[role]}</span><button className="btnlink" onClick={signOut}>Sign out</button></>}
          <button className={'burger' + (open ? ' x' : '')} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}><i /><i /></button>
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
