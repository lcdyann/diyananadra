/* =====================================================================
   projects-data.js - ALL YOUR PROJECTS ARE WRITTEN HERE
   projects.html (the list) and project.html (one project) are built from this list,
   so to add / change a project you ONLY edit this file.

   TO ADD A PROJECT: copy one whole { ... }, block, paste it below the last one, change the words.
   The order here = the order in the list.

   Each project:
     id          : short name used in the link (project.html?p=sejarahwira), no spaces
     name        : the title shown
     type        : small label above the name
     preview     : the big picture on the "choose a project" screen
     tags        : what it was built with
     link        : website link, or '' if there is none (then the Visit button hides)
     description : what your character says about it (types out like dialogue)
     screenshots : the pictures in the carousel, each { file: '...', name: '...' }
                   (name = the words on the plate above the picture)

   Pictures that are not added yet show "Add picture: ..." instead of breaking.
   ===================================================================== */

var PROJECTS = [

    {
        id: 'sejarahwira',
        name: 'SejarahWira',
        type: 'FINAL YEAR PROJECT',
        preview: 'assets/projects/sejarahwira.jpg',
        tags: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
        link: 'https://sejarahwira.com',
        description: 'My final year project! A web-based, game-driven storytelling system for Year 6 Sejarah. Students gets pulled into the history book by Pendekar Bayang, play as real historical figures and complete missions and 5 different quests across 10 eras to go back home, while teachers manage their own classes, stories and question banks.',
        screenshots: [
            { file: 'assets/projects/sejarahwira/1.png', name: 'Login Demo' },
            { file: 'assets/projects/sejarahwira/avatar.png', name: 'Choose Your Avatar' },
            { file: 'assets/projects/sejarahwira/hub.png', name: 'Student Hub' },
            { file: 'assets/projects/sejarahwira/map.png', name: 'World Map' },
            { file: 'assets/projects/sejarahwira/progress_diary.png', name: 'Complete the Story' },
            { file: 'assets/projects/sejarahwira/kau_kini.png', name: 'Indulge in the Story' },
            { file: 'assets/projects/sejarahwira/event_card.png', name: 'Know more than the events happening' },
            { file: 'assets/projects/sejarahwira/npc_bio.png', name: 'Know Your Character by NPC Biography' },
            { file: 'assets/projects/sejarahwira/story.png', name: 'Storytelling' },
            { file: 'assets/projects/sejarahwira/giliran_saya.png', name: 'Its your turn' },
            { file: 'assets/projects/sejarahwira/timeline_q.png', name: 'Timeline Quest(1/5)' },
            { file: 'assets/projects/sejarahwira/hotspot_q.png', name: 'Hotspot Quest(2/5)' },
            { file: 'assets/projects/sejarahwira/helpcharacter_q.png', name: 'Help Character Quest(3/5)' },
            { file: 'assets/projects/sejarahwira/matching_q.png', name: 'Matching Quest(4/5)' },
            { file: 'assets/projects/sejarahwira/decode_q.png', name: 'Decode Clue Quest(5/5)' },
            { file: 'assets/projects/sejarahwira/void.png', name: 'Take your time to immerse' },
            { file: 'assets/projects/sejarahwira/summary_diary.png', name: 'Everything is a story' },
            { file: 'assets/projects/sejarahwira/badge_puzzle.png', name: 'Finish all the scenes in the narrative' },
            { file: 'assets/projects/sejarahwira/assessment.png', name: 'Do you really know the story?' },
            { file: 'assets/projects/sejarahwira/wira_training_grounds.png', name: 'Wira Training Grounds' },
            { file: 'assets/projects/sejarahwira/the_great_siege.png', name: 'Kepungan Agung' },
            { file: 'assets/projects/sejarahwira/collection_rewards.png', name: 'Collect all the badge and artifacts!' },
            { file: 'assets/projects/sejarahwira/moral_lesson.png', name: 'And dont forget what you learned' }
        ]
    },

    {
        id: 'portfolio',
        name: 'Personal Portfolio',
        type: 'WEBSITE',
        preview: 'assets/me.png',
        tags: ['HTML', 'CSS', 'JavaScript'],
        link: '', /*put the GitHub repo link here if you want a Visit button*/
        description: 'The world you are standing in right now! An RPG-style portfolio with a title screen, a light and dark mode that remembers your choice, my projects as stages to explore and a Bug Snake game to play. Built with plain HTML, CSS and JavaScript.',
        screenshots: [
            { file: 'assets/projects/portfolio/1.png', name: 'Title screen' },
            { file: 'assets/projects/portfolio/2.png', name: 'About me' },
            { file: 'assets/projects/portfolio/3.png', name: 'Projects' },
            { file: 'assets/projects/portfolio/4.png', name: 'Bug Snake' }
        ]
    },

    {
        id: 'ynashouse',
        name: "Yna's House",
        type: 'ANDROID APP',
        preview: 'assets/projects/ynashouse/1.webp',
        tags: ['Kotlin', 'Jetpack Compose', 'Vercel', 'Redis', 'Spotify API'],
        link: 'yna.html', /*the live house visitors can walk into*/
        description: "Meet Danyna, Yna for short: a hangry, cola-loving bear who lives in a round house with nine rooms. The room she is in shows what she is up to right now, and her meters, cravings, shows, music and the weather update live. Visit her house, give her a pat or a snack, and try to beat her boss scores in the mini games!",
        screenshots: [
            { file: 'assets/projects/ynashouse/1.webp', name: 'Outside + Theater' },
            { file: 'assets/projects/ynashouse/2.webp', name: 'Music room + Playroom' },
            { file: 'assets/projects/ynashouse/3.webp', name: 'Kitchen + Gacha room' },
            { file: 'assets/projects/ynashouse/4.webp', name: 'Bedroom + Balcony' }
        ]
    }

    /* ----- next project goes here (don't forget the comma after the } above) ----- */

];
