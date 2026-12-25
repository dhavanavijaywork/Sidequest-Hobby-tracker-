import { CategoryMeta, Difficulty, Quest, QuestCategory } from '../models/quest.model';

export const QUEST_CATEGORIES: CategoryMeta[] = [
  {
    name: 'Creativity',
    description: 'Sketch, write, and make something uniquely yours.',
    icon: 'palette',
    accentColor: '#7957D5',
    softBg: '#F1ECFC',
  },
  {
    name: 'Fitness',
    description: 'Energize your body with quick, feel-good movement.',
    icon: 'activity',
    accentColor: '#D96459',
    softBg: '#FCEEEB',
  },
  {
    name: 'Learning',
    description: 'Spark curiosity and pick up a neat new fact.',
    icon: 'book-open',
    accentColor: '#4A78D0',
    softBg: '#ECF2FC',
  },
  {
    name: 'Food & Cooking',
    description: 'Experiment with simple flavors and cozy treats.',
    icon: 'utensils',
    accentColor: '#D88234',
    softBg: '#FDF2E6',
  },
  {
    name: 'Photography',
    description: 'Notice everyday beauty through a fresh frame.',
    icon: 'camera',
    accentColor: '#8A5CC2',
    softBg: '#F4EEFA',
  },
  {
    name: 'Exploration',
    description: 'Step outside and uncover corners near you.',
    icon: 'compass',
    accentColor: '#2E938D',
    softBg: '#E7F5F4',
  },
  {
    name: 'Mindfulness',
    description: 'Slow down, breathe deep, and reset your focus.',
    icon: 'feather',
    accentColor: '#43A78A',
    softBg: '#E9F6F2',
  },
  {
    name: 'Technology',
    description: 'Tinker, build tiny things, and learn new tools.',
    icon: 'code',
    accentColor: '#3A82B5',
    softBg: '#EAF3FA',
  },
];

export const DIFFICULTY_OPTIONS: Difficulty[] = ['Easy', 'Medium', 'Hard'];

export const CATEGORY_MAP: Record<QuestCategory, CategoryMeta> = QUEST_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.name] = item;
    return acc;
  },
  {} as Record<QuestCategory, CategoryMeta>,
);

