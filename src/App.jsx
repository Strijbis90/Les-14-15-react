
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Overview from "./pages/Overview/Overview";
import NewPost from "./pages/NewPost/NewPost";
import NotFound from "./pages/NotFound/NotFound";
import Navigation from "./components/Navigation/Navigation";
import BlogPost from "./pages/BlogPost/BlogPost";

function App() {
    return (
        <>
            <Navigation />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/posts" element={<Overview />} />
                <Route path="/nieuw" element={<NewPost />} />
                <Route path="*" element={<NotFound />} />
                <Route path="/posts/:id" element={<BlogPost />} />
            </Routes>
        </>
    );
}

export default App;