import styles from "./student.module.css";
import PropTypes from "prop-types";

function Student({ name, age, isStudent }) {
  // destructured props
  return (
    <div className={styles.Student}>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>Student: {isStudent ? "Yes" : "No"}</p>
    </div>
  );
}

/* PropTypes for type checking */
Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isStudent: PropTypes.bool,
};

/* Default props for missing values */
Student.defaultProps = {
  name: "Guest",
  age: 18,
  isStudent: false,
};

export default Student;
