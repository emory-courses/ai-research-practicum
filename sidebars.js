/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  chaptersSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'chapters/getting_started/syllabus',
        'chapters/getting_started/schedule',
        'chapters/getting_started/discussions',
      ],
    },
    {
      type: 'category',
      label: 'Exploration',
      items: [
        'chapters/exploration/research_areas',
        'chapters/exploration/research_topics',
        'chapters/exploration/ai-faculty',
        'chapters/exploration/homework',
      ],
    },
    {
      type: 'category',
      label: 'Team Formation',
      items: [
        'chapters/team_formation/speed_dating',
        'chapters/team_formation/profiles',
        'chapters/team_formation/homework',
      ],
    },
    {
      type: 'category',
      label: 'Introduction',
      items: [
        'chapters/introduction/task_selection',
        'chapters/introduction/framework',
        'chapters/introduction/homework',
      ],
    },
    {
      type: 'category',
      label: 'Related Work',
      items: [
        'chapters/related_work/literature-review',
        'chapters/related_work/ai-ethics',
        'chapters/related_work/homework',
      ],
    },
    {
      type: 'category',
      label: 'Pivot Checkpoint',
      items: [
        'chapters/pivot_checkpoint/overview',
      ],
    },
    {
      type: 'category',
      label: 'Approach',
      items: [
        'chapters/approach/algorithms',
        'chapters/approach/models',
        'chapters/approach/resources',
        'chapters/approach/homework',
      ],
    },
    {
      type: 'category',
      label: 'Experiments',
      items: [
        'chapters/experiments/datasets',
        'chapters/experiments/models',
        'chapters/experiments/metrics-and-settings',
        'chapters/experiments/results',
        'chapters/experiments/homework',
      ],
    },
    {
      type: 'category',
      label: 'Analysis',
      items: [
        'chapters/analysis/performance-analysis',
        'chapters/analysis/ablation-study',
        'chapters/analysis/error-analysis',
        'chapters/analysis/discussions',
        'chapters/analysis/homework',
      ],
    },
    {
      type: 'category',
      label: 'Conclusion & Abstract',
      items: [
        'chapters/conclusion_and_abstract/conclusion',
        'chapters/conclusion_and_abstract/title-and-abstract',
        'chapters/conclusion_and_abstract/homework',
      ],
    },
    {
      type: 'category',
      label: 'Peer Review',
      items: [
        'chapters/peer_review/peer_review',
        'chapters/peer_review/homework',
      ],
    },
    {
      type: 'category',
      label: 'Poster Presentation',
      items: [
        'chapters/presentations/poster_presentation',
        'chapters/presentations/homework',
      ],
    },
    {
      type: 'category',
      label: 'Research Paper',
      items: [
        'chapters/research_paper/homework',
      ],
    },
    {
      type: 'html',
      value: '<hr class="sidebar-sep" />',
      defaultStyle: true,
    },
    {
      type: 'category',
      label: 'LaTeX Guidelines',
      items: [
        'supplementary/latex_guidelines/overview',
        'supplementary/latex_guidelines/getting-started',
        'supplementary/latex_guidelines/file-structure',
        'supplementary/latex_guidelines/packages',
        'supplementary/latex_guidelines/references',
        'supplementary/latex_guidelines/paragraphs',
        'supplementary/latex_guidelines/labels',
        'supplementary/latex_guidelines/tables',
        'supplementary/latex_guidelines/figures',
        'supplementary/latex_guidelines/lists',
      ],
    },
    {
      type: 'doc',
      id: 'supplementary/writing-tips',
      label: 'Writing Tips',
    },
  ],
  projectsSidebar: [
    {
      type: 'category',
      label: 'Team Projects',
      items: [
        'projects/fall-2026',
        'projects/fall-2025',
        'projects/fall-2024',
        'projects/fall-2023',
        'projects/fall-2022',
      ],
    },
  ],
};

export default sidebars;
