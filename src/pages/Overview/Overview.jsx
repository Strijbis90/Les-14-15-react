import { Link } from "react-router-dom";
import styles from "./Overview.module.scss";
import posts from "../../constants/data.json";

function Overview() {
    return (
        <main className={styles.page}>
            <h1>Alle posts</h1>
            <p>{posts.length}</p>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <h2>
                            <Link to={`/posts/${post.id}`}>
                                {post.title} ({post.author})
                            </Link>
                        </h2>
                        <p>
                            {post.comments} reacties - {post.shares} keer gedeeld
                        </p>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default Overview;