import { useScrollAnimation } from '../../hooks/useScrollAnimation'
import {
  HiCode,
  HiCog,
  HiClipboardCheck,
  HiDocumentSearch,
  HiBeaker,
  HiCheckCircle,
} from 'react-icons/hi'
import styles from './Technology.module.css'

const techStack = [
  { category: 'HDL & Design', items: ['Verilog', 'VHDL', 'SystemVerilog', 'Chisel'] },
  { category: 'Verification', items: ['UVM', 'Cocotb', 'Formal Verification', 'FPGA-in-the-loop'] },
  { category: 'EDA Tools', items: ['Vivado', 'Quartus', 'Synopsys DC', 'Cadence Genus'] },
  { category: 'Protocols', items: ['AXI/AHB/APB', 'PCIe', 'Ethernet', 'DDR/HBM'] },
  { category: 'Processors', items: ['ARM Cortex', 'RISC-V', 'MicroBlaze', 'Nios II'] },
  { category: 'Domain', items: ['AI/ML Accelerator', '5G/Comm', 'Automotive', 'Data Center'] },
]

const processSteps = [
  { icon: <HiDocumentSearch />, title: '요구사항 분석', desc: 'Specification & Architecture' },
  { icon: <HiCode />, title: 'RTL 설계', desc: 'Design & Implementation' },
  { icon: <HiBeaker />, title: '시뮬레이션', desc: 'Functional Simulation' },
  { icon: <HiClipboardCheck />, title: '검증', desc: 'Verification & Validation' },
  { icon: <HiCog />, title: '합성 & P&R', desc: 'Synthesis & Place-Route' },
  { icon: <HiCheckCircle />, title: '양산 지원', desc: 'Production Support' },
]

export default function Technology() {
  const [headerRef, headerVisible] = useScrollAnimation(0.1)
  const [processRef, processVisible] = useScrollAnimation(0.1)

  return (
    <section className={styles.technology} id="technology">
      <div className="container">
        <div
          ref={headerRef}
          className={`${styles.header} ${headerVisible ? styles.visible : ''}`}
        >
          <span className={styles.label}>Technology</span>
          <h2 className="sectionTitle">기술 역량</h2>
          <p className="sectionSubtitle">
            최신 EDA 도구와 검증된 방법론으로 최적의 하드웨어 솔루션을 설계합니다.
          </p>
        </div>

        {/* Tech Stack Grid */}
        <div className={styles.techGrid}>
          {techStack.map((group, i) => (
            <TechGroup key={i} group={group} index={i} />
          ))}
        </div>

        {/* Development Process */}
        <div
          ref={processRef}
          className={`${styles.processSection} ${processVisible ? styles.visible : ''}`}
        >
          <h3 className={styles.processTitle}>개발 프로세스</h3>
          <div className={styles.processGrid}>
            {processSteps.map((step, i) => (
              <div key={i} className={styles.processStep}>
                <div className={styles.stepNumber}>{String(i + 1).padStart(2, '0')}</div>
                <div className={styles.stepIcon}>{step.icon}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
                {i < processSteps.length - 1 && <div className={styles.stepConnector} />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TechGroup({ group, index }) {
  const [ref, isVisible] = useScrollAnimation(0.2)

  return (
    <div
      ref={ref}
      className={`${styles.techGroup} ${isVisible ? styles.visible : ''}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
    >
      <h4 className={styles.techCategory}>{group.category}</h4>
      <div className={styles.techItems}>
        {group.items.map((item, i) => (
          <span key={i} className={styles.techItem}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
