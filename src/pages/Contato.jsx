import styles from './Contato.module.css'
import homeGIF2 from '../assets/gifM.gif'

function Contato() {
  return (
    <div className={styles.contato}>
      <h1>Contato</h1>
      <img src={homeGIF2} className={styles.gif} />
    </div>
  )
}

export default Contato
