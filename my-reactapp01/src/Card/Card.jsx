import styles from "./Card.module.css";
import profilepic from "../assets/profilepic.png";

function Card() {
  return (
    <div className={styles.Card}>
      <img src={profilepic} alt="profileimage" />
      <h2>Brian Koros</h2>
      <p>I am a software engineer</p>
    </div>
  );
}

export default Card;
