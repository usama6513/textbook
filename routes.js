import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/physical-ai-book/__docusaurus/debug',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug', '12f'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/config',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/config', '4d3'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/content',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/content', 'a5b'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/globalData',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/globalData', 'abe'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/metadata',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/metadata', '587'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/registry',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/registry', '2ef'),
    exact: true
  },
  {
    path: '/physical-ai-book/__docusaurus/debug/routes',
    component: ComponentCreator('/physical-ai-book/__docusaurus/debug/routes', '1a5'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog',
    component: ComponentCreator('/physical-ai-book/blog', '3a9'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/archive',
    component: ComponentCreator('/physical-ai-book/blog/archive', 'de6'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/authors',
    component: ComponentCreator('/physical-ai-book/blog/authors', 'c35'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/authors/all-sebastien-lorber-articles',
    component: ComponentCreator('/physical-ai-book/blog/authors/all-sebastien-lorber-articles', '051'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/authors/yangshun',
    component: ComponentCreator('/physical-ai-book/blog/authors/yangshun', 'cee'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/first-blog-post',
    component: ComponentCreator('/physical-ai-book/blog/first-blog-post', 'a9a'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/long-blog-post',
    component: ComponentCreator('/physical-ai-book/blog/long-blog-post', '7d2'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/mdx-blog-post',
    component: ComponentCreator('/physical-ai-book/blog/mdx-blog-post', '853'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/tags',
    component: ComponentCreator('/physical-ai-book/blog/tags', 'd2d'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/tags/docusaurus',
    component: ComponentCreator('/physical-ai-book/blog/tags/docusaurus', 'c00'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/tags/facebook',
    component: ComponentCreator('/physical-ai-book/blog/tags/facebook', '1d6'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/tags/hello',
    component: ComponentCreator('/physical-ai-book/blog/tags/hello', '4ab'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/tags/hola',
    component: ComponentCreator('/physical-ai-book/blog/tags/hola', '527'),
    exact: true
  },
  {
    path: '/physical-ai-book/blog/welcome',
    component: ComponentCreator('/physical-ai-book/blog/welcome', 'fd6'),
    exact: true
  },
  {
    path: '/physical-ai-book/markdown-page',
    component: ComponentCreator('/physical-ai-book/markdown-page', '0d8'),
    exact: true
  },
  {
    path: '/physical-ai-book/docs',
    component: ComponentCreator('/physical-ai-book/docs', '62f'),
    routes: [
      {
        path: '/physical-ai-book/docs',
        component: ComponentCreator('/physical-ai-book/docs', '213'),
        routes: [
          {
            path: '/physical-ai-book/docs',
            component: ComponentCreator('/physical-ai-book/docs', 'eaf'),
            routes: [
              {
                path: '/physical-ai-book/docs/',
                component: ComponentCreator('/physical-ai-book/docs/', 'c08'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-1/chapter-1',
                component: ComponentCreator('/physical-ai-book/docs/module-1/chapter-1', '87d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-1/chapter-2',
                component: ComponentCreator('/physical-ai-book/docs/module-1/chapter-2', 'b36'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-1/chapter-3',
                component: ComponentCreator('/physical-ai-book/docs/module-1/chapter-3', '30d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-1/chapter-4',
                component: ComponentCreator('/physical-ai-book/docs/module-1/chapter-4', 'aed'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-1/chapter-5',
                component: ComponentCreator('/physical-ai-book/docs/module-1/chapter-5', '167'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-2/chapter-6',
                component: ComponentCreator('/physical-ai-book/docs/module-2/chapter-6', '17f'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-2/chapter-7',
                component: ComponentCreator('/physical-ai-book/docs/module-2/chapter-7', '97b'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-2/chapter-8',
                component: ComponentCreator('/physical-ai-book/docs/module-2/chapter-8', 'ca0'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-3/chapter-10',
                component: ComponentCreator('/physical-ai-book/docs/module-3/chapter-10', '2ca'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-3/chapter-11',
                component: ComponentCreator('/physical-ai-book/docs/module-3/chapter-11', '0e1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-3/chapter-9',
                component: ComponentCreator('/physical-ai-book/docs/module-3/chapter-9', '109'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-4/chapter-12',
                component: ComponentCreator('/physical-ai-book/docs/module-4/chapter-12', '1eb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-4/chapter-13',
                component: ComponentCreator('/physical-ai-book/docs/module-4/chapter-13', 'ef6'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/module-4/chapter-14',
                component: ComponentCreator('/physical-ai-book/docs/module-4/chapter-14', '56d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/congratulations',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/congratulations', 'a82'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/create-a-blog-post',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/create-a-blog-post', '34a'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/create-a-document',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/create-a-document', '674'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/create-a-page',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/create-a-page', '521'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/deploy-your-site',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/deploy-your-site', 'd37'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-basics/markdown-features',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-basics/markdown-features', 'f16'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-extras/manage-docs-versions',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-extras/manage-docs-versions', 'f33'),
                exact: true
              },
              {
                path: '/physical-ai-book/docs/tutorial-extras/translate-your-site',
                component: ComponentCreator('/physical-ai-book/docs/tutorial-extras/translate-your-site', '6f9'),
                exact: true
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/physical-ai-book/',
    component: ComponentCreator('/physical-ai-book/', 'dbb'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
