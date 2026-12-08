import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./NewPost.module.scss";
import { calculateReadTime } from "../../helpers/calculateReadTime";

function NewPost() {
    const navigate = useNavigate();
    const [title, setTitle] = useState("");
    const [subtitle, setSubtitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (title.trim() === "" || subtitle.trim() === "" || author.trim() === "" || content.trim() === "") {
            setError("Vul alle velden in.");
            return;
        }

        if (content.length < 300 || content.length > 2000) {
            setError("Het bericht moet tussen 300 en 2000 tekens zijn.");
            return;
        }

        setError("");

        const post = {
            title: title,
            subtitle: subtitle,
            content: content,
            author: author,
            created: new Date().toISOString(),
            readTime: calculateReadTime(content),
            comments: 0,
            shares: 0,
        };

        console.log(post);
        navigate("/posts");
    }

    return (
        <main className={styles.page}>
            <h1>Nieuwe post</h1>
            <form className={styles.form} onSubmit={handleSubmit}>
                <label htmlFor="title">Titel</label>
                <input id="title" type="text" value={title} onChange={(event) => setTitle(event.target.value)} />

                <label htmlFor="subtitle">Subtitel</label>
                <input id="subtitle" type="text" value={subtitle} onChange={(event) => setSubtitle(event.target.value)} />

                <label htmlFor="author">Auteur</label>
                <input id="author" type="text" value={author} onChange={(event) => setAuthor(event.target.value)} />

                <label htmlFor="content">Bericht</label>
                <textarea id="content" value={content} onChange={(event) => setContent(event.target.value)} />
                <p>{content.length} / 2000</p>

                {error && <p className={styles.error}>{error}</p>}

                <button type="submit">Verzenden</button>
            </form>
        </main>
    );
}

export default NewPost;
