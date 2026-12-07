import { Link, useParams } from "react-router-dom";
import styles from "./BlogPost.module.scss";
import posts from "../../constants/data.json";
import { formatDate } from "../../helpers/formatDate";

function BlogPost() {
    const { id } = useParams();
    const post = posts.find((post) => post.id === Number(id));

    if (!post) {
        return (
            <main className={styles.page}>
                <h1>Post niet gevonden</h1>
                <Link to="/posts">Terug naar de overzichtspagina</Link>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <h2>
                {post.title} ({post.readTime} minuten)
            </h2>
            <h3>{post.subtitle}</h3>
            <p>
                Geschreven door {post.author} op {formatDate(post.created)}
            </p>
            <p>{post.content}</p>
            <p>
                {post.comments} reacties - {post.shares} keer gedeeld
            </p>
            <Link to="/posts">Terug naar de overzichtspagina</Link>
        </main>
    );
}

export default BlogPost;