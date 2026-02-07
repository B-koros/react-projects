import React from "react";
import styles from "./userGreeting.module.css";
import PropTypes from "prop-types";
/**conditional rendering */
function UserGreeting(props) {
  const welcomeMessage = (
    <h2 className={styles.greetings}>Welcome {props.username}</h2>
  );
  const loggedOutMessage = (
    <h2 className={styles.loggedout}>Please log in to continue</h2>
  );
  return props.isLoggedIn ? welcomeMessage : loggedOutMessage;
}
UserGreeting.PropTypes = {
  isLoggedIn: PropTypes.bool,
  username: PropTypes.string,
};
UserGreeting.defaultProps = {
  isLoggedIn: false,
  username: "Guest",
};

export default UserGreeting;
