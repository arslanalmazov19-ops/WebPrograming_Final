import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from 'react-router-dom';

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
import NotFound from './pages/NotFound';

const router = createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={<Layout />} hydrateFallbackElement={<div aria-busy="true" />}>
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
        <Route path="interactive" lazy={async () => ({ Component: (await import('./pages/Interactive')).default })} />
        <Route path="*" element={<NotFound />} />
    </Route>
));

function App() {
    return <RouterProvider router={router} />;
}

export default App;
