export const contacts = {
    email: 'info@college.edu.kg',
    // Phone and address from college.edu.kg and the college brochures.
    phone: { label: '+996 226 14 22 22', value: '+996226142222' },
    address: 'contacts.address',
    sourceUrl: 'https://college.edu.kg/about',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Engineering+College+LA%2C+Suhe+Bator+23%2C+Bishkek',
    mapEmbedUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=74.6259%2C42.8267%2C74.6352%2C42.8317&layer=mapnik&marker=42.829217845813%2C74.630527761943'
};

export const questions = [
    { id: 'admissions', question: 'contacts.admissions.question', answer: 'contacts.admissions.answer' },
    { id: 'curriculum', question: 'contacts.curriculum.question', answer: 'contacts.curriculum.answer', to: '/curriculum', link: 'common.roadmap' },
    { id: 'location', question: 'contacts.location.question', answer: 'contacts.location.answer' }
];
