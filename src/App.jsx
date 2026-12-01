import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Curriculum from './pages/Curriculum';
import Technologies from './pages/Technologies';
import NotFound from './pages/NotFound';

function Placeholder({ title }) {
    return (
        <section className="page">
            <h1>{title}</h1>
            <p>Страница находится в разработке.</p>
        </section>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>

                    <Route index element={<Home />} />

                    <Route path="about" element={<About />} />

                    <Route path="curriculum" element={<Curriculum />} />

                    <Route path="technologies" element={<Technologies />} />

                    <Route path="teachers"
                        element={<Placeholder title="Преподаватели" />} />

                    <Route path="career"
                        element={<Placeholder title="Карьера" />} />

                    <Route path="projects"
                        element={<Placeholder title="Проекты студентов" />} />

                    <Route path="news"
                        element={<Placeholder title="Новости" />} />

                    <Route path="news/:id"
                        element={<Placeholder title="Новость" />} />

                    <Route path="contacts"
                        element={<Placeholder title="Контакты" />} />

                    <Route path="*" element={<NotFound />} />

                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;