import { Link } from 'react-scroll'
import { FaLinkedinIn, FaGithub, FaYoutube, FaEnvelope } from 'react-icons/fa'
import styles from './Footer.module.css'

const quickLinks = [
  { to: 'about', label: 'About' },
  { to: 'services', label: 'Services' },
  { to: 'technology', label: 'Technology' },
  { to: 'portfolio', label: 'Portfolio' },
  { to: 'contact', label: 'Contact' },
]

const socialLinks = [
  { icon: <FaLinkedinIn />, label: 'LinkedIn', href: '#' },
  { icon: <FaGithub />, label: 'GitHub', href: '#' },
  { icon: <FaYoutube />, label: 'YouTube', href: '#' },
  { icon: <FaEnvelope />, label: 'Email', href: 'mailto:info@silogic.co.kr' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Company Info */}
          <div className={styles.company}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>S</span>
              <span className={styles.logoText}>SILOGIC</span>
            </div>
            <p className={styles.companyDesc}>
              FPGA/ASIC 하드웨어 칩 설계 전문 기업
              <br />
              Designing the Future of Silicon
            </p>
            <div className={styles.socials}>
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className={styles.socialLink}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.links}>
            <h4>Quick Links</h4>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    smooth
                    duration={500}
                    offset={-80}
                    className={styles.footerLink}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className={styles.links}>
            <h4>Services</h4>
            <ul>
              <li><span className={styles.footerLink}>FPGA Design</span></li>
              <li><span className={styles.footerLink}>ASIC Development</span></li>
              <li><span className={styles.footerLink}>SoC Integration</span></li>
              <li><span className={styles.footerLink}>HW Prototyping</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.links}>
            <h4>Contact</h4>
            <ul>
              <li><span className={styles.footerLink}>경기도 성남시 분당구</span></li>
              <li><span className={styles.footerLink}>031-000-0000</span></li>
              <li><span className={styles.footerLink}>info@silogic.co.kr</span></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} SILOGIC. All rights reserved.</p>
          <div className={styles.bottomLinks}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
