import styles from './Sobre.module.css'
import homeGIF3 from '../assets/gifMF.gif'

function Sobre() {
  return (
    <div className={styles.sobre}>
      <h1>Sobre</h1>
      <img src={homeGIF3} className={styles.gif} />
    </div>
  )
}

export default Sobre
