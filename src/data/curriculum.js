// Official plan: https://college.edu.kg/academics/software-engineering
// The first year is general for all majors; Software Engineering covers years 2 and 3 (four semesters).
export const curriculum = ['2', '3'].map(year => ({
    year,
    title: `curriculum.stages.${year}.title`,
    milestones: [1, 2, 3, 4, 5, 6, 7, 8].map(step => `curriculum.stages.${year}.milestones.${step}`)
}));
