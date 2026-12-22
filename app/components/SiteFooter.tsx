import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return <footer className="site-footer" aria-label="Faddey Inn footer">
    <div className="site-footer-main">
      <div className="site-footer-brand"><Link href="/" aria-label="Faddey Inn home"><Image src="/faddey-logo-cream.png" alt="Faddey Inn" width={859} height={1163}/></Link><p>A restful stay in Nazareth.<br/>A starting point for the south.</p><a className="footer-enquiry" href="https://wa.me/917200864304?text=Hello%20Faddey%20Inn%2C%20please%20share%20room%20availability%20and%20rates.">Plan your stay on WhatsApp</a></div>
      <nav className="site-footer-links" aria-label="Footer navigation"><h2>Make yourself at home</h2><Link href="/#about">About Faddey Inn</Link><Link href="/#rooms">Rooms & amenities</Link><Link href="/#discovery-map">Discovery map</Link><Link href="/#experiences">Places to explore</Link><Link href="/blogs">Blogs & travel guides</Link></nav>
      <div className="site-footer-contact"><h2>Come find us</h2><address>35/9, First St, YMCA Square<br/>Vazhaiyadi, Nazareth<br/>Tamil Nadu 628617</address><a className="footer-directions" href="https://www.google.com/maps/search/?api=1&query=Faddey+Inn+35%2F9+YMCA+Square+Nazareth+628617" target="_blank" rel="noreferrer">Get directions</a><a className="footer-phone" href="tel:+917200864304">+91 72008 64304</a><span className="footer-contact-note">Call or WhatsApp for room enquiries</span></div>
    </div>
    <div className="site-footer-bottom"><p>© {new Date().getFullYear()} Faddey Inn. All rights reserved.</p><p>Nazareth · Thoothukudi · Tamil Nadu</p><p className="site-credit">Developed by <a href="https://www.instagram.com/abishuablessmic/?utm_source=faddeyinn&utm_medium=referral&utm_campaign=site_credit&utm_content=footer" target="_blank" rel="noopener">Abishua Blessmic</a></p><a href="#top">Back to top</a></div>
  </footer>;
}
