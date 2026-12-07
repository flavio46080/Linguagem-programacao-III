import styles from "./GradientButton.module.css";

function GradientButton({ children, ...props }) {
  return (
    <button className={styles.button} {...props}>
      {children}
    </button>
  );
}

export default GradientButton;