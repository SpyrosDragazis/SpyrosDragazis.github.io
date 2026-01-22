// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-our-joint-work-with-aldo-pacchiano-and-tavor-baharav-on-the-good-the-bad-and-the-sampled-a-no-regret-approach-to-safe-online-classification-is-now-on-arxiv",
          title: 'Our joint work with Aldo Pacchiano and Tavor Baharav on “The Good, the...',
          description: "",
          section: "News",},{id: "news-our-joint-work-estimating-hitting-times-locally-at-scale-with-fabian-spaeh-themis-harris-and-babis-tsourakakis-is-now-accepted-at-neurips-2025",
          title: 'Our joint work Estimating Hitting Times Locally At Scale with Fabian Spaeh, Themis...',
          description: "",
          section: "News",},{id: "news-i-ll-present-our-paper-safety-by-design-high-probability-constrained-contextual-bandits-with-aldo-pacchiano-at-the-reliable-machine-learning-workshop-at-neurips-2025",
          title: 'I’ll present our paper “Safety by Design: High-Probability Constrained Contextual Bandits” with Aldo...',
          description: "",
          section: "News",},{id: "news-accepted-as-a-spotlight-at-aistats-2026-top-2-5-the-good-the-bad-and-the-sampled-a-no-regret-approach-to-safe-online-classification-joint-work-with-aldo-pacchiano-and-tavor-baharav",
          title: 'Accepted as a Spotlight at AISTATS 2026 (top 2.5%)! The Good, the Bad,...',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project.html";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project.html";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project.html";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project.html";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project.html";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project.html";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project.html";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project.html";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project.html";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
