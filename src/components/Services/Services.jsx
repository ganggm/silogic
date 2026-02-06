import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { HiChip, HiCube, HiServer, HiTemplate, HiArrowRight } from 'react-icons/hi'
import styles from './Services.module.css'

const services = [
  {
    icon: <HiChip />,
    title: 'FPGA Design & Development',
    subtitle: 'FPGA 설계 및 개발',
    desc: 'Xilinx(AMD), Intel(Altera) 등 주요 FPGA 플랫폼에서의 커스텀 로직 설계, IP 코어 개발, 고속 인터페이스 구현 서비스를 제공합니다.',
    features: ['RTL Design & Simulation', 'Timing Closure', 'High-Speed Interface', 'IP Core Development'],
  },
  {
    icon: <HiCube />,
    title: 'ASIC Design & Verification',
    subtitle: 'ASIC 설계 및 검증',
    desc: '스펙 정의부터 테이프아웃까지 Full-Turnkey ASIC 설계 서비스를 제공하며, UVM 기반의 체계적인 검증 방법론을 적용합니다.',
    features: ['RTL to GDS', 'UVM Verification', 'DFT & BIST', 'Tape-out Support'],
  },
  {
    icon: <HiServer />,
    title: 'SoC Integration',
    subtitle: 'SoC 통합 설계',
    desc: 'ARM 기반 프로세서와 커스텀 IP를 통합한 SoC 설계, 버스 아키텍처 구성, 임베디드 소프트웨어 개발을 지원합니다.',
    features: ['ARM-based SoC', 'Bus Architecture', 'IP Integration', 'Firmware Development'],
  },
  {
    icon: <HiTemplate />,
    title: 'Hardware Prototyping',
    subtitle: '하드웨어 프로토타이핑',
    desc: 'FPGA 기반 하드웨어 프로토타이핑으로 ASIC 설계 전 기능 검증, 성능 평가, 소프트웨어 조기 개발 환경을 제공합니다.',
    features: ['Rapid Prototyping', 'Performance Evaluation', 'Pre-silicon Validation', 'SW Development Kit'],
  },
]

export default function Services() {
  const [sectionRef, isVisible] = useScrollAnimation(0.1)

  return (
    <section className={styles.services} id="services">
      <div className="container">
        <div
          ref={sectionRef}
          className={`${styles.header} ${isVisible ? styles.visible : ''}`}
        >
          <span className={styles.label}>Services</span>
          <h2 className="sectionTitle">서비스 & 솔루션</h2>
          <p className="sectionSubtitle">
            SILOGIC은 하드웨어 설계의 전 과정을 아우르는 통합 솔루션을 제공합니다.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index }) {
  const [ref, isVisible] = useScrollAnimation(0.2)

  return (
    <div
      ref={ref}
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.cardIcon}>{service.icon}</div>
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <span className={styles.cardSubtitle}>{service.subtitle}</span>
      <p className={styles.cardDesc}>{service.desc}</p>
      <ul className={styles.featureList}>
        {service.features.map((feature, i) => (
          <li key={i}>
            <HiArrowRight className={styles.featureArrow} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  )
}
