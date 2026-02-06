import { useState } from 'react'
import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import { HiExternalLink } from 'react-icons/hi'
import styles from './Portfolio.module.css'

const categories = ['All', 'FPGA', 'ASIC', 'SoC']

const projects = [
  {
    title: '5G 기지국 신호처리 FPGA',
    category: 'FPGA',
    desc: '5G NR 기지국용 디지털 빔포밍 및 신호처리 FPGA 설계. Xilinx Zynq UltraScale+ 기반.',
    tags: ['Xilinx', '5G', 'Beamforming', 'DSP'],
  },
  {
    title: 'AI 추론 가속기 ASIC',
    category: 'ASIC',
    desc: 'Edge AI 디바이스용 저전력 고성능 신경망 추론 가속기 칩 설계. 7nm 공정.',
    tags: ['7nm', 'AI/ML', 'NPU', 'Low Power'],
  },
  {
    title: 'Automotive SoC Platform',
    category: 'SoC',
    desc: 'ADAS 및 자율주행 차량용 ARM 기반 SoC 플랫폼 설계. ISO 26262 ASIL-B 인증.',
    tags: ['ARM', 'ADAS', 'ISO 26262', 'Automotive'],
  },
  {
    title: '고속 네트워크 패킷 프로세서',
    category: 'FPGA',
    desc: '100Gbps 네트워크 패킷 처리용 FPGA 솔루션. P4 프로그래머블 파이프라인 구현.',
    tags: ['Intel FPGA', '100G', 'P4', 'Networking'],
  },
  {
    title: '의료영상 처리 ASIC',
    category: 'ASIC',
    desc: 'CT/MRI 의료영상 실시간 처리를 위한 전용 ASIC 설계. 초저지연 이미지 재구성.',
    tags: ['Medical', 'Image Processing', '14nm', 'Real-time'],
  },
  {
    title: 'IoT Edge Computing SoC',
    category: 'SoC',
    desc: 'IoT 엣지 컴퓨팅용 초저전력 RISC-V 기반 SoC. 센서 융합 및 온-디바이스 AI 지원.',
    tags: ['RISC-V', 'IoT', 'Ultra Low Power', 'Edge AI'],
  },
]

export default function Portfolio() {
  const [headerRef, headerVisible] = useScrollAnimation(0.1)
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section className={styles.portfolio} id="portfolio">
      <div className="container">
        <div
          ref={headerRef}
          className={`${styles.header} ${headerVisible ? styles.visible : ''}`}
        >
          <span className={styles.label}>Portfolio</span>
          <h2 className="sectionTitle">주요 실적</h2>
          <p className="sectionSubtitle">
            다양한 산업 분야에서 검증된 SILOGIC의 기술력과 프로젝트 성과를 확인하세요.
          </p>
        </div>

        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeFilter === cat ? styles.active : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }) {
  const [ref, isVisible] = useScrollAnimation(0.1)

  return (
    <div
      ref={ref}
      className={`${styles.card} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.cardCategory}>{project.category}</span>
        <HiExternalLink className={styles.cardLink} />
      </div>
      <h3 className={styles.cardTitle}>{project.title}</h3>
      <p className={styles.cardDesc}>{project.desc}</p>
      <div className={styles.tags}>
        {project.tags.map((tag, i) => (
          <span key={i} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}
