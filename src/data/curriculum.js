// Overview supplied by a project team member.
export const curriculum = ['1', '2', '3'].map(year => ({
    year,
    title: `curriculum.stages.${year}.title`,
    milestones: [1, 2, 3].map(step => `curriculum.stages.${year}.milestones.${step}`)
}));