export const DEFAULT_QUESTS: Quest[] = [
  // CREATIVITY
  {
    id: 'creat-1',
    title: 'Sketch Something Around You',
    description:
      'Pick a single everyday object on your desk or shelf and draw it with loose, unhurried lines—no erasing allowed.',
    category: 'Creativity',
    duration: 20,
    difficulty: 'Easy',
    materials: ['Blank paper or sketchbook', 'Pen or pencil', 'An interesting household object'],
    instructions: [
      'Choose one object nearby with nice curves or shadows, like a mug, plant, or pair of glasses.',
      'Set a timer for 20 minutes and place the object where you can see it clearly.',
      'Sketch the overall silhouette lightly first without worrying about perfection.',
      'Add details, contour lines, and simple hatching to suggest shadows.',
      'Sign and date the corner of your sketch—done is better than perfect!',
    ],
    createdAt: '2026-01-10T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'creat-2',
    title: 'Write a Six-Line Story',
    description:
      'Challenge yourself to tell a complete beginning, twist, and ending in just six vivid sentences.',
    category: 'Creativity',
    duration: 15,
    difficulty: 'Medium',
    materials: ['Notebook or notes app', 'A quiet corner'],
    instructions: [
      'Pick a simple prompt: a forgotten key, a late train, or a note left on a park bench.',
      'Write line 1 to introduce your character and setting immediately.',
      'Use lines 2 and 3 to raise a question or build tension.',
      'Make line 4 the unexpected turn or small discovery.',
      'Close with lines 5 and 6, trimming every unnecessary adjective.',
    ],
    createdAt: '2026-01-11T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'creat-3',
    title: 'Create a Digital Mood Board',
    description:
      'Curate a cohesive visual board capturing a season, dream workspace, or vibe you want to bring into your month.',
    category: 'Creativity',
    duration: 35,
    difficulty: 'Medium',
    materials: ['Laptop or tablet', 'Image folders or free design canvas'],
    instructions: [
      'Choose one theme or emotion in two words (e.g., "rainy cafe" or "coastal calm").',
      'Collect 6 to 9 textures, color swatches, quotes, or photos that fit the mood.',
      'Arrange them on a single blank canvas with generous breathing room.',
      'Pick a three-color palette inspired directly by your favorite images.',
      'Save it as a wallpaper or reference for a future creative project.',
    ],
    createdAt: '2026-01-12T09:00:00.000Z',
    type: 'default',
  },

  // FITNESS
  {
    id: 'fit-1',
    title: 'Complete a 15-Minute Stretch',
    description:
      'Undo hours of sitting with a gentle full-body mobility flow focusing on your neck, shoulders, hips, and hamstrings.',
    category: 'Fitness',
    duration: 15,
    difficulty: 'Easy',
    materials: ['Yoga mat or soft rug', 'Comfortable clothes', 'Timer'],
    instructions: [
      'Start with slow neck rolls and shoulder shrugs for two minutes.',
      'Move into cat-cow stretches for ten steady breaths to warm up your spine.',
      'Hold a gentle seated forward fold and butterfly stretch for 90 seconds each.',
      'Finish with a low lunge on each side to open tight hip flexors.',
      'Take three deep exhales before standing back up slowly.',
    ],
    createdAt: '2026-01-13T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'fit-2',
    title: 'Try a Short Dance Workout',
    description:
      'Queue up four upbeat songs you love and turn your living room into a zero-judgment cardio party.',
    category: 'Fitness',
    duration: 20,
    difficulty: 'Medium',
    materials: ['Headphones or speaker', 'Water bottle', 'Clear floor space'],
    instructions: [
      'Build a quick playlist of 4–5 energetic songs with different tempos.',
      'Warm up during song one with easy side steps and arm swings.',
      'Turn up the intensity on songs two and three—freestyle or follow a video.',
      'Use the final track to cool down with slower grooves and deep breaths.',
      'Drink a tall glass of water and note how your mood shifted.',
    ],
    createdAt: '2026-01-14T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'fit-3',
    title: 'Take a 20-Minute Walk',
    description:
      'Step away from screens for a brisk neighborhood walk aimed purely at fresh air, sunlight, and steady movement.',
    category: 'Fitness',
    duration: 20,
    difficulty: 'Easy',
    materials: ['Comfortable walking shoes', 'Weather-appropriate jacket'],
    instructions: [
      'Leave work thoughts at the door and step outside with your timer set.',
      'Walk at a brisk pace for the first 10 minutes, swinging your arms naturally.',
      'Notice five green things, two sounds, and one architectural detail along the way.',
      'Turn around and keep a comfortable, steady rhythm heading home.',
      'Stretch your calves briefly once you return inside.',
    ],
    createdAt: '2026-01-15T09:00:00.000Z',
    type: 'default',
  },

  // LEARNING
  {
    id: 'learn-1',
    title: 'Learn 5 Words in a New Language',
    description:
      'Pick a language you have always been curious about and master five practical words you could use in a café.',
    category: 'Learning',
    duration: 15,
    difficulty: 'Easy',
    materials: ['Notebook or flashcards', 'Dictionary or audio pronunciation tool'],
    instructions: [
      'Pick one language and select five everyday words (e.g., hello, please, water, delicious, goodbye).',
      'Listen to each word pronounced aloud and repeat it three times.',
      'Write the word, phonetic cue, and a tiny doodle or memory hook.',
      'Use each word inside a short pretend conversation out loud.',
      'Quiz yourself once more after five minutes without peeking.',
    ],
    createdAt: '2026-01-16T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'learn-2',
    title: 'Understand One Interesting Science Concept',
    description:
      'Dive into a phenomenon like bioluminescence, circadian rhythms, or why the sky changes color—and explain it simply.',
    category: 'Learning',
    duration: 30,
    difficulty: 'Medium',
    materials: ['Laptop or book', 'Piece of paper for notes'],
    instructions: [
      'Choose one "how does that actually work?" question that has bugged you lately.',
      'Read two reliable explanations or watch a short explainer breakdown.',
      'Identify the single core mechanism driving the whole concept.',
      'Write a 3-sentence explanation as if teaching a curious 12-year-old.',
      'Share your favorite fact with a friend later today.',
    ],
    createdAt: '2026-01-17T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'learn-3',
    title: 'Watch an Educational Video and Summarize It',
    description:
      'Turn passive watching into active learning by taking crisp, structured takeaways from a thoughtful short talk.',
    category: 'Learning',
    duration: 45,
    difficulty: 'Medium',
    materials: ['Device to watch a talk', 'Notebook or document'],
    instructions: [
      'Pick a 15–25 minute lecture, documentary clip, or essay outside your usual topic.',
      'Watch once with minimal distractions and jot down surprising timestamps.',
      'Write down the three biggest ideas in your own words.',
      'Add one open question the video made you want to explore next.',
      'Turn one idea into a tiny experiment you can test this week.',
    ],
    createdAt: '2026-01-18T09:00:00.000Z',
    type: 'default',
  },

  // FOOD & COOKING
  {
    id: 'food-1',
    title: 'Try a New Coffee Recipe',
    description:
      'Upgrade your usual cup by experimenting with a new brew method, spice note, or iced espresso twist.',
    category: 'Food & Cooking',
    duration: 15,
    difficulty: 'Easy',
    materials: ['Coffee or espresso', 'Milk or water', 'Optional: cinnamon, honey, or vanilla'],
    instructions: [
      'Pick a simple twist like cinnamon-honey iced latte, orange-peel espresso, or whisked cold foam.',
      'Measure your coffee and water intentionally instead of eyeballing it.',
      'Add aromatics like a pinch of cardamom or vanilla directly to the cup or grounds.',
      'Taste slowly before sweetening so you can notice new flavor notes.',
      'Jot down the ratio if it deserves a spot in your morning rotation.',
    ],
    createdAt: '2026-01-19T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'food-2',
    title: 'Make a Five-Ingredient Snack',
    description:
      'Raid your pantry and compose a genuinely tasty snack using strictly five ingredients—salt and pepper included.',
    category: 'Food & Cooking',
    duration: 20,
    difficulty: 'Easy',
    materials: ['Five pantry or fridge ingredients', 'Cutting board', 'Small plate or bowl'],
    instructions: [
      'Scan your fridge and pantry for a mix of crunch, creaminess, and brightness.',
      'Lay out all five chosen ingredients before starting—no sneaky extras.',
      'Prepare a balanced combo, like apple + peanut butter + honey + oats + cinnamon.',
      'Plate it nicely on a real dish instead of eating over the counter.',
      'Enjoy it screen-free for five quiet minutes.',
    ],
    createdAt: '2026-01-20T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'food-3',
    title: 'Experiment with a New Breakfast',
    description:
      'Break out of breakfast autopilot with a savory bowl, fluffy pancake variation, or baked toast recipe you have never tried.',
    category: 'Food & Cooking',
    duration: 45,
    difficulty: 'Hard',
    materials: ['Fresh breakfast ingredients', 'Skillet or baking tray', 'Mixing bowl'],
    instructions: [
      'Choose a breakfast style you normally only order at cafés (e.g., shakshuka or savory oats).',
      'Prep and chop every ingredient ahead of time so cooking stays relaxed.',
      'Taste and season at each step—fresh herbs or citrus make a huge difference.',
      'Plate carefully with a contrast of color and texture on top.',
      'Rate the dish out of 10 and note one tweak for next time.',
    ],
    createdAt: '2026-01-21T09:00:00.000Z',
    type: 'default',
  },

  // PHOTOGRAPHY
  {
    id: 'photo-1',
    title: 'Capture Five Interesting Shadows',
    description:
      'Look closely at how sunlight slices across blinds, railings, and leaves—collect five dramatic shadow photos.',
    category: 'Photography',
    duration: 20,
    difficulty: 'Easy',
    materials: ['Smartphone or camera', 'Window light or outdoor sun'],
    instructions: [
      'Go outside in late morning/afternoon light or stand near a sunlit window.',
      'Switch your focus to shapes and contrast rather than the objects themselves.',
      'Shoot five distinct shadows: one geometric, one organic, and one playful.',
      'Try lowering exposure slightly so dark silhouettes stay crisp and dramatic.',
      'Pick your favorite frame and try it in black and white.',
    ],
    createdAt: '2026-01-22T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'photo-2',
    title: 'Take a Symmetry Photograph',
    description:
      'Hunt for mirrored balance in doorways, staircases, reflections, or bookshelves and nail a centered composition.',
    category: 'Photography',
    duration: 25,
    difficulty: 'Medium',
    materials: ['Smartphone or camera', 'Grid lines enabled in camera settings'],
    instructions: [
      'Turn on the rule-of-thirds grid in your camera app for straight alignment.',
      'Look for repeating columns, staircases, bridges, or a puddle reflection.',
      'Stand squarely on the center axis and keep your horizon completely level.',
      'Wait for a single person or bird to add subtle life if you are outdoors.',
      'Crop tightly afterward so both sides feel evenly balanced.',
    ],
    createdAt: '2026-01-23T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'photo-3',
    title: 'Photograph Something in an Unusual Perspective',
    description:
      'Skip eye-level shots entirely. Crouch low, shoot straight down, or frame through a glass to transform the ordinary.',
    category: 'Photography',
    duration: 30,
    difficulty: 'Medium',
    materials: ['Smartphone or camera', 'Everyday objects or outdoor scene'],
    instructions: [
      'Choose a familiar subject like a coffee cup, bicycle, or leafy street tree.',
      'Take one shot strictly from ground level looking straight upward.',
      'Take a second shot directly overhead as a neat flat-lay composition.',
      'Experiment with shooting through a doorway, window reflection, or foliage.',
      'Compare how drastically the story changes with each angle.',
    ],
    createdAt: '2026-01-24T09:00:00.000Z',
    type: 'default',
  },

  // EXPLORATION
  {
    id: 'exp-1',
    title: 'Explore a Street You Have Never Visited',
    description:
      'Take one unexpected turn within walking distance and pretend you are visiting your own neighborhood for the first time.',
    category: 'Exploration',
    duration: 30,
    difficulty: 'Easy',
    materials: ['Comfortable shoes', 'Curious mindset'],
    instructions: [
      'Pick a nearby side street or lane you usually bypass without a second thought.',
      'Walk slowly and spot three details you never noticed—doors, signs, or plants.',
      'Pause briefly at an interesting window display, mural, or quiet corner.',
      'Notice the sounds and smells unique to that block.',
      'Save a pin or mental note if you discover a spot worth revisiting.',
    ],
    createdAt: '2026-01-25T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'exp-2',
    title: 'Discover a Local Landmark',
    description:
      'Visit a nearby monument, historic plaque, library corner, or scenic overlook you have driven past dozens of times.',
    category: 'Exploration',
    duration: 60,
    difficulty: 'Medium',
    materials: ['Water bottle', 'Walking shoes', 'Phone camera (optional)'],
    instructions: [
      'Pick one local spot within 20 minutes that you have never actually stopped at.',
      'Read any plaques, history boards, or architectural notes once you arrive.',
      'Walk the full perimeter and find the best view or quietest bench.',
      'Snap one postcard-style photo to remember the afternoon.',
      'Look up one quick story about why the place matters to your town.',
    ],
    createdAt: '2026-01-26T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'exp-3',
    title: 'Find a New Favourite Reading Spot',
    description:
      'Scout out a sunlit bench, cozy park nook, or peaceful café table where time slows down and reading feels effortless.',
    category: 'Exploration',
    duration: 50,
    difficulty: 'Easy',
    materials: ['Book or magazine', 'Tote bag', 'Optional warm drink'],
    instructions: [
      'Grab a book you have been meaning to open and leave with 15 extra minutes.',
      'Test out a spot with pleasant ambient sound, good light, and comfy seating.',
      'Read at least two full chapters or 20 uninterrupted pages.',
      'Rate the spot for seating comfort, lighting, noise level, and vibe.',
      'Add it to your personal shortlist of weekend recharge destinations.',
    ],
    createdAt: '2026-01-27T09:00:00.000Z',
    type: 'default',
  },

  // MINDFULNESS
  {
    id: 'mind-1',
    title: 'Complete a 10-Minute Meditation',
    description:
      'Give your mind a gentle ten-minute reset with simple breath counting—no perfection or blank mind required.',
    category: 'Mindfulness',
    duration: 10,
    difficulty: 'Easy',
    materials: ['Quiet spot', 'Timer with a gentle chime'],
    instructions: [
      'Sit comfortably with an upright yet relaxed back and soft shoulders.',
      'Close your eyes or lower your gaze to a calm spot on the floor.',
      'Inhale naturally for a count of 4 and exhale gently for a count of 6.',
      'Whenever thoughts drift, notice them kindly and return to your breath.',
      'Take one full stretch and notice how your head feels when the chime rings.',
    ],
    createdAt: '2026-01-28T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'mind-2',
    title: 'Write Three Things You Are Grateful For',
    description:
      'Shift your attention toward small, specific bright spots from your day that are easy to rush past.',
    category: 'Mindfulness',
    duration: 10,
    difficulty: 'Easy',
    materials: ['Journal or scrap of paper', 'Pen'],
    instructions: [
      'Pause with a warm drink or take three calm breaths first.',
      'Write one tiny everyday comfort you appreciated today (like sunlight or hot tea).',
      'Write one person or small interaction that made life lighter.',
      'Write one thing about yourself or your effort you feel proud of.',
      'Add a short sentence on *why* each item mattered to you.',
    ],
    createdAt: '2026-01-29T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'mind-3',
    title: 'Spend 20 Minutes Without Your Phone',
    description:
      'Tuck your phone into another room on silent and reclaim twenty uninterrupted minutes purely in the physical world.',
    category: 'Mindfulness',
    duration: 20,
    difficulty: 'Hard',
    materials: ['A drawer or separate room for your phone', 'Analog clock or timer'],
    instructions: [
      'Set a clear 20-minute window and put your phone out of reach and sight.',
      'Let yourself feel bored for the first two minutes without fighting it.',
      'Spend the time stretching, staring out the window, tidying, or doodling.',
      'Notice how often your hand reflexively reaches to check a screen.',
      'Before unlocking your phone again, decide what you actually want to open.',
    ],
    createdAt: '2026-01-30T09:00:00.000Z',
    type: 'default',
  },

  // TECHNOLOGY
  {
    id: 'tech-1',
    title: 'Build a Tiny HTML Page',
    description:
      'Spin up a single cheerful HTML + CSS file—like a digital business card, bucket list, or quote generator.',
    category: 'Technology',
    duration: 40,
    difficulty: 'Easy',
    materials: ['Code editor', 'Web browser'],
    instructions: [
      'Create a single `index.html` file in a scratch folder.',
      'Pick one playful micro-idea: a movie shelf, tea timer, or personal bio card.',
      'Write clean semantic HTML with a header, main card, and footer.',
      'Style it with soft spacing, rounded corners, and a custom CSS color variable.',
      'Open it in your browser and celebrate shipping something small.',
    ],
    createdAt: '2026-01-31T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'tech-2',
    title: 'Solve a Small JavaScript Challenge',
    description:
      'Sharpen your problem-solving muscles with one bite-sized algorithm puzzle focusing on readable, clean code.',
    category: 'Technology',
    duration: 30,
    difficulty: 'Medium',
    materials: ['Browser DevTools console or code editor'],
    instructions: [
      'Pick a classic bite-sized puzzle (e.g., palindrome checker, group by key, or anagram check).',
      'Sketch out the input, output, and two edge cases in plain English first.',
      'Write a straightforward working solution before worrying about cleverness.',
      'Test it against normal, empty, and unexpected inputs.',
      'Refactor once to make variable names and steps effortless to read.',
    ],
    createdAt: '2026-02-01T09:00:00.000Z',
    type: 'default',
  },
  {
    id: 'tech-3',
    title: 'Explore a New Developer Tool',
    description:
      'Spend a focused hour learning one keyboard shortcut set, browser DevTools tab, or lightweight CLI utility.',
    category: 'Technology',
    duration: 60,
    difficulty: 'Hard',
    materials: ['Laptop', 'Scratch project or playground'],
    instructions: [
      'Choose one tool you have heard great things about but never properly tried.',
      'Skim the quickstart guide and test three real features in a sandbox.',
      'Note one concrete workflow where this tool saves you real time.',
      'Bookmark your top three shortcuts or commands for easy recall.',
      'Write a short two-line summary of when you would reach for it again.',
    ],
    createdAt: '2026-02-02T09:00:00.000Z',
    type: 'default',
  },
];
