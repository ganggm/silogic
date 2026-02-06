import { useState } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { HiLocationMarker, HiPhone, HiMail, HiClock } from 'react-icons/hi'
import styles from './Contact.module.css'

const contactInfo = [
  {
    icon: <HiLocationMarker />,
    title: '주소',
    details: ['경기도 성남시 분당구', '판교로 256번길 25, 12층'],
  },
  {
    icon: <HiPhone />,
    title: '전화',
    details: ['031-000-0000', 'FAX: 031-000-0001'],
  },
  {
    icon: <HiMail />,
    title: '이메일',
    details: ['info@silogic.co.kr', 'sales@silogic.co.kr'],
  },
  {
    icon: <HiClock />,
    title: '영업시간',
    details: ['월~금: 09:00 - 18:00', '토/일/공휴일 휴무'],
  },
]

export default function Contact() {
  const [headerRef, headerVisible] = useScrollAnimation(0.1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('문의해 주셔서 감사합니다. 빠른 시일 내에 연락드리겠습니다.')
    setFormData({ name: '', email: '', company: '', subject: '', message: '' })
  }

  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <div
          ref={headerRef}
          className={`${styles.header} ${headerVisible ? styles.visible : ''}`}
        >
          <span className={styles.label}>Contact</span>
          <h2 className="sectionTitle">문의하기</h2>
          <p className="sectionSubtitle">
            프로젝트에 대해 상담을 원하시면 언제든지 연락해 주세요.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Contact Info */}
          <div className={styles.infoSection}>
            <div className={styles.infoCards}>
              {contactInfo.map((info, i) => (
                <div key={i} className={styles.infoCard}>
                  <div className={styles.infoIcon}>{info.icon}</div>
                  <div>
                    <h4>{info.title}</h4>
                    {info.details.map((d, j) => (
                      <p key={j}>{d}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="name">이름 *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="홍길동"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">이메일 *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@company.com"
                  required
                />
              </div>
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="company">회사명</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="회사명을 입력하세요"
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="subject">문의 유형</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                >
                  <option value="">선택하세요</option>
                  <option value="fpga">FPGA 설계</option>
                  <option value="asic">ASIC 개발</option>
                  <option value="soc">SoC 통합</option>
                  <option value="prototype">프로토타이핑</option>
                  <option value="other">기타</option>
                </select>
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message">문의 내용 *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="프로젝트에 대해 자유롭게 설명해 주세요."
                rows={5}
                required
              />
            </div>
            <button type="submit" className={styles.submitBtn}>
              문의 보내기
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
