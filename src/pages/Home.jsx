import styles from './Home.module.css'
import homeGIF1 from '../assets/death.gif'

function Home() {
  return (
    <div className={styles.home}>
      <h1>Home</h1>
      <img src={homeGIF1} className={styles.gif} />
    </div>
  )
}

export default Home
