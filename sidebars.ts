import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Book',
      items: [
        {
          type: 'doc',
          id: 'book/chapter-1-introduction',
          label: 'Chapter 1: Introduction to Next.js',
        },
        // Future chapters will be added here
      ],
    },
  ],
};

export default sidebars;