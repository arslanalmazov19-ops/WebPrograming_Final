import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Curriculum from './pages/Curriculum';
import Technologies from './pages/Technologies';
import Teachers from './pages/Teachers';
import Career from './pages/Career';
import Projects from './pages/Projects';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Contacts from './pages/Contacts';
import Interactive from './pages/Interactive';
import NotFound from './pages/NotFound';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="about" element={<About />} />
                    <Route path="curriculum" element={<Curriculum />} />
                    <Route path="technologies" element={<Technologies />} />
                    <Route path="teachers" element={<Teachers />} />
                    <Route path="career" element={<Career />} />
                    <Route path="projects" element={<Projects />} />
                    <Route path="news" element={<News />} />
                    <Route path="news/:id" element={<NewsDetail />} />
                    <Route path="contacts" element={<Contacts />} />
                    <Route path="interactive" element={<Interactive />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
