import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { useCountUp } from '../../hooks/useCountUp'
import { HiChip, HiLightningBolt, HiGlobe, HiShieldCheck } from 'react-icons/hi'
import styles from './About.module.css'

const stats = [
  { number: 2015, suffix: '', label: '설립연도', isYear: true },
  { number: 150, suffix: '+', label: '완료 프로젝트' },
  { number: 40, suffix: '+', label: '글로벌 파트너' },
  { number: 98, suffix: '%', label: '고객 만족도' },
]

const strengths = [
  {
    icon: <HiChip />,
    title: 'FPGA 설계',
    desc: 'Xilinx, Intel FPGA 등 다양한 플랫폼에서의 검증된 설계 역량',
  },
  {
    icon: <HiLightningBolt />,
    title: 'ASIC 개발',
    desc: 'RTL 설계부터 검증, 합성까지 Full-Turnkey ASIC 개발 서비스',
  },
  {
    icon: <HiGlobe />,
    title: 'SoC 통합',
    desc: 'ARM 기반 SoC 설계 및 IP 통합, 시스템 최적화 솔루션',
  },
  {
    icon: <HiShieldCheck />,
    title: '품질 보증',
    desc: 'ISO 9001 기반 체계적인 설계 검증 및 품질 관리 프로세스',
  },
]

function StatItem({ number, suffix, label, isYear, shouldStart }) {
  const count = useCountUp(number, isYear ? 1500 : 2000, shouldStart)
  return (
    <div className={styles.statItem}>
      <span className={styles.statNumber}>
        {count}
        {suffix}
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

export default function About() {
  const [sectionRef, isVisible] = useScrollAnimation(0.1)
  const [statsRef, statsVisible] = useScrollAnimation(0.3)

  return (
    <section className={styles.about} id="about">
      <div className="container">
        <div
          ref={sectionRef}
          className={`${styles.header} ${isVisible ? styles.visible : ''}`}
        >
          <span className={styles.label}>About Us</span>
          <h2 className="sectionTitle">회사 소개</h2>
          <p className="sectionSubtitle">
            SILOGIC은 FPGA/ASIC 하드웨어 칩 설계 분야의 전문 기업으로,
            고객의 혁신적인 아이디어를 실리콘으로 구현합니다.
          </p>
        </div>

        <div className={styles.vision}>
          <div className={styles.visionCard}>
            <h3>Vision</h3>
            <p>
              반도체 설계 기술로 더 나은 세상을 만들어갑니다.
              최첨단 하드웨어 솔루션을 통해 고객과 함께 성장하며,
              글로벌 반도체 생태계의 핵심 파트너가 되겠습니다.
            </p>
          </div>
          <div className={styles.visionCard}>
            <h3>Mission</h3>
            <p>
              혁신적인 칩 설계와 철저한 검증으로 고객에게 최고의 가치를 전달합니다.
              끊임없는 기술 연구와 인재 양성으로 반도체 설계의 새로운 기준을 제시합니다.
            </p>
          </div>
        </div>

        <div className={styles.strengths}>
          {strengths.map((item, i) => (
            <div key={i} className={styles.strengthCard}>
              <div className={styles.strengthIcon}>{item.icon}</div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div
          ref={statsRef}
          className={`${styles.stats} ${statsVisible ? styles.visible : ''}`}
        >
          {stats.map((stat, i) => (
            <StatItem key={i} {...stat} shouldStart={statsVisible} />
          ))}
        </div>
      </div>
    </section>
  )
}
