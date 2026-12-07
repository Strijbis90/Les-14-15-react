import { NavLink } from "react-router-dom";
import styles from "./Navigation.module.scss";

function Navigation() {
    return (
        <nav className={styles.nav}>
            <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? styles.active : styles.link)}
            >
                Home
            </NavLink>
            <NavLink
                to="/posts"
                className={({ isActive }) => (isActive ? styles.active : styles.link)}
            >
                Alle posts
            </NavLink>
            <NavLink
                to="/nieuw"
                className={({ isActive }) => (isActive ? styles.active : styles.link)}
            >
                Nieuwe post
            </NavLink>
        </nav>
    );
}

export default Navigation;