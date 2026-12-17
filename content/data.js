/*
 * ALL SITE CONTENT LIVES HERE.
 * Edit text in this file, save, and reload the page. Nothing else needs to change.
 * (Optional: run `node tools/prerender.mjs` afterwards so visitors without
 * JavaScript, and link previews, see the same text. See README.md.)
 *
 * Plain strings only. To add a link inside a paragraph, use [text](url).
 */
window.SITE = {
  person: {
    name: "Kamran Singri",
    initials: "KS",
    // Short facts shown right under the name, in this order.
    credentials: ["Statistics & CS at UIUC", "Class of 2029", "James Scholar Honors", "GPA 4.0"],
    intro:
      "I'm a first-year drawn to data science. This fall I worked out where an NBA four-point line should go with my Data Science Club team, and I'm building Simmer, a recipe and nutrition web app. Before that, I built games and simulations in Java.",
    // The ask, shown in the hero under the intro.
    seeking: "Looking for Summer 2027 internships and research in data science, AI or software engineering.",
    // Headshot (same photo as LinkedIn), cropped 4:5. Two sizes so phones load the small one.
    photo: {
      src: "assets/img/headshot-640.webp",
      small: "assets/img/headshot-320.webp",
      alt: "Headshot of Kamran Singri"
    },
    email: "kamransingri@gmail.com",
    github: "https://github.com/kamransingri",
    linkedin: "https://www.linkedin.com/in/kamran-singri/",
    siteUrl: "https://kamransingri.github.io/",
    location: ""
  },

  about: [
    "I study Statistics & Computer Science at UIUC in the James Scholar Honors Program. A lot of what I've built so far is in Java: games and simulations with a lot of moving objects. Lately I've been pulling toward data, and both of my projects this fall lean on it: the NBA analysis, and the nutrition matching behind Simmer, which I'm writing in TypeScript.",
    "Before college I mentored elementary schoolers through CompSci Kids, and tutored high school students in math. I've also packed meals with Kids Against Hunger since 2016. Away from the keyboard, most of my free time goes to sports, music, the gym and cooking."
  ],

  // Newest first (by end date).
  experience: [
    {
      role: "Peer Math Tutor",
      org: "James B. Conant High School",
      place: "Hoffman Estates, IL",
      start: "Aug 2025",
      end: "Dec 2025",
      summary:
        "Tutored students in grades 9–12 twice a week, in everything from Geometry to Calculus II and Statistics, helping them prepare for upcoming exams.",
      details: [
        "Gave one-on-one help to 5–10 students in each hour-long session, using visual demonstrations and worked examples.",
        "Worked with the other tutors on different ways to explain a topic when a student was stuck."
      ]
    },
    {
      role: "Mentor",
      org: "CompSci Kids",
      place: "Hoffman Estates, IL",
      start: "Sep 2023",
      end: "Dec 2025",
      summary:
        "Introduced classes of 15+ elementary students to computer science through hands-on activities built to keep them engaged and curious.",
      details: [
        "Led combined large-group activities for up to 30 students, answering questions and settling conflicts.",
        "Designed and ran a final-session activity table where students programmed their parents to complete a task.",
        "Designed and ran hands-on activities with a team of other mentors to reinforce core CS concepts."
      ]
    }
  ],

  /* Projects, in display order. featured: true → big entry on the homepage. A page: {...} block → its own write-up at projects/<slug>.html (featured or not).
     tags are metadata only. visual.type: "sprites" | "chart" | "board" | "image" | "diagram" */
  projects: [
    {
      slug: "nba-four-point-line",
      title: "NBA Four-Point Line",
      featured: true,
      status: "Top 5 · Data Dive",
      summary:
        "Where should an NBA four-point line go, and which shooters would it reward? Our Data Science Club team of four answered 30 feet, where a small group of deep-range shooters gets most of the benefit. We placed top 5 at the club's Data Dive, presenting to its executive board and industry professionals.",
      tags: ["Python", "Data"],
      stack: ["Python", "pandas", "scikit-learn", "Monte Carlo"],
      context: "Illinois Data Science Club · team of 4 · Aug – Dec 2026",
      links: [
        { label: "Team repo", href: "https://github.com/UIUC-DSC/team-Starting-Five-Minus-One" },
        // Kamran owns the deck; "anyone with the link" is view-only (checked 2026-12-06).
        { label: "Slides", href: "https://docs.google.com/presentation/d/1PUCPmxxfHdEpIO5A1M9VG80VxAsdOfnfgMloyfuSz9A/edit?usp=sharing" }
      ],
      visual: {
        type: "chart",
        // From charts.nba.rows: 27-28 ft as a 4 = 1.46 and 1.44; 30-33 ft = 1.24, 1.14, 1.34, 1.24; average three 1.15.
        takeaway: "Past 27 feet a 4 would be worth about 1.45 points, far above an average three. Past 30 feet it's close to the average, so we put the line at 30.",
        caption:
          "Expected points per shot is the make rate times what the shot is worth. This is the analysis I built for the team, redrawn from its dataset: each season's 50 players with the most made threes, 2021-22 to 2025-26. Faded points show what a 27-ft line would pay. Bars are 95% confidence intervals.",
        source: "nba"
      },
      page: {
        question:
          "Where should a four-point line go, and which types of shooters would it reward? Steph Curry and Damian Lillard pushing the limits of long-range shooting got our team curious, and the NBA has considered a four-point line before.",
        built: [
          "I built the expected-points analysis that picked the line. A 27-ft line would turn 22.5% of all threes into fours, each worth about 1.45 points against 1.15 for an average three, so it would hand out points on shots players already take. Past 30 ft a 4 is close to an average three and only about 3.7% of threes come from there, so we chose 30 ft. The chart above redraws it.",
          "I built the k-means model (scikit-learn) that sorts 250 player-seasons into three shooter types, using five standardized features: where a player's threes come from, his accuracy, and his volume. Deep-range creators would gain about 0.22 extra points per game; volume above-the-break and corner shooters about 0.04 and 0.02.",
          "I combined the k-means types with the team's Monte Carlo simulation to see what happens when players move back. As 0% to 30% of their 28–29 ft shots move past the line, deep-range creators go from +0.22 to +0.29 points per game (up 33%), while the other types stay at or below +0.07. The 90% ranges never overlap, so the gap isn't noise.",
          "I removed end-of-quarter heaves from every model and graph. They go in only about 10% of the time and made deep shooting look much worse than it is.",
          "Teammates built the Monte Carlo simulation (10,000 simulated seasons per player-season) and backtested it on 2024-25 and 2025-26; I helped define what it would model.",
          "We presented at the Data Dive, the showcase of the largest data science club on campus, to its executive board and industry professionals, and placed top 5."
        ],
        extras: [
          {
            type: "image",
            src: "assets/img/nba-kmeans.png", w: 1950, h: 750, zoom: true,
            alt: "Two charts from the k-means model. Left: 250 player-seasons plotted by share of threes from 30+ feet against 3-point percentage, colored by shooter type. Right: extra points per game from 30+ foot makes by type, about 0.22 for deep-range creators and under 0.05 for the other two.",
            caption: "My k-means output from the team repo: the three shooter types (left) and who a 4-point line would reward if nobody changed how they shoot (right). Tap to open it full size."
          },
          {
            type: "image",
            src: "assets/img/nba-move-back.png", w: 1350, h: 750, zoom: true,
            alt: "Bar chart of extra points per game by shooter type as 0, 10, 20 and 30 percent of 28 to 29 foot shots move back past the line. Deep-range creators rise from about 0.22 to 0.29; volume above-the-break and corner shooters stay below 0.07.",
            caption: "My combined k-means and Monte Carlo model: extra points per game by shooter type as players move back, each bar the average of 10,000 simulated seasons. Tap to open it full size."
          }
        ],
        techniques: [
          ["Expected points per shot", "Make rate times point value at every foot, as a 3 and as a 4, compared with the average three to place the line."],
          ["k-means clustering", "Unsupervised shooter types from five standardized features; three clusters chosen by silhouette score and how clearly the groups could be explained."],
          ["Monte Carlo + k-means", "Each shooter type run through 10,000 simulated seasons under move-back scenarios, reported with 90% ranges."]
        ],
        learned:
          "Our first answer was wrong in an instructive way: 27 ft looked reasonable until expected points showed it would give away points on ordinary long threes. I also learned to say how sure we are. The 90% ranges are what let us claim the gap between shooter types is real, and we said plainly where the data is thin: most corner and volume shooters have few deep attempts, so their gains are estimates.",
        note: ""
      }
    },
    {
      slug: "simmer",
      title: "Simmer",
      featured: true,
      status: "In progress",
      summary:
        "A recipe and nutrition web app with about 4,300 recipes from two free collections. Search by diet, cuisine, allergens and macros, find what you can cook from your pantry, cook step by step with timers, and log meals against daily goals. It installs on a phone and keeps working on a weak signal.",
      details:
        "I chose USDA food data for nutrition and wrote the matching behind it: each ingredient is matched to a food, and the matcher leaves an ingredient blank rather than guess. Diets and nine allergens are checked ingredient by ingredient, and the app never claims a recipe is allergen-free. 59 test files back it, including click-through tests that drive the whole app in a simulated browser. I plan the roadmap from feedback from 5 classmates, and I use Claude to speed up development while keeping the code organized and tested.",
      tags: ["TypeScript"],
      stack: ["TypeScript", "Vite", "Vitest"],
      context: "Personal project · Aug 2026 – present",
      links: [
        { label: "Try it live", href: "https://mise-recipe-box.netlify.app" },
        { label: "Code", href: "https://github.com/kamransingri/Simmer" }
      ]
      // No write-up page or visual yet: it shows as a text-only featured card.
    },
    {
      slug: "alien-shooter",
      title: "Alien Shooter",
      featured: true,
      summary:
        "A top-down space shooter that runs in the browser: four waves, a boss with an 8-way fireball attack, and timed power-ups.",
      tags: ["JavaScript", "Games"],
      stack: ["JavaScript", "HTML5 Canvas", "jQuery"],
      context: "Playable in the browser",
      links: [{ label: "Play it", href: "demos/alien-shooter/index.html" }],
      visual: {
        type: "image",
        src: "assets/img/alien-shooter.webp", small: "assets/img/alien-shooter-640.webp",
        alt: "Alien Shooter gameplay: the astronaut on a starfield with aliens closing in",
        caption: "Screenshot from the playable build."
      },
      page: {
        question:
          "How far could I get building a complete arcade game from scratch on a plain HTML canvas, with no game engine?",
        built: [
          "Move with WASD, grab the laser gun that falls in, then click to fire. Aliens home in on you.",
          "Waves: 20 basic aliens, then 12 tougher yellow aliens that take two hits and fire back when destroyed, then a mix, then a boss. Beat the boss and the cycle repeats with more aliens each time.",
          "The boss has 150 HP. It tracks a snapshot of your position, pauses, fires fireballs in 8 directions, then starts chasing again.",
          "Four timed power-ups: a healing kit (+50 HP), ice (freezes aliens for 2 s), invisibility (aliens flee for 2 s), and a speed boost (4 s)."
        ],
        extras: [
          {
            type: "image",
            src: "assets/img/alien-shooter-boss.webp", small: "assets/img/alien-shooter-boss-640.webp",
            alt: "Alien Shooter boss wave: the boss in a space-station room, with pink fireballs flying outward",
            caption: "Boss wave: the fireballs are mid-burst after the boss reaches your last position."
          },
          {
            type: "code",
            file: "script.js, line 456",
            caption: "The boss's attack: remember where the player was, launch all 8 fireballs from the boss, then wait 2.5 seconds before chasing again.",
            text: "function bossAttack(){\n    tempPlayerLeft = player.left\n    tempPlayerTop = player.top\n    bossSpeed = 6\n    boss.move = false\n    if(boss.vis){\n        for(i=0; i<fireballArray.length; i++){\n            fireballArray[i].left = boss.left\n            fireballArray[i].top = boss.top\n            fireballArray[i].vis = true\n        }\n    }\n    setTimeout(function() {boss.move = true;}, 2500);\n}"
          },
          {
            type: "code",
            file: "script.js, line 772",
            caption: "Axis-aligned bounding-box collision, used for every hit in the game.",
            text: "function collision(first, second) {\n    if (first.left + first.width > second.left &&\n        first.left < second.left + second.width &&\n        first.top + first.height > second.top &&\n        first.top < second.top + second.height) {\n        return true\n    }\n}"
          }
        ],
        techniques: [
          ["Game loop", "A requestAnimationFrame loop that moves, collides and redraws every entity each frame."],
          ["Aiming", "Turns the click position relative to the player into one of 8 firing directions."],
          ["Collision", "Axis-aligned bounding-box checks, plus a pass that pushes aliens apart so they don't stack on top of each other."],
          ["Boss state machine", "Chase, pause, burst-fire, resume, all driven by timers."]
        ],
        learned:
          "The whole game is about 780 lines and 33 functions with no classes, and it shows: most state lives in global variables. If I rebuilt it, I'd give every entity a class with its own update and draw methods.",
        note: ""
      }
    },
    {
      slug: "space-tower-defense",
      title: "Space Tower Defense",
      featured: true,
      summary:
        "A lane-based tower defense game in Java. Robot defenders hold off waves of alien invaders.",
      tags: ["Java", "Games"],
      stack: ["Java", "JavaFX", "Object-oriented design"],
      links: [{ label: "Code", href: "https://github.com/kamransingri/space-tower-defense" }],
      // The class structure shows the engineering; the sprites live on the write-up page.
      visual: {
        type: "diagram",
        caption: "How the game is organized: two class hierarchies plus the systems that drive them.",
        groups: [
          { label: "Enemy classes", items: ["Basic Alien", "Dashing Alien", "Stealer Alien"] },
          { label: "Defender classes", items: ["Robot Shooter", "Robot Shield", "Robot Mine"] },
          { label: "Game systems", items: ["Wave timer (30 s)", "Energy economy", "Power-ups", "JavaFX game loop"] }
        ]
      },
      page: {
        question:
          "What does it take to build a real-time game with an economy, waves that get harder, and lots of different objects interacting every frame?",
        built: [
          "A lane-based tower defense game: robot defenders hold the rows while waves of aliens push in.",
          "Enemies and defenders are two class hierarchies built on inheritance and polymorphism: Basic, Dashing and Stealer aliens on one side, Shooter, Shield and Mine robots on the other.",
          "A new wave spawns every 30 seconds, with a randomized mix of enemies and difficulty that scales up as the game goes on.",
          "The economy runs on collectable Energy, and power-ups can slow enemies down or speed up defender attacks."
        ],
        extras: [
          {
            type: "sprites",
            caption: "Sprites from the game: three robot defenders and two of the aliens.",
            images: [
              { src: "assets/img/pvz/defenders/RobotShooter.webp", alt: "Robot Shooter defender sprite" },
              { src: "assets/img/pvz/defenders/RobotShield.webp", alt: "Robot Shield defender sprite" },
              { src: "assets/img/pvz/defenders/RobotMineActivated.webp", alt: "Robot Mine defender sprite" },
              { src: "assets/img/pvz/enemies/BasicAlien.webp", alt: "Basic Alien enemy sprite" },
              { src: "assets/img/pvz/enemies/DashingAlien.webp", alt: "Dashing Alien enemy sprite" }
            ]
          },
          {
            type: "sprites",
            caption: "More of the game's sprites: Energy, the two power-ups, the Stealer Alien and the Shooter's laser.",
            images: [
              { src: "assets/img/pvz/Energy.webp", alt: "Energy pickup sprite" },
              { src: "assets/img/pvz/PowerUpSlowDownEnemy.webp", alt: "Slow-down-enemies power-up sprite" },
              { src: "assets/img/pvz/PowerUpSpeedUpDefenderAttack.webp", alt: "Speed-up-defenders power-up sprite" },
              { src: "assets/img/pvz/enemies/StealerAlien.webp", alt: "Stealer Alien sprite" },
              { src: "assets/img/pvz/projectiles/RobotShooterLaser.webp", alt: "Robot Shooter laser sprite" }
            ]
          }
        ],
        techniques: [
          ["Inheritance & polymorphism", "Separate enemy and defender hierarchies, so each alien or robot type is its own subclass."],
          ["Real-time game loop", "JavaFX Canvas driven by an AnimationTimer, coordinating 10+ kinds of interacting objects."],
          ["Collision & targeting", "Collision detection, plus row-based targeting so defenders only engage aliens in their own lane."],
          ["Timed systems", "A 30-second wave timer with randomized wave composition and scaling difficulty."]
        ],
        learned:
          "This project was a real workout in object-oriented design. With six unit types, an economy and a wave system all running in one loop, the class hierarchies are what keep the game manageable.",
        note: ""
      }
    },
    {
      slug: "connect-4-variant",
      title: "Connect 4: Custom Variant",
      featured: false,
      summary:
        "Connect 4 with a shop and special pieces: bombs, line-clearers, and an infection piece that spreads across the board.",
      tags: ["Java", "Games"],
      stack: ["Java", "JavaFX", "Algorithms"],
      links: [],
      visual: {
        type: "board",
        caption:
          "Illustration, not a screenshot. The infector (●) lands and takes over touching opponent pieces breadth-first: each number is the step a piece was captured on. The real piece stops after 20 tiles. Solid grey pieces are the player's own; outlined ones are the opponent's."
      },
      page: {
        question:
          "What happens to Connect 4 if players can earn currency and spend it on pieces that change the board?",
        built: [
          "Classic Connect 4, plus an in-game currency and a shop.",
          "Four special pieces, each with its own logic: a bomb, a shrapnel bomb, a line-clearer, and an infector.",
          "The infector spreads to neighboring opponent tiles one step at a time (breadth-first), capped at 20 tiles.",
          "Each piece type is its own class, so adding a new piece doesn't touch the core game logic."
        ],
        techniques: [
          ["Breadth-first spread", "The infection expands one step at a time from where it lands, up to 20 tiles."],
          ["Modular piece classes", "Special pieces plug into the board without changes to the core turn logic."],
          ["JavaFX animation", "Timed effects and animations driven by an AnimationTimer."]
        ],
        learned:
          "The infection piece is where breadth-first search stopped being abstract for me: handle one step, then the next, and stop at a cap. Keeping every special piece in its own class also made the shop easy to extend.",
        note: "Code available on request."
      }
    },
    {
      slug: "civ-tycoon",
      title: "Civ Tycoon",
      featured: false,
      summary:
        "City-builder simulation where workers walk between homes, factories and resources while earthquakes and alien invasions hit.",
      details:
        "Building and Person class hierarchies, a nearest-resource search that expands outward square by square, and repair crews sent to broken buildings.",
      tags: ["Java", "Games"],
      stack: ["Java", "JavaFX"],
      links: [{ label: "Code", href: "https://github.com/kamransingri/city-simulation-tycoon" }]
    },
    {
      slug: "sports-team-sim",
      title: "Sports Team Sim",
      featured: false,
      summary:
        "Console basketball manager: build a team, play seven opponents, and upgrade players with your winnings.",
      details:
        "Seven-stat player model rolled into a team rating, a stat store, opponents that improve over time, random events, and PrettyTable output.",
      tags: ["Python", "Games"],
      stack: ["Python", "PrettyTable"],
      links: []
    }
  ],

  education: [
    {
      school: "University of Illinois Urbana-Champaign",
      degree: "B.S. in Statistics & Computer Science",
      when: "Expected May 2029",
      lines: [
        "James Scholar Honors Program · GPA 4.0 / 4.0",
        "Coursework: CS 124 Introduction to Computer Science I · STAT 107 Data Science Discovery · MATH 257 Linear Algebra with Computational Applications"
      ]
    },
    {
      school: "Conant High School",
      degree: "Hoffman Estates, IL",
      when: "May 2026",
      lines: [
        "GPA 4.0 unweighted",
        "Illinois State Scholar · National Merit Commended Scholar · Seal of Biliteracy (Spanish)"
      ]
    }
  ],

  skills: [
    ["Languages", "Python, Java, TypeScript, JavaScript"],
    ["Data", "pandas, NumPy, Matplotlib, scikit-learn, Jupyter, Excel, Google Sheets"],
    ["Tools", "Git & GitHub, VS Code, JavaFX, HTML/CSS, Vite, Vitest, pytest"],
    ["Spoken", "English, Spanish (bilingual proficiency; State Seal of Biliteracy)"]
  ],

  activities: [
    {
      role: "Member",
      org: "Illinois Data Science Club",
      when: "Aug 2026 – present",
      text: "Our team of four worked out where an NBA four-point line should go. We placed top 5 at the Data Dive, where the largest data science club on campus presents its projects to its executive board and industry professionals."
    },
    {
      role: "Volunteer",
      org: "Kids Against Hunger",
      when: "2016 – present",
      text: "Monthly meal-packing events of 50+ volunteers that produce nearly 1,000 meals. After 10+ years, I guide new volunteers into roles, and I help run the annual 5K charity run."
    },
    {
      role: "Competitor",
      org: "Business Professionals of America",
      when: "Sep 2023 – Feb 2025",
      text: "Competed at regionals across two school years: Fundamental Accounting and a website design project, then Payroll Accounting and Banking & Finance. Prepared income statements and balance sheets from real-world business scenarios."
    }
  ],

  contact: {
    heading: "Get in touch",
    text:
      "I'm looking for Summer 2027 internships and research in data science, AI or software engineering, and I'm always up for talking about club projects. Email is the fastest way to reach me."
  },

  /* Real data behind the NBA chart, aggregated from the team's committed CSV
     dataset2_top50_3pm_by_distance.csv (sum of 3PM / 3PA by foot, 2021-22 to 2025-26).
     Distances with fewer than 300 attempts are left out. */
  charts: {
    nba: {
      xLabel: "Shot distance (ft)",
      yLabel: "Expected points per shot",
      firstLine: 27, // the team's first idea, shown faded ("too generous" in the final deck)
      fourLine: 30, // the line the team chose (Data Dive deck, Dec 2026)
      rows: [
        { ft: 22, made: 2990, att: 7101 },
        { ft: 23, made: 5639, att: 13307 },
        { ft: 24, made: 6425, att: 16178 },
        { ft: 25, made: 13544, att: 35132 },
        { ft: 26, made: 10611, att: 28183 },
        { ft: 27, made: 5160, att: 14114 },
        { ft: 28, made: 2362, att: 6581 },
        { ft: 29, made: 1157, att: 3468 },
        { ft: 30, made: 581, att: 1875 },
        { ft: 31, made: 280, att: 981 },
        { ft: 32, made: 183, att: 548 },
        { ft: 33, made: 96, att: 309 }
      ]
    }
  }
};
