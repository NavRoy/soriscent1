import Link from "next/link";import Newsletter from "./Newsletter";import SoonLink from "./SoonLink";import {EMAIL,WA,INSTA,FOUNDER} from "@/lib/site";
const ig=<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1"/></svg>;
export default function Footer(){return(<footer id="contact"><svg className="ft-ridge" viewBox="0 0 1440 90" preserveAspectRatio="none"><path d="M0 90V52L240 18 480 56 760 8 1040 50 1260 22 1440 56V90Z" fill="#2a1810"/></svg>
<div className="ft"><div className="wrap"><div className="fx">
<div className="fx-brand"><div className="logo big">SORISCENT<sup>TM</sup></div><p>Fine fragrances in travel-friendly 30 ml bottles.</p>
<a href={WA} target="_blank" rel="noreferrer">WhatsApp: +91 73370 90949</a><a href={`mailto:${EMAIL}`}>{EMAIL}</a>
<div className="fx-soc"><a href={INSTA} target="_blank" rel="noreferrer" aria-label="Soriscent on Instagram">{ig}<span>Brand</span></a><a href={FOUNDER} target="_blank" rel="noreferrer" aria-label="Founder on Instagram">{ig}<span>Founder</span></a></div></div>
<div><h4>Shop</h4><Link href="/collections">All fragrances</Link><Link href="/collections?f=fresh">Fresh</Link><Link href="/collections?f=oud">Oud</Link><Link href="/collections?c=attar">Attars (soon)</Link><Link href="/collections?c=branded">Branded (soon)</Link></div>
<div><h4>Information</h4><Link href="/about">About us</Link><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link><SoonLink l="Shipping and returns"/></div>
<div><h4>Support</h4><Link href="/contact">Contact us</Link><Link href="/faqs">FAQs</Link><SoonLink l="Order tracking"/></div>
<div className="fx-news"><h4>Stay in the loop</h4><p>Be the first to hear about new launches.</p><Newsletter/></div></div>
<div className="fx-safe"><b>A quick safety note</b><p>Soriscent will never ask for your OTP, card details or UPI PIN. This website does not take payments. If in doubt, contact us on the number or email above.</p></div>
<svg className="fx-mark" viewBox="0 0 1200 170" aria-hidden><text x="0" y="145" textLength="1120" lengthAdjust="spacingAndGlyphs">SORISCENT</text><text className="tm" x="1132" y="55">TM</text></svg>
<div className="ft-bot"><span>© 2026 A Soriscents LLP. All rights reserved.</span><a href="#top">Back to top ↑</a></div></div></div></footer>)}
