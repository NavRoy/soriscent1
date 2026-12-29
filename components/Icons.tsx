const S=(c:React.ReactNode)=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{c}</svg>;
export const I:Record<string,JSX.Element>={
search:S(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>),
user:S(<><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></>),
heart:S(<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>),
bag:S(<><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8a3 3 0 0 1 6 0"/></>),
grid:<svg viewBox="0 0 24 24" fill="currentColor">{[5,12,19].flatMap(y=>[5,12,19].map(x=><circle key={x+"-"+y} cx={x} cy={y} r="2"/>))}</svg>,
menu:S(<path d="M4 7h16M4 12h16M4 17h16"/>),
close:S(<path d="M6 6l12 12M18 6L6 18"/>),
chev:S(<path d="m6 9 6 6 6-6"/>),
left:S(<path d="m15 6-6 6 6 6"/>),
right:S(<path d="m9 6 6 6-6 6"/>),
shield:S(<><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m9 12 2 2 4-4"/></>),
gift:S(<><rect x="3" y="9" width="18" height="12" rx="1"/><path d="M12 9v12M3 13h18"/><path d="M12 9c-3 0-5-4-2-4s2 4 2 4zm0 0c3 0 5-4 2-4s-2 4-2 4z"/></>),
sun:S(<><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></>),
drop:S(<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>),
leaf:S(<><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-5 6-8 10-10"/></>),
};
export const Mark=()=><svg viewBox="0 0 40 32" className="mk"><path d="M2 30 14 10l8 12 6-8 10 16z" fill="#6b4126"/><path d="M14 10l-4 7 4-3 3 4z" fill="#c9a267"/><path d="M2 30 14 14l8 12" fill="none" stroke="#c9a267" strokeWidth="1.2"/></svg>;
