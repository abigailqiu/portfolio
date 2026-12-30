import { Link } from 'react-router-dom'
import { forFun, forFunCard } from '../data/projects'
import { site } from '../data/site'
import styles from './About.module.css'

export function About() {
  return (
    <section id="about" className={`container ${styles.section}`}>
      <div className={styles.noteCol}>
        <div className={styles.note}>
          <span className="tape" aria-hidden="true" />
          <p className={styles.list}>{site.nextNote}</p>
        </div>
      </div>
      <div className={styles.copy}>
        <h2 className={styles.h2}>about</h2>
        {site.about.map((para, i) => (
          <p key={i} className={styles.para}>
            {para}
          </p>
        ))}
      </div>
      <Link
        to={`/work/${forFun.slug}`}
        className={styles.fun}
        style={{ ['--tilt' as string]: `${forFun.tilt}deg` }}
      >
        <div className={styles.funCopy}>
          <h3 className={styles.h3}>{forFun.title}</h3>
          <p className={styles.funBlurb}>{forFun.summary}</p>
          <span className={styles.open}>
            open <span aria-hidden="true">→</span>
          </span>
        </div>
        <div className={styles.funPhotos}>
          {forFunCard.photos.map((ph) => (
            <img key={ph.src} src={ph.src} alt={ph.alt} loading="lazy" style={{ objectPosition: ph.position }} />
          ))}
        </div>
      </Link>
    </section>
  )
}
