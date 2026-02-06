import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-scroll'
import { HiArrowRight, HiChat, HiChevronLeft, HiChevronRight } from 'react-icons/hi'
import styles from './Hero.module.css'

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&q=80',
    alt: 'Circuit board close-up',
  },
  {
    image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=1920&q=80',
    alt: 'FPGA development board',
  },
  {
    image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?w=1920&q=80',
    alt: 'Semiconductor chip',
  },
  {
    image: 'https://images.unsplash.com/photo-1562976540-1502c2145186?w=1920&q=80',
    alt: 'Hardware engineering',
  },
]

const SLIDE_INTERVAL = 5000

export default function Hero() {
  const [current, setCurrent] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(nextSlide, SLIDE_INTERVAL)
    return () => clearInterval(timer)
  }, [nextSlide])

  return (
    <section className={styles.hero} id="hero">
      {/* Background Slides */}
      <div className={styles.slideContainer}>
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`${styles.slide} ${i === current ? styles.slideActive : ''}`}
          >
            <img src={slide.image} alt={slide.alt} />
          </div>
        ))}
        <div className={styles.slideOverlay} />
      </div>

      {/* Slide Controls */}
      <button className={`${styles.slideBtn} ${styles.slidePrev}`} onClick={prevSlide} aria-label="Previous slide">
        <HiChevronLeft />
      </button>
      <button className={`${styles.slideBtn} ${styles.slideNext}`} onClick={nextSlide} aria-label="Next slide">
        <HiChevronRight />
      </button>

      {/* Slide Indicators */}
      <div className={styles.indicators}>
        {slides.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          FPGA & ASIC 설계 전문 기업
        </div>
        <h1 className={styles.title}>
          반도체 설계의 미래를
          <br />
          <span className={styles.highlight}>SILOGIC</span>이 만듭니다
        </h1>
        <p className={styles.subtitle}>
          FPGA 설계 · ASIC 개발 · SoC 통합 · 하드웨어 프로토타이핑
        </p>
        <div className={styles.buttons}>
          <Link to="services" smooth duration={500} offset={-80} className={styles.btnPrimary}>
            서비스 보기 <HiArrowRight />
          </Link>
          <Link to="contact" smooth duration={500} offset={-80} className={styles.btnSecondary}>
            <HiChat /> 문의하기
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <div className={styles.mouse}>
          <div className={styles.wheel} />
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  )
}
