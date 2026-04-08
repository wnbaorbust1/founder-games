export type Step = {
  title: string
  duration: string
  content: string
}

export type FreeTool = {
  name: string
  url: string
  description: string
}

export type GameMission = {
  title: string
  description: string
  winCondition: string
}

export type ModuleContent = {
  concept: string
  whyItMatters: string
  realWorldExample: string
  steps: Step[]
  gameMission: GameMission
  freeTools: FreeTool[]
  reflectionQuestion: string
}

// ─────────────────────────────────────────────
// Module 1 — Welcome to The Founder Games
// ─────────────────────────────────────────────
const module1: ModuleContent = {
  concept: `Entrepreneurship is the process of identifying a real problem in the world and designing a practical, scalable solution that creates value for other people. It is not about having a perfect idea — it is about having the courage to start with an imperfect one and improve it through action.

The Founder Games is a semester-long competition where you will move through four arenas: The Reaping, The Training Center, The Arena, and The Victory Tour. In each arena you earn XP by completing missions, unlocking badges, and building toward one goal — shipping a real AI-powered product that solves a real problem for real people.

You don't need to know how to code. You don't need money. You need a problem worth solving, a willingness to learn, and the discipline to execute one mission at a time.`,

  whyItMatters: `Most students never experience entrepreneurship before graduation. They graduate knowing how to take tests but not how to build things. The world is changing faster than any curriculum can keep up with — and the skill that will matter most over the next 20 years is the ability to identify a problem and build something that solves it.

AI has collapsed the barrier to entry. Anyone with a school laptop and a Google account can now build products that would have required a team of engineers five years ago. This course teaches you how.`,

  realWorldExample: `Sara Blakely was a 27-year-old fax machine salesperson when she cut the feet off her pantyhose before a party because she wanted a smooth look under white pants. That small problem — noticing something that bothered her — became Spanx, a billion-dollar company.

She didn't have a business degree. She didn't have investors. She had a $5,000 savings account, a problem she understood deeply, and the willingness to do something about it. She wrote her own patent application using a library book. She cold-called hosiery mills. She walked into Neiman Marcus and asked for 10 minutes.

Your business doesn't need to be the next Spanx. It needs to solve one real problem for one real group of people. That is enough to start.`,

  steps: [
    {
      title: 'Understand the game structure',
      duration: '10 min',
      content: `Open your student dashboard and explore each Arena tab. Read the mission descriptions for Arena 1 (The Reaping). Notice how each module builds on the previous one — this is not random homework, it is a curriculum designed like a game.

Key facts to remember:
• 30 missions total across 4 arenas
• You earn XP for every approved submission
• You unlock a badge with every completed mission
• Your XP appears on the class leaderboard
• You keep everything you build — it belongs to you`,
    },
    {
      title: 'Write your founding statement',
      duration: '15 min',
      content: `In your Google Doc (link it in the submission), answer these three questions in complete sentences:

1. WHO AM I as a founder? (Your strengths, your background, what makes you different)
2. WHAT WORLD DO I WANT TO BUILD? (The kind of change you want to see)
3. WHY NOW? (Why is this the right time for you to start?)

Don't overthink it. Write fast, write honestly. You will refine this over the semester.`,
    },
    {
      title: 'Identify your founder type',
      duration: '10 min',
      content: `Review the five Founder Types on your profile page:
• The Innovator — sees solutions before others see problems
• The Hustler — moves fast and executes relentlessly
• The Researcher — digs deep before building
• The Builder — learns by making things
• The Visionary — inspires others with a clear picture of the future

Choose the one that describes how you naturally approach challenges.`,
    },
    {
      title: 'Write your Founder Motto',
      duration: '10 min',
      content: `Your Founder Motto is a single sentence that describes how you face challenges. It should be personal, specific, and honest.

Examples:
• "I move before I'm ready and figure it out along the way."
• "I research until I understand, then I build until it works."
• "I fail fast, learn faster, and never stop."

This motto will appear on your leaderboard profile. Make it something you actually believe.`,
    },
    {
      title: 'Complete your profile and submit',
      duration: '5 min',
      content: `Make sure your dashboard profile shows:
✓ Your name and school email
✓ Your class code connected to your teacher's class
✓ Your Founder Type selected
✓ Your Founder Motto saved

Then submit this module with the link to your Google Doc and a reflection on what entering this game means to you.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — Claim Your Spot',
    description: `Every founder's journey begins with a declaration. In The Hunger Games, the Reaping is when tributes are chosen. In The Founder Games, you choose yourself. You are not waiting to be selected — you are stepping forward.`,
    winCondition: `Submit a Google Doc containing your three-part founding statement (Who I Am / What World I Want / Why Now), your chosen Founder Type, and your Founder Motto. Reflection must explain why you chose this game and what you are committing to this semester.`,
  },

  freeTools: [
    { name: 'Google Docs', url: 'https://docs.google.com', description: 'Write your founding statement and all module documents here.' },
    { name: 'Canva', url: 'https://canva.com', description: 'Design a personal founder card or one-pager. Free for students.' },
    { name: 'ChatGPT', url: 'https://chat.openai.com', description: 'Brainstorm founding statement language or sharpen your motto.' },
  ],

  reflectionQuestion: `What problem in your school, community, or daily life have you noticed that nobody has solved yet? Why does this problem matter to you personally? In 3-5 sentences, describe it as clearly as you can — this might become the foundation of your entire product.`,
}

// ─────────────────────────────────────────────
// Module 2 — Identify Your Niche
// ─────────────────────────────────────────────
const module2: ModuleContent = {
  concept: `A niche is a specific, focused segment of a larger market. Instead of building a product for "everyone," you build it for a defined group of people with a specific problem. The narrower your niche at the start, the easier it is to build something people actually love — because you are solving one problem deeply instead of many problems poorly.

The mistake most first-time founders make is going too broad. They build something for "students" or "small businesses" instead of "high school students studying for AP Chemistry" or "independent tattoo artists managing client bookings." The broader your target, the harder it is to find them, reach them, or build exactly what they need.

Your niche is not your prison — it is your launchpad. Amazon started with just books. Facebook started with just Harvard students. Uber started with just black cars in San Francisco. They narrowed first, then expanded.`,

  whyItMatters: `A well-defined niche is the difference between a product that grows by word of mouth and one that nobody talks about. When you solve a specific problem for a specific group, the people in that group tell each other — because it feels like it was built exactly for them. That feeling is only possible when you were intentional about who you were building for.

Investors, teachers, and potential customers can all tell immediately whether a founder knows who their product is for. Vague answers ("it's for everyone who needs help") signal that you haven't done the work. Specific answers ("it's for community college students who can't afford private tutors for their transfer applications") signal that you have.`,

  realWorldExample: `Emily Weiss was a fashion assistant at Vogue when she started a beauty blog called Into The Gloss in 2010. She didn't build it for "women who like beauty." She built it for a very specific reader — intelligent, curious women who were skeptical of traditional beauty marketing and wanted honest, peer-to-peer advice about products.

That narrow focus attracted a loyal, highly engaged audience. In 2014, Weiss launched Glossier — a beauty brand built directly from what her readers said they wanted. By 2019, it was valued at over $1 billion. The niche blog became the foundation of a unicorn because she spent years understanding exactly who she was building for before she built anything to sell.`,

  steps: [
    {
      title: 'List 10 problems you personally experience',
      duration: '10 min',
      content: `Open a Google Doc and set a 10-minute timer. Write down 10 problems you experience in your own life — at school, at home, in your community, in hobbies or activities you do.

Don't filter. Don't judge. Just write. Examples:
• "It takes forever to find which YouTube video actually explains this concept"
• "My little brother can't find sports leagues to join that don't cost hundreds of dollars"
• "Local restaurants never have accurate online menus"

Quantity over quality here. You need raw material to work with.`,
    },
    {
      title: 'Research each problem on Reddit and Google',
      duration: '20 min',
      content: `Take your top 5 problems and search for them on Reddit and Google. Look for:
• Reddit threads where people are complaining about this problem
• Forum posts asking for solutions
• How many people are talking about it (comment counts, upvotes)

If people are already complaining about a problem publicly, that is a signal that it is real and painful enough to solve. Paste 2-3 example posts into your doc for each problem you research.`,
    },
    {
      title: 'Score each problem on 3 dimensions',
      duration: '10 min',
      content: `For each of your top 5 problems, give a score from 1-5 on:
• FREQUENCY: How often does this problem happen? (1 = rarely, 5 = daily)
• INTENSITY: How frustrated do people get when it happens? (1 = minor annoyance, 5 = serious pain)
• REACHABILITY: How easy is it to find and reach the people who have this problem? (1 = impossible, 5 = very easy)

Add up each problem's score. The highest-scoring problem is likely your best niche to explore.`,
    },
    {
      title: 'Write your niche statement',
      duration: '10 min',
      content: `Using the format below, write a one-sentence niche statement for your top problem:

"I am building [PRODUCT TYPE] for [SPECIFIC PERSON] who struggles with [SPECIFIC PROBLEM] because [ROOT CAUSE OF THE PROBLEM]."

Example: "I am building a study tool for high school juniors who struggle to organize AP exam prep because there is no app that syncs with the actual AP curriculum calendar."

This is your working niche statement. You will refine it over the next several modules.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — Find Your Target',
    description: `Every tribute in the arena knows their strengths and their terrain. Before you can compete, you need to know exactly what problem you are solving and exactly who has it. This mission forces you to stop being vague and start being specific.`,
    winCondition: `Submit a Google Doc with: (1) your list of 10 problems, (2) your research notes on the top 5, (3) your scoring matrix, and (4) your final niche statement. Reflection must explain why you chose this problem and who specifically experiences it.`,
  },

  freeTools: [
    { name: 'Reddit', url: 'https://reddit.com', description: 'Search any topic to see real people complaining about real problems.' },
    { name: 'Google Trends', url: 'https://trends.google.com', description: 'See how often people search for a problem over time.' },
    { name: 'AnswerThePublic', url: 'https://answerthepublic.com', description: 'Visualize every question people ask about a topic online.' },
  ],

  reflectionQuestion: `Look at your niche statement. If you showed it to 10 random people at your school, how many of them would immediately say "yes, I have that problem"? If the answer is less than 3, your niche might be too narrow. If the answer is all 10, it might be too broad. What is the right number for your product, and why?`,
}

// ─────────────────────────────────────────────
// Module 3 — Map Your Audience
// ─────────────────────────────────────────────
const module3: ModuleContent = {
  concept: `A customer persona is a detailed profile of the specific type of person you are building your product for. It goes beyond demographics (age, gender, location) to capture psychographics — what they value, what frustrates them, how they make decisions, where they spend time online, and what they are already trying to use to solve their problem.

You are not building a persona to check a box. You are building it to make better decisions. Every time you add a feature, write a message, or choose a price point, you should be asking: "Would my persona care about this?" If the answer is no, you do not build it.

The best personas are built from real conversations, not assumptions. Before you finalize this module, you need to talk to at least two real people who fit your target audience.`,

  whyItMatters: `Most products fail not because they were built badly, but because they were built for a customer who does not exist. Founders assume they know what people want without ever asking. They build for a mental image of a customer that turns out to be a fantasy.

Customer research is the antidote. When you talk to real people, you discover that their actual problem is slightly different from the one you thought you were solving — and that small difference changes everything about how you build.`,

  realWorldExample: `When Brian Chesky and Joe Gebbia launched Airbnb, they did something most founders skip: they flew to New York and stayed in their own listings. They talked to every host. They met guests at the door. They walked through the experience as if they were customers.

What they discovered from these conversations completely changed their product. Hosts didn't know how to take good photos of their spaces. Gebbia hired a professional photographer and went door-to-door offering free photoshoots. Listings with professional photos earned significantly more. The insight came only because they got out from behind the laptop and talked to real people.`,

  steps: [
    {
      title: 'Build your persona profile',
      duration: '15 min',
      content: `In your Google Doc, create a persona with the following fields:

NAME: Give them a fictional name
AGE RANGE: e.g., "15-17"
SCHOOL/OCCUPATION: What do they do all day?
GOAL: What are they trying to accomplish overall in life?
FRUSTRATION: What specific problem do they have that your product solves?
CURRENT SOLUTION: What are they already doing (or not doing) to solve it?
WHERE THEY SPEND TIME ONLINE: TikTok? Reddit? Discord? YouTube?
WHAT THEY WOULD NEVER SAY: One sentence they would never use (helps you avoid generic marketing)

Make this specific. "Alex, 16, a high school junior who spends 3 hours a night studying but never feels prepared for tests" is better than "a student."`,
    },
    {
      title: 'Talk to 2 real people who fit your persona',
      duration: '30 min',
      content: `This is the most important step. Find 2 people who match your persona description and have a 10-minute conversation with each of them. Ask:

1. "How do you currently deal with [the problem]?"
2. "What is the most frustrating part of that?"
3. "Have you ever tried to find a solution? What happened?"
4. "If a perfect solution existed, what would it look like?"

Do not pitch your idea. Do not ask "would you use my app?" Just listen. Take notes. Write down exact words they use to describe the problem.`,
    },
    {
      title: 'Update your persona with what you learned',
      duration: '10 min',
      content: `Go back to your persona profile and update it based on your conversations. What surprised you? What was different from what you assumed?

Pay special attention to the words people used. If both people said "I feel overwhelmed," that is language you should use in your product and marketing. Real customer language is more powerful than language you invent.`,
    },
    {
      title: 'Identify your persona\'s top 3 objections',
      duration: '10 min',
      content: `Every potential customer has reasons not to try your product. Write down the 3 most likely objections your persona would have:

Example objections:
• "I don't have time to learn a new tool"
• "I don't want to pay for something I'm not sure will work"
• "My school blocks most apps"

For each objection, write one sentence that addresses it. You will use these later when you write your product description and pitch.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — Know Your Tribute',
    description: `Every competitor in the arena knows their allies and their rivals. Before you can build something people love, you have to understand the person you are building it for at a level most founders never reach. This mission requires real conversations, not guesses.`,
    winCondition: `Submit a Google Doc with: (1) your complete persona profile, (2) notes from your 2 customer conversations (paraphrased), (3) the updated persona reflecting what you learned, and (4) your top 3 objections with responses. Reflection must include one thing you assumed about your customer that turned out to be wrong.`,
  },

  freeTools: [
    { name: 'HubSpot Persona Builder', url: 'https://www.hubspot.com/make-my-persona', description: 'Free tool to create and visualize customer personas.' },
    { name: 'Typeform', url: 'https://typeform.com', description: 'Build beautiful surveys to collect structured feedback from potential customers.' },
    { name: 'Calendly', url: 'https://calendly.com', description: 'Schedule customer interviews easily without back-and-forth emails. Free tier available.' },
  ],

  reflectionQuestion: `Think about the conversation you had with your potential customers. What was the moment that surprised you most — and how does it change the product you thought you were going to build? Be specific about what you heard and what you are changing because of it.`,
}

// ─────────────────────────────────────────────
// Module 4 — Research AI Tools
// ─────────────────────────────────────────────
const module4: ModuleContent = {
  concept: `Artificial intelligence is not one thing — it is a category of technologies that includes natural language processing (chatbots, writing tools), computer vision (image recognition, generation), machine learning (predictions, recommendations), and automation (triggering actions based on data). Each category has different use cases, and as a founder, you need to know which type of AI solves which type of problem.

The good news is that you do not need to build AI from scratch. The AI infrastructure has already been built by companies like OpenAI, Google, Anthropic, and Hugging Face. Your job is to learn which tools exist, understand what they can do, and figure out which one is the right engine for your specific product idea.

No-code and low-code AI tools have exploded in the last three years. You can now build AI-powered products — chatbots, content generators, image classifiers, recommendation engines — without writing a single line of code. This module maps that landscape for you.`,

  whyItMatters: `The founders who win in the AI era are not the ones who understand AI the deepest — they are the ones who apply it the fastest to real problems. Speed of application beats depth of knowledge at the early stage. You need to know enough to choose the right tool and enough to evaluate whether it is working.

Understanding the AI tool landscape also gives you a massive competitive advantage over founders who are still trying to build everything themselves. If a tool already does 80% of what you need, using it is not cheating — it is smart. The best founders are curators and assemblers as much as they are builders.`,

  realWorldExample: `Canva was founded in 2012 as a simple drag-and-drop design tool. For years it was powerful but not AI-powered. Then in 2023, Canva integrated generative AI — text-to-image, AI copywriting, background removal — and became one of the fastest-growing tools in history.

Co-founder Melanie Perkins did not build the AI herself. Her team used existing AI models and embedded them into the product experience Canva's users already loved. The result was a product that felt completely new while being built on top of technology other companies had already created. This is the playbook: find an existing AI, find an existing audience, find the gap between them, and build the bridge.`,

  steps: [
    {
      title: 'Map the 6 AI categories relevant to your product',
      duration: '15 min',
      content: `In your Google Doc, create a table with these 6 AI categories and one example tool for each:

1. TEXT GENERATION: ChatGPT, Claude, Gemini — write, summarize, explain
2. IMAGE GENERATION: DALL-E, Midjourney, Adobe Firefly — create visuals from text
3. VOICE/AUDIO: ElevenLabs, Whisper — voice cloning, speech-to-text
4. DATA ANALYSIS: Julius AI, ChatGPT Code Interpreter — analyze spreadsheets
5. AUTOMATION: Zapier AI, Make, n8n — trigger actions automatically
6. CUSTOM CHATBOTS: Botpress, Voiceflow, Poe — build your own AI assistant

For each category, write one sentence: could this type of AI be useful in your product? Why or why not?`,
    },
    {
      title: 'Deep-dive on 3 tools most relevant to your product',
      duration: '20 min',
      content: `Choose the 3 AI tools that seem most useful for your specific product idea. For each tool, spend 5-7 minutes:

• Read its homepage and "how it works" page
• Check its pricing (is there a free tier?)
• Find one example of someone using it to build a product like yours
• Note one limitation that might be a problem

Use "There's an AI for That" (theresanaiforthat.com) or Product Hunt (producthunt.com) to discover tools you may not know about yet.`,
    },
    {
      title: 'Run a quick test with your top tool',
      duration: '15 min',
      content: `Sign up for a free account on your top-ranked AI tool and run a test relevant to your product. For example:

• If you are building a tutoring tool: ask ChatGPT to explain a concept your target student would struggle with
• If you are building a content tool: generate a piece of content your persona would want
• If you are building a recommendation tool: test a recommendation prompt

Screenshot or copy the output. This is your first product experiment.`,
    },
  ],

  gameMission: {
    title: 'Training Center — Arm Yourself',
    description: `In The Hunger Games Training Center, tributes spend time learning every weapon in the room. In this arena, your weapons are AI tools. You cannot fight with tools you have never picked up. This mission requires you to actually touch the tools, not just read about them.`,
    winCondition: `Submit a Google Doc with: (1) your 6-category AI landscape table, (2) your deep-dive notes on 3 tools, and (3) a screenshot or copy of your test output from your top tool. Reflection must explain which AI tool you plan to use in your product and why.`,
  },

  freeTools: [
    { name: "There's an AI for That", url: 'https://theresanaiforthat.com', description: 'The largest directory of AI tools organized by use case.' },
    { name: 'Product Hunt', url: 'https://producthunt.com', description: 'Discover new AI tools launched daily, with real user reviews.' },
    { name: 'Futurepedia', url: 'https://futurepedia.io', description: 'Searchable database of AI tools with filters by category and pricing.' },
  ],

  reflectionQuestion: `Based on your research, what is the single AI capability that most directly solves your customer's core problem? Be specific about what the AI does (e.g., "summarizes long text into bullet points in 3 seconds") and why that capability matters to your specific persona.`,
}

// ─────────────────────────────────────────────
// Module 5 — Set SMART Goals
// ─────────────────────────────────────────────
const module5: ModuleContent = {
  concept: `A goal without a measurement is a wish. SMART goals are Specific, Measurable, Achievable, Relevant, and Time-bound. Every serious founder uses some version of this framework — not because it sounds good in a business class, but because it works. Vague goals produce vague results. Specific goals produce specific action.

The purpose of goal-setting at this stage of your product is to give you a clear definition of what success looks like by the end of the semester — and a set of smaller milestones that tell you whether you are on track each week. Without this, it is easy to stay busy without making progress.

Founders also need to distinguish between output goals (things you control, like "I will send 20 outreach messages") and outcome goals (things you influence but don't control, like "I will get 20 users"). Both matter, but you should set more output goals early — because you can always control your effort, and effort is what creates traction.`,

  whyItMatters: `Every company you admire runs on goals. Google uses OKRs (Objectives and Key Results). Amazon uses input metrics. Startups use weekly sprints. The format varies but the principle is the same: clarity about where you are going creates the focus and urgency to get there.

Without written goals, it is too easy to drift. You get busy, you get distracted, and weeks pass without meaningful progress. Written goals are a commitment device — they hold you accountable to the version of yourself who wrote them when you were clear-headed and motivated.`,

  realWorldExample: `When Bill Gates and Paul Allen founded Microsoft in 1975, their stated mission was "a computer on every desk and in every home." That was outrageously ambitious for 1975 — computers filled rooms and cost hundreds of thousands of dollars. But the goal was specific (every desk, every home), measurable (you can count computers), and it gave the company a north star for every decision they made for decades.

Gates also famously set extremely specific short-term goals. He tracked every hire, every product release, and every revenue milestone with precision. He combined a visionary long-term goal with rigorous short-term measurement. That combination — big vision, specific execution — is the model this module asks you to build.`,

  steps: [
    {
      title: 'Define your end-of-semester vision',
      duration: '10 min',
      content: `Write a single paragraph describing what your product will look like at the end of this course. Be as specific as possible:

• What does it do?
• Who is using it?
• How many people are using it?
• What problem does it solve for them?

This is your north star. Every goal you set should point toward this vision.`,
    },
    {
      title: 'Set 3 SMART goals for this semester',
      duration: '15 min',
      content: `Using the SMART framework, write 3 goals for the semester. For each goal, fill in all 5 dimensions:

SPECIFIC: What exactly will you accomplish?
MEASURABLE: How will you know you achieved it? (number, date, output)
ACHIEVABLE: Is this realistic given your time and resources?
RELEVANT: Does this move you toward your vision?
TIME-BOUND: By what date will this be done?

Example: "By the end of Week 10, I will have 10 real users who have tried my prototype and given me written feedback."`,
    },
    {
      title: 'Break each goal into weekly milestones',
      duration: '15 min',
      content: `Take your most important semester goal and break it into weekly steps. Work backwards from the deadline:

Week 8 (final): Goal complete
Week 6: 70% of the way there
Week 4: 40% of the way there
Week 2: 10% of the way there — what small step starts the momentum?

Write out each milestone. This becomes your roadmap. You will check in against this every week during your reflection modules.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — Map Your Victory',
    description: `You cannot win a game you have not defined. Every tribute who enters the arena needs to know what they are fighting for and what winning looks like. This mission forces you to define your win condition in specific, measurable terms.`,
    winCondition: `Submit a Google Doc with: (1) your end-of-semester vision paragraph, (2) your 3 SMART goals with all 5 dimensions filled in, and (3) your weekly milestone breakdown for your most important goal. Reflection must explain what would have to be true for you to look back on this semester as a success.`,
  },

  freeTools: [
    { name: 'Notion', url: 'https://notion.so', description: 'Build a goal tracker and project dashboard. Free for personal use.' },
    { name: 'Google Sheets', url: 'https://sheets.google.com', description: 'Track milestones and progress over time in a simple spreadsheet.' },
    { name: 'Trello', url: 'https://trello.com', description: 'Visual kanban board for tracking weekly tasks. Free tier available.' },
  ],

  reflectionQuestion: `Look at your three SMART goals. Which one scares you the most, and why? The goal that makes you slightly uncomfortable is usually the one that matters most. What would you need to do in the next 7 days to start making progress on it?`,
}

// ─────────────────────────────────────────────
// Module 6 — Design Your MVP
// ─────────────────────────────────────────────
const module6: ModuleContent = {
  concept: `An MVP — Minimum Viable Product — is the simplest version of your product that still delivers the core value to your customer. It is not a rough draft and it is not a prototype. It is the smallest thing you can build that actually works for your customer and teaches you whether your core assumption is true.

The purpose of an MVP is to answer the riskiest question in your business as fast and cheaply as possible. That question is: "Will someone use this, and will it solve their problem?" You build the minimum because everything extra is waste until you know the answer is yes.

Most first-time founders make the mistake of over-building their MVP. They add features, polish the design, and spend months building something perfect before showing it to anyone. That is the wrong order. Build the smallest possible thing. Show it to real people. Learn. Then build more.`,

  whyItMatters: `The history of technology is littered with products that spent years in development and launched to no audience. Building too much before validating is one of the most expensive mistakes a founder can make — expensive in time, money, and motivation.

The MVP approach forces you to confront reality early, when it is still cheap to change. You will almost certainly discover that your customers need something slightly different from what you thought. The MVP is what lets you discover that in week 6 instead of week 60.`,

  realWorldExample: `When Drew Houston came up with the idea for Dropbox in 2007, he faced a problem: building real file-syncing software would take months, and he had no idea if anyone would actually want it. So he did something brilliant. He made a 3-minute demo video showing how the product would work — as if it already existed.

He posted it on Hacker News. Overnight, 75,000 people signed up for the waitlist. He had validated massive demand before writing a single line of production code. That video was his MVP. It cost nothing to make and answered the most important question: "Do people want this?" The answer was unambiguously yes.

Your MVP does not have to be software. It can be a video, a landing page, a Google Form, or a manual process that delivers the value by hand. Whatever answers your riskiest question the fastest is the right MVP.`,

  steps: [
    {
      title: 'Identify your single core feature',
      duration: '10 min',
      content: `Write down every feature you want your product to eventually have. List them all — no filtering.

Now draw a line. On one side: the ONE feature that delivers the core value — the thing your customer would pay for or come back for. On the other side: everything else.

Your MVP only includes the core feature. Everything else is V2. This is hard. Do it anyway.

Example: A tutoring app's core feature is "student asks a question and gets a clear explanation back." That's it. The scheduling system, the gamification, the social features — all V2.`,
    },
    {
      title: 'Choose your MVP format',
      duration: '10 min',
      content: `Select the simplest format that demonstrates your core feature:

• LANDING PAGE MVP: A single page that describes the product and collects email signups (validates interest)
• WIZARD OF OZ MVP: You manually deliver the product's output while the user thinks it's automated (validates willingness to use)
• DEMO VIDEO MVP: A screen recording or walkthrough showing the product as if it exists
• NO-CODE PROTOTYPE: Built with Carrd, Glide, Softr, or similar — functional but simple
• GOOGLE FORM MVP: Collect requests manually, respond manually, see if people come back

Choose the format that answers your riskiest question fastest.`,
    },
    {
      title: 'Sketch your MVP in 3 screens or steps',
      duration: '15 min',
      content: `Using Canva, Whimsical, or even paper, sketch the 3 most important screens or steps in your MVP. Label what each element does.

You are not designing — you are communicating the flow:
Screen 1: What does the user see first?
Screen 2: What action do they take?
Screen 3: What result do they get?

Keep it extremely simple. Boxes and labels are enough. The goal is to have a blueprint before you start building.`,
    },
    {
      title: 'Build it (or begin building it)',
      duration: '30 min',
      content: `Start building your MVP. Use the no-code tool that matches your format. You do not need to finish it in this session — the goal is to make meaningful progress.

Recommended tools by MVP type:
• Landing page: Carrd.co (free, 30 min to launch)
• Form-based: Google Forms + Sheets
• App prototype: Glide (glideapps.com) — builds apps from Google Sheets for free
• Demo video: Loom.com — record your screen for free

Do not aim for perfection. Aim for functional.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — First Blood',
    description: `The tribute who survives the first day of the arena is the one who moves first and moves smart. They do not wait for perfect conditions. They identify the most important thing they need and go get it. Your MVP is your first move. Make it count.`,
    winCondition: `Submit either (1) a link to a live MVP (landing page, Google Form, prototype), or (2) a demo video showing your MVP in action, or (3) a Canva/Whimsical mockup of your 3-screen MVP flow. Reflection must explain your core feature and why you chose the MVP format you did.`,
  },

  freeTools: [
    { name: 'Carrd', url: 'https://carrd.co', description: 'Build a single-page MVP landing page in 30 minutes. Free for 3 sites.' },
    { name: 'Glide', url: 'https://glideapps.com', description: 'Turn a Google Sheet into a working mobile app. No code required. Free tier available.' },
    { name: 'Whimsical', url: 'https://whimsical.com', description: 'Sketch wireframes and flowcharts quickly. Free for students.' },
  ],

  reflectionQuestion: `What is the one assumption your MVP is built on — the thing that must be true for your product to work? How will you know within the next two weeks whether that assumption is correct or not? What specific signal will tell you yes or no?`,
}

// ─────────────────────────────────────────────
// Module 7 — Week 1 Reflection
// ─────────────────────────────────────────────
const module7: ModuleContent = {
  concept: `Reflection is not journaling for its own sake — it is a strategic tool. The best founders in history have been obsessive self-assessors. They review their decisions, identify what is working, and ruthlessly cut what is not. Without reflection, you repeat mistakes. With it, you compound progress.

Arena 1 (The Reaping) has tested your ability to find a problem, understand your customer, research your tools, set goals, and design an MVP. That is a significant amount of work. This module exists to help you consolidate what you have learned, identify gaps, and reset your focus before entering Arena 2.

Think of this as halftime. Not a rest — a recalibration.`,

  whyItMatters: `Studies on learning consistently show that spaced review dramatically improves retention and application. When you pause to reflect on what you have done, you strengthen the neural connections that make that knowledge usable. Founders who do not reflect do not get better — they just get busier.

The most important things you will learn in this course will not come from the lesson content. They will come from your own experience of trying things, failing, adjusting, and trying again. This module asks you to extract those lessons explicitly so you can use them.`,

  realWorldExample: `Jeff Bezos writes an annual shareholder letter that is really a founder's reflection on what Amazon learned that year. His 1997 letter is now studied in business schools around the world. In it, he set out Amazon's core philosophy — "it's still Day 1" — and reflected honestly on what worked, what didn't, and what he committed to going forward.

Ray Dalio, founder of Bridgewater Associates, built an entire management philosophy out of reflection. His book "Principles" is literally a distillation of lessons he wrote down every time something went wrong. The habit of capturing lessons, not just experiencing them, turned his failures into assets.`,

  steps: [
    {
      title: 'Score yourself honestly on Arena 1',
      duration: '10 min',
      content: `Rate yourself 1-5 on each Arena 1 module:
• M1: Did I truly commit to this course and define my founder identity? (1-5)
• M2: Did I find a real, specific niche — not a vague one? (1-5)
• M3: Did I actually talk to real people, or did I make assumptions? (1-5)
• M4: Do I understand which AI tools are relevant to my product? (1-5)
• M5: Are my goals truly SMART, or are they still vague? (1-5)
• M6: Is my MVP the simplest possible version of my core idea? (1-5)

Be honest. Nobody is grading this self-assessment. Its value is proportional to your honesty.`,
    },
    {
      title: 'Write your 3 biggest lessons from Arena 1',
      duration: '15 min',
      content: `Think about everything that happened in the last few weeks. Write 3 specific lessons — things you actually learned from doing, not things you already knew from reading.

Format each lesson like this:
• WHAT HAPPENED: (specific situation)
• WHAT I ASSUMED: (what I thought would happen)
• WHAT ACTUALLY HAPPENED: (what really happened)
• WHAT I WILL DO DIFFERENTLY: (specific change going forward)

Generic lessons ("I learned to work harder") are not useful. Specific lessons ("I assumed people would want a to-do list app, but every person I talked to said they already have five apps they don't use") are the ones that will change how you build.`,
    },
    {
      title: 'Identify your single biggest risk',
      duration: '10 min',
      content: `Every early-stage product has a single biggest risk — the thing that is most likely to make it fail. Write down yours honestly.

Common early-stage risks:
• "Nobody actually wants this enough to change their behavior"
• "The AI tool I chose doesn't do this well enough"
• "My niche is too small to build a real business"
• "I don't have access to my target customer"

For your biggest risk, write one specific action you will take in Arena 2 to test or reduce that risk.`,
    },
    {
      title: 'Write your Arena 2 commitment',
      duration: '5 min',
      content: `End your reflection with a single paragraph: what are you committing to in Arena 2 (The Training Center)? Be specific. Not "I will work harder" but "I will talk to 5 more potential users, run a real user test on my prototype, and have a working version by Module 11."

Read this paragraph before you start each module in Arena 2. Hold yourself to it.`,
    },
  ],

  gameMission: {
    title: 'The Reaping — Survive and Advance',
    description: `Not every tribute who enters the arena makes it to the Training Center. The ones who do are not necessarily the strongest — they are the ones who assessed their situation honestly and adapted. This reflection is your assessment. Complete it honestly and you advance.`,
    winCondition: `Submit a Google Doc with: (1) your Arena 1 self-scores with brief explanations, (2) your 3 structured lessons, (3) your biggest risk and your plan to address it, and (4) your Arena 2 commitment paragraph. This is a reflection module — depth and honesty matter more than length.`,
  },

  freeTools: [
    { name: 'Google Docs', url: 'https://docs.google.com', description: 'Write your reflection in a doc you will keep for the full semester.' },
    { name: 'Notion', url: 'https://notion.so', description: 'Build a founder journal that tracks lessons across all four arenas.' },
    { name: 'Claude', url: 'https://claude.ai', description: 'Use AI to help you think through your lessons and challenge your assumptions.' },
  ],

  reflectionQuestion: `If you could go back and do one thing differently in Arena 1, what would it be and why? Now — given that you cannot go back — how will you compensate for that gap in Arena 2?`,
}

// ─────────────────────────────────────────────
// Module 8 — Prompt Engineering 101
// ─────────────────────────────────────────────
const module8: ModuleContent = {
  concept: `Prompt engineering is the skill of communicating with AI effectively. Just as the quality of a Google search depends on the quality of your search terms, the quality of an AI output depends entirely on the quality of your prompt. Bad prompt in, bad output out. Precise prompt in, remarkable output out.

A well-engineered prompt typically has four components: ROLE (tell the AI who it is), CONTEXT (give it the situation), TASK (tell it exactly what to do), and FORMAT (tell it how to structure the output). When you include all four, AI goes from vague assistant to precise specialist.

This is a skill that compounds. The better you get at prompting, the more leverage you get from every AI tool you use — and the faster you can build, iterate, and test your product.`,

  whyItMatters: `Prompt engineering is the new coding. In 2025, the ability to get precise, useful outputs from AI is as valuable as the ability to write a function in Python. It is a skill that transfers across every AI tool, every use case, and every product you will ever build.

The founders who understand prompt engineering use AI as a multiplier. The ones who don't use it as a novelty. The difference in output quality — and speed — is enormous.`,

  realWorldExample: `GitHub Copilot, built on OpenAI's code generation models, changed software development overnight when it launched in 2021. Senior engineers at companies like Stripe, Shopify, and Meta reported writing code 30-50% faster. The ones who got the most out of it were not the ones who let it autocomplete blindly — they were the ones who learned to write precise, context-rich prompts that guided the AI toward exactly what they needed.

Thomas Dohmke, CEO of GitHub, said in 2023 that "the developer of the future is a developer who knows how to talk to AI." The same is true for every founder.`,

  steps: [
    {
      title: 'Learn the 4-part prompt structure',
      duration: '10 min',
      content: `Practice the ROLE-CONTEXT-TASK-FORMAT structure with this example:

WEAK PROMPT: "Write a product description for my app."

STRONG PROMPT:
ROLE: "You are a conversion copywriter specializing in SaaS products for students."
CONTEXT: "I am building an AI study tool for high school juniors preparing for AP exams. My target customer is stressed, time-poor, and skeptical of apps that overpromise."
TASK: "Write a 3-sentence product description that focuses on the time-saving benefit and uses the word 'finally' once."
FORMAT: "Plain paragraph. No bullet points. Under 60 words."

Run both prompts in ChatGPT or Claude. Compare the outputs. Write down what you notice.`,
    },
    {
      title: 'Practice 5 advanced prompting techniques',
      duration: '20 min',
      content: `Test each of these techniques with an AI tool:

1. CHAIN OF THOUGHT: Add "Think step by step" to any analytical question
2. FEW-SHOT EXAMPLES: "Here are 2 examples of what I want. Now do it for mine: [example 1], [example 2]"
3. PERSONA CONSTRAINT: "You are [expert]. You never use jargon. You speak directly."
4. TEMPERATURE CONTROL (via instruction): "Give me 5 different approaches. Make each one distinctly different from the last."
5. CRITIC MODE: "Now critique your own answer. What did you get wrong or oversimplify?"

For each technique, save one example of input and output in your Google Doc.`,
    },
    {
      title: 'Build a prompt library for your product',
      duration: '20 min',
      content: `Create a "prompt library" — a Google Doc with 5 prompts specifically designed for your product. For each prompt, include:
• The prompt itself (complete, using the 4-part structure)
• The use case (when you would use it)
• Sample output (run it once and paste the result)

Examples:
• A prompt that generates content in your product's voice
• A prompt that helps you research your niche
• A prompt that writes user stories ("As a [user], I want to [action] so that [benefit]")
• A prompt that critiques your product concept
• A prompt that generates customer interview questions`,
    },
  ],

  gameMission: {
    title: 'Training Center — Master Your Weapon',
    description: `Every tribute in the Training Center specializes in at least one weapon. Prompt engineering is yours. The tribute who knows how to use their tools precisely has an enormous advantage over the one who swings randomly. This mission proves you can use AI with precision, not just luck.`,
    winCondition: `Submit a Google Doc with: (1) your side-by-side comparison of weak vs strong prompt outputs, (2) your notes on all 5 advanced techniques with examples, and (3) your completed 5-prompt library for your product. Reflection must include the single prompting technique that surprised you most and how it changes how you will use AI going forward.`,
  },

  freeTools: [
    { name: 'Claude', url: 'https://claude.ai', description: 'Anthropic\'s AI assistant — excellent for complex reasoning and long-form work.' },
    { name: 'ChatGPT', url: 'https://chat.openai.com', description: 'OpenAI\'s flagship model. Free tier available. Great for practicing prompt techniques.' },
    { name: 'PromptHero', url: 'https://prompthero.com', description: 'Library of high-quality prompts across categories. Learn by example.' },
  ],

  reflectionQuestion: `Write the most important prompt you could use right now to accelerate your product development. What makes it powerful? Run it and share both the prompt and the output in your reflection.`,
}

// ─────────────────────────────────────────────
// Module 9 — Data Collection Strategy
// ─────────────────────────────────────────────
const module9: ModuleContent = {
  concept: `Data is evidence. Before you build more, you need evidence that your idea is solving a real problem in a way people actually want. Data collection at this stage means gathering structured information from potential users through surveys, interviews, and behavioral observation — not guessing based on your own preferences.

There are two types of data: quantitative (numbers, percentages, ratings) and qualitative (words, stories, emotions). You need both. Quantitative data tells you what is happening. Qualitative data tells you why. A survey might tell you that 70% of students feel unprepared before tests (quantitative). An interview tells you that they specifically feel unprepared because they don't know what to review first (qualitative). The why is where the product insight lives.

Data collection is also how you build your audience before your product is ready. People who answer your survey are potential beta users. The act of collecting data is also the act of building a relationship.`,

  whyItMatters: `The graveyard of failed startups is full of products that were built based on assumptions. The founders thought they knew what the customer wanted. They were wrong. The companies that survive validate their assumptions with data before they over-invest in building.

More practically: a well-designed survey with 50 responses is worth more than 100 hours of building. It tells you what to build, which features matter most, and whether your niche statement is accurate — before you have wasted months on the wrong thing.`,

  realWorldExample: `Before Dropbox launched, Drew Houston collected 75,000 email signups with a 3-minute demo video. Before Superhuman launched its email client, founder Rahul Vohra surveyed every potential user and used a specific question — "How would you feel if you could no longer use Superhuman?" — to find his product-market fit score. He refused to launch until 40% of users answered "Very disappointed."

Both founders used data — not gut feeling — to make their biggest decisions. The data told them when to build, when to wait, and when to change direction.`,

  steps: [
    {
      title: 'Design a 7-question survey for your target audience',
      duration: '15 min',
      content: `Create a Google Form or Typeform with exactly 7 questions. Use this structure:

Q1: Screening question (confirms they are your target user)
Q2: How often do you experience [the problem]?
Q3: How frustrated are you when [the problem] happens? (1-5 scale)
Q4: What do you currently do to deal with [the problem]?
Q5: What do you wish existed that doesn't?
Q6: Open-ended: describe the last time [the problem] affected you
Q7: Would you be interested in trying a free early version of a solution? (Yes/Maybe/No + email field)

Keep questions short and specific. Avoid leading questions. The goal is honest data, not validation of what you want to hear.`,
    },
    {
      title: 'Get 10 survey responses',
      duration: '30 min',
      content: `Share your survey with at least 10 people who match your target persona. Possible channels:
• Text your classmates, friends, family who fit the profile
• Post in a relevant group chat, Discord server, or class
• Ask your teacher to share with other classes
• Post in a relevant subreddit (check posting rules first)

10 responses is the minimum. 20+ is better. Track the source of each response so you know which channel worked best — this is an early test of your marketing ability.`,
    },
    {
      title: 'Analyze your results and identify patterns',
      duration: '15 min',
      content: `Once you have responses, look for:

QUANTITATIVE PATTERNS:
• What % of respondents confirmed they have your problem?
• What was the average frustration score?
• What % said yes/maybe to trying your product?

QUALITATIVE PATTERNS:
• What words kept coming up in the open-ended answers?
• Was the problem they described the same problem you thought they had?
• Any surprising responses that change your thinking?

Write a 1-page summary of your findings. This is the foundation for everything you build next.`,
    },
  ],

  gameMission: {
    title: 'Training Center — Intelligence Gathering',
    description: `No military commander enters a battle without intelligence. No founder should build a product without data. This mission requires you to collect real data from real people — not from your own head. The insights you find here will shape everything you build in the next 20 modules.`,
    winCondition: `Submit: (1) a link to your live survey, (2) a screenshot of your responses (minimum 10), and (3) your written analysis with quantitative and qualitative patterns. Reflection must include the most surprising thing your data revealed.`,
  },

  freeTools: [
    { name: 'Google Forms', url: 'https://forms.google.com', description: 'Build and share surveys for free. Results auto-populate into Google Sheets.' },
    { name: 'Typeform', url: 'https://typeform.com', description: 'More engaging survey format with higher completion rates. Free for 10 responses/month.' },
    { name: 'Notion', url: 'https://notion.so', description: 'Organize and analyze your research notes in one place.' },
  ],

  reflectionQuestion: `Look at your survey results honestly: did the data confirm your assumptions, challenge them, or completely surprise you? Describe specifically how your product idea has changed (or should change) based on what your potential customers actually said.`,
}

// ─────────────────────────────────────────────
// Module 10 — Build Your First Prototype
// ─────────────────────────────────────────────
const module10: ModuleContent = {
  concept: `A prototype is a working — or nearly working — version of your product that you can put in front of real users. Unlike a mockup (which is a picture of your product) or an MVP concept (which is an idea), a prototype is something someone can actually touch and use. It does not need to be perfect. It does not need to be complete. It needs to be real enough to generate real feedback.

No-code tools have made prototyping accessible to every founder, regardless of technical background. You can build a functional app with Glide in an afternoon. You can build a working chatbot with Botpress in two hours. You can build a landing page with a live email capture in 30 minutes with Carrd.

The goal of your first prototype is one thing: put something in front of a real user this week and watch what they do with it.`,

  whyItMatters: `You cannot predict how people will use your product until they use it. Every founder who has watched a real user interact with their product for the first time has been surprised. Users click the wrong things, get confused by what seems obvious, and gravitate toward features the founder thought were secondary.

This feedback is priceless — but only if you get it early, when it is still cheap and fast to change things. The longer you wait to put your product in front of users, the more expensive every piece of feedback becomes.`,

  realWorldExample: `Nick Swinmurn had an idea in 1999: an online store that sold shoes. But building a real inventory-based e-commerce site would cost hundreds of thousands of dollars. So he built a fake version. He went to local shoe stores, photographed their inventory with permission, and posted the photos online as if the shoes were his to sell. When someone ordered, he went to the store, bought the shoes at retail price, and mailed them to the customer.

He was losing money on every sale — but he was proving that people would buy shoes online. That prototype, which was really just photographs and manual fulfillment, became Zappos, which Amazon acquired for $1.2 billion in 2009.`,

  steps: [
    {
      title: 'Choose your no-code building tool',
      duration: '10 min',
      content: `Based on your MVP type, choose the right tool:

FOR APPS: Glide (glideapps.com) — builds apps from Google Sheets in minutes
FOR WEBSITES: Carrd (carrd.co) — single-page sites, free
FOR CHATBOTS: Botpress (botpress.com) or Voiceflow (voiceflow.com) — free tiers
FOR FORMS + AUTOMATION: Google Forms + Zapier
FOR VISUAL TOOLS: Softr (softr.io) — builds client portals and internal tools from Airtable

Spend 10 minutes watching one tutorial for your chosen tool on YouTube before you start building. Do not skip this — 10 minutes of setup saves 2 hours of frustration.`,
    },
    {
      title: 'Build your prototype — core flow only',
      duration: '45 min',
      content: `Build just the core flow: the 2-3 screens or steps that deliver your product's core value. Do not add extra features. Do not worry about design.

Checklist:
✓ Does the user have a clear starting point?
✓ Can they take the core action your product is built on?
✓ Do they get a result or output they care about?

If yes to all three, your prototype is ready to test. If not, keep building until you get there.

Take a screenshot or record a short Loom video of your prototype as you work.`,
    },
    {
      title: 'Run a 15-minute user test',
      duration: '25 min',
      content: `Find ONE person who matches your target persona and walk them through your prototype. Do not explain how it works — just say "I built this to help with [problem]. Can you try to use it?"

Watch silently. Do not help. Take notes on:
• Where they got confused
• What they clicked first
• What they said out loud
• What they tried to do that the product didn't allow

After they finish, ask 3 questions:
1. "What did you think this product was for?"
2. "What was confusing?"
3. "Would you use this? Why or why not?"

Write down every answer verbatim.`,
    },
  ],

  gameMission: {
    title: 'Training Center — First Build',
    description: `Tributes who survive the arena are not the ones who planned the most — they are the ones who acted while others were still thinking. Your prototype is your first real action in the competition. Build it, test it, and come back with evidence.`,
    winCondition: `Submit: (1) a link to your live prototype OR a Loom demo video, (2) your user test notes (written), and (3) a list of the top 3 changes you need to make based on what you observed. Reflection must describe the moment your user did something you did not expect.`,
  },

  freeTools: [
    { name: 'Glide', url: 'https://glideapps.com', description: 'Build a working mobile app from a Google Sheet in under an hour. Free tier available.' },
    { name: 'Botpress', url: 'https://botpress.com', description: 'Build AI-powered chatbots without code. Free tier with generous limits.' },
    { name: 'Loom', url: 'https://loom.com', description: 'Record your screen and camera simultaneously. Free for students. Perfect for user tests.' },
  ],

  reflectionQuestion: `Describe the gap between what you thought your product would do for users and what it actually did when they used it. What is the single most important change you are making to your prototype as a result of your user test?`,
}

// ─────────────────────────────────────────────
// Module 11 — User Testing Basics
// ─────────────────────────────────────────────
const module11: ModuleContent = {
  concept: `User testing is the structured process of watching real people use your product and using what you observe to make it better. It is different from a survey (which asks what people think) and different from a demo (which shows people what you built). User testing watches what people actually do — and human behavior is always more honest than human opinion.

The most important rule of user testing: do not help. The moment you start explaining your product to a user, you have destroyed the test. In the real world, you will not be standing next to every user telling them how to use it. If they cannot figure it out without your help, that is critical information.

You are looking for friction — moments where the user hesitates, gets confused, clicks the wrong thing, or gives up. Friction is where your product needs to improve.`,

  whyItMatters: `Steve Jobs famously said that customers don't know what they want until you show it to them — but he did not mean you should ignore customers. He meant that customers cannot invent the future for you. They can absolutely tell you what is confusing, what is broken, and what does not solve their problem. You have to watch and listen.

Companies that skip user testing build products for themselves, not for their users. The features that seem obvious to the founder are often invisible to the customer. User testing closes that gap.`,

  realWorldExample: `When the team at Airbnb was redesigning their booking flow in 2012, they discovered through user testing that guests were abandoning the process at the payment screen. They assumed it was because of price. It turned out that users were confused about when they would actually be charged — they thought they would be charged immediately rather than when the host accepted.

One sentence of clarification — "You won't be charged until the host accepts your request" — increased booking completions by a significant percentage. That insight came only from watching users in the moment, not from asking them what they thought of the payment flow.`,

  steps: [
    {
      title: 'Set up your user test session',
      duration: '10 min',
      content: `Prepare for your user test:

1. Define what you are testing: "I want to know if users can successfully [complete the core action] without any help from me."

2. Write a task prompt: "Imagine you want to [solve the problem your product solves]. Use this product to do that." Keep it simple. Do not mention specific features.

3. Decide what you will observe: Click paths? Time to complete? Moments of hesitation? Words they say out loud?

4. Prepare your note-taking: Have a blank doc open. You are recording observations, not opinions.`,
    },
    {
      title: 'Run tests with 3 different users',
      duration: '45 min',
      content: `Run the same test with 3 different users who match your persona. For each session:

• Give the task prompt. Say nothing else.
• Observe silently for 5-10 minutes.
• Write down exactly what they do, in order.
• Note specific moments of confusion (they pause, backtrack, or say "huh?")
• After the test, ask: "What was confusing?" "What did you expect to happen when you did X?" "Would you use this again?"

3 users will show you patterns. If all 3 get stuck in the same place, you have found your biggest UX problem.`,
    },
    {
      title: 'Build a friction map and fix the top issue',
      duration: '20 min',
      content: `Organize your observations into a "friction map":

HIGH FRICTION: Things all 3 users struggled with
MEDIUM FRICTION: Things 2 out of 3 users struggled with
LOW FRICTION: Things 1 user struggled with

Now fix your #1 high-friction issue. This might be:
• Rewriting a confusing label or button
• Removing a step that users kept skipping
• Adding a piece of information users kept looking for
• Changing the order of screens based on how users naturally moved

Document the before/after in your Google Doc with a screenshot.`,
    },
  ],

  gameMission: {
    title: 'Training Center — Learn From the Arena',
    description: `The tribute who studies previous arenas, learns the terrain, and adapts their strategy before they fight is the one who survives. User testing is how you learn the terrain. This mission requires you to run structured tests and come back with real data — not opinions, not guesses.`,
    winCondition: `Submit: (1) your task prompt, (2) observation notes from all 3 user tests, (3) your friction map, and (4) documentation of the fix you made (before/after screenshot or description). Reflection must describe the highest-friction moment and why you think it happened.`,
  },

  freeTools: [
    { name: 'Maze', url: 'https://maze.co', description: 'Run remote user tests with clickable prototypes. Free tier available.' },
    { name: 'Loom', url: 'https://loom.com', description: 'Record user test sessions with screen + face cam simultaneously.' },
    { name: 'Hotjar', url: 'https://hotjar.com', description: 'Heatmaps and session recordings for web products. Free for small sites.' },
  ],

  reflectionQuestion: `Out of everything you observed in your user tests, what is the one insight that most challenges how you thought about your product? What does it tell you about the gap between building for yourself and building for your user?`,
}

// ─────────────────────────────────────────────
// Module 12 — Iterate and Improve
// ─────────────────────────────────────────────
const module12: ModuleContent = {
  concept: `Iteration is the heartbeat of product development. Build something. Measure what happens. Learn from the data. Build something better. Repeat. This loop — popularized by Eric Ries in "The Lean Startup" as Build-Measure-Learn — is the engine behind every successful product you use today.

The key insight of iteration is that your first version is always wrong in some important way. Not failed — wrong in a specific, learnable, fixable way. The goal is not to get it right the first time. The goal is to get it wrong in ways you can quickly learn from and correct.

Iteration velocity matters. The team that can run 10 iterations in the time it takes another team to run 1 will win — not because they are smarter, but because they learn faster. Speed of learning is speed of winning.`,

  whyItMatters: `The products you use every day — Instagram, Spotify, Notion, Google Maps — are the result of thousands of iterations. They look nothing like their first versions. Instagram was originally a check-in app called Burbn. Spotify's first interface was so ugly that employees were embarrassed to show it publicly.

The founders did not build the right product first. They built something, measured the response, learned, and built something better. If they had waited until it was perfect, they would never have launched. And if they had refused to change after launching, they would have died.`,

  realWorldExample: `Kevin Systrom and Mike Krieger launched Burbn in 2010 — a location check-in app with a lot of features. It was messy and complicated. But they noticed that one feature was disproportionately popular: photo sharing with filters. They stripped away everything else. They relaunched as Instagram in October 2010. One million users in two months. One billion users ten years later.

The decision to cut was the most important product decision in Instagram's history. That decision was only possible because they were paying attention to usage data and willing to throw away everything they had built that wasn't working.`,

  steps: [
    {
      title: 'Audit your product against your user test data',
      duration: '15 min',
      content: `Pull up all your user test notes and survey data from Modules 9-11. Create a simple table:

WHAT IS WORKING (users completed it, liked it, came back to it):

WHAT IS BROKEN (users couldn't do it, got confused, gave up):

WHAT IS MISSING (users tried to do something your product doesn't support):

WHAT IS UNNECESSARY (users skipped it or didn't notice it):

This audit tells you exactly where to spend your next iteration.`,
    },
    {
      title: 'Prioritize your changes using the ICE framework',
      duration: '10 min',
      content: `Take your list of issues and improvements. Score each one:

IMPACT: How much will fixing this improve the user experience? (1-10)
CONFIDENCE: How confident are you this change will work? (1-10)
EASE: How easy is this to implement? (1-10)

ICE Score = (Impact + Confidence + Ease) / 3

Rank your changes by ICE score. Work on the highest-scoring items first. This prevents you from spending time on things that are easy but don't matter much.`,
    },
    {
      title: 'Ship your v2',
      duration: '30 min',
      content: `Implement your top 3 changes from the ICE prioritization. These should be:
• At least one fix to a broken element
• At least one addition of a missing feature
• At least one removal of an unnecessary element

Document the changes with before/after descriptions or screenshots.

After you ship v2, test it with at least one person from your original user test group. Ask: "Is this better? What's still confusing?" Their reaction to the improvement tells you whether your iteration was in the right direction.`,
    },
  ],

  gameMission: {
    title: 'Training Center — Adapt or Die',
    description: `In every arena, the tribute who refuses to adapt to new information dies. The tribute who observes, adjusts, and keeps moving survives. Your product is your weapon. An unimproved weapon in round two is a liability. This mission is your v2 — prove you learned something.`,
    winCondition: `Submit: (1) your product audit table, (2) your ICE prioritization with scores, (3) documentation of the 3 changes you made in v2, and (4) feedback from your v2 test. Reflection must explain the most important thing you cut from your product and why cutting it made it better.`,
  },

  freeTools: [
    { name: 'Notion', url: 'https://notion.so', description: 'Track your iteration log — what you changed, why, and what happened.' },
    { name: 'Whimsical', url: 'https://whimsical.com', description: 'Quickly update your wireframes as you iterate on design.' },
    { name: 'Google Analytics', url: 'https://analytics.google.com', description: 'If your product is web-based, track which pages users actually visit. Free.' },
  ],

  reflectionQuestion: `Look at v1 and v2 side by side. What is the most significant difference? What would your product look like if you had built v2 first — and what does that tell you about why building v1 first was actually necessary?`,
}

// ─────────────────────────────────────────────
// Module 13 — AI Ethics and Responsibility
// ─────────────────────────────────────────────
const module13: ModuleContent = {
  concept: `AI systems learn from data — and data reflects the world as it is, not as it should be. That means AI can inherit and amplify existing biases, make discriminatory decisions, violate user privacy, and produce harmful outputs if built without careful thought about ethics and responsibility.

As a founder building an AI-powered product, you have a specific obligation: not just to make something useful, but to make something that does not harm the people it is supposed to help. This is not optional, and it is not just idealism. Products that harm users get shut down, sued, and destroyed. Ethical AI is also strategic AI.

The three most important ethical dimensions for a student founder are: BIAS (does your AI treat all users fairly?), PRIVACY (does your product handle user data responsibly?), and TRANSPARENCY (do users know what your AI is doing and why?).`,

  whyItMatters: `In 2018, Amazon quietly shut down an internal AI recruiting tool because it had learned to discriminate against women. The AI had been trained on 10 years of Amazon's hiring decisions — which, like most tech companies at the time, skewed heavily male. The AI learned that being male was a positive signal for getting hired, and it penalized resumes that included the word "women's" (as in "women's chess team").

Amazon's engineers did not intend to build a biased tool. They built it from biased data. The lesson is not that AI is evil — it is that every AI system reflects the values and blind spots of the humans who built it and the data it was trained on.`,

  realWorldExample: `Joy Buolamwini was a graduate student at MIT when she noticed that facial recognition software worked well on her colleagues — but not on her. She had to wear a white mask for the software to detect her face. She was a Black woman.

She published research showing that commercial facial recognition systems from IBM, Microsoft, and Face++ misidentified darker-skinned women at rates up to 34.7% higher than lighter-skinned men. Her work directly led IBM to stop selling facial recognition software to police departments. One researcher, paying attention to an ethical problem in an AI product, changed an industry.`,

  steps: [
    {
      title: 'Run an ethics audit on your product',
      duration: '15 min',
      content: `Answer these questions honestly for your product:

BIAS:
• What data is your AI trained on or using? Who created it?
• Could your product work differently for different groups of users (by race, gender, age, income)?
• Have you tested your product with users who are different from you?

PRIVACY:
• What data does your product collect from users?
• Where is that data stored?
• Could it be used in ways users would not expect or want?
• Do you have a privacy policy (even a simple one)?

TRANSPARENCY:
• Do users know when they are interacting with AI vs a human?
• Do users understand how decisions are made?
• Can users opt out or correct AI-generated information about them?

Write honest answers to all nine questions.`,
    },
    {
      title: 'Identify your top 2 ethical risks',
      duration: '10 min',
      content: `Based on your audit, identify the 2 ethical risks that are most relevant to your product. Be specific:

Not: "My product might have bias."
But: "My product recommends study resources based on past performance data. If a student had bad grades due to circumstances outside their control (not ability), the AI might underestimate them and show them less challenging content."

For each risk, write one sentence describing what you will do to reduce it.`,
    },
    {
      title: 'Write a simple user data commitment',
      duration: '10 min',
      content: `Write a plain-language statement — 3-5 sentences — that tells your users:
1. What data your product collects
2. How it is used
3. Who can see it
4. How to delete it

This does not need to be a legal document. It needs to be honest and clear enough that a 14-year-old could read it and understand what they are agreeing to.

Add this statement to your product's landing page or onboarding flow.`,
    },
  ],

  gameMission: {
    title: 'Training Center — The Guardian\'s Test',
    description: `Every powerful weapon in the arena can hurt allies as well as enemies. The tribute who wields power without wisdom becomes a threat to their own team. AI is your weapon. This mission tests whether you are wielding it with wisdom.`,
    winCondition: `Submit: (1) your completed ethics audit (all 9 questions answered honestly), (2) your top 2 ethical risks with mitigation plans, and (3) your user data commitment statement. Reflection must explain why ethical AI is a business advantage, not just a moral obligation.`,
  },

  freeTools: [
    { name: 'AI Fairness 360', url: 'https://aif360.mybluemix.net', description: 'IBM\'s open-source toolkit for detecting bias in AI models. Educational version available.' },
    { name: 'PrivacyPolicies.com', url: 'https://privacypolicies.com', description: 'Generate a simple privacy policy for your product. Free tier available.' },
    { name: 'Ethics Guidelines for AI (EU)', url: 'https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai', description: 'The EU\'s official framework for ethical AI development. Free to read.' },
  ],

  reflectionQuestion: `Imagine your product is used by 10,000 students next year. What is the worst realistic outcome that could happen if your product has a bias or privacy problem you did not catch? Now — what is the one specific thing you will do this week to prevent that outcome?`,
}

// ─────────────────────────────────────────────
// Module 14 — Week 2 Reflection
// ─────────────────────────────────────────────
const module14: ModuleContent = {
  concept: `You have now completed the Training Center. You have learned prompt engineering, collected real data, built a working prototype, run user tests, shipped a v2, and audited your product for ethical issues. That is seven modules of execution in the most intensive arena of the course.

This reflection module exists to do two things: measure how far you have come, and prepare you for what comes next. Arena 3 — The Arena — is where the real competition begins. You will be scaling, integrating, automating, and optimizing. The work becomes more technical and more strategic.

Before you advance, you need to be honest about the state of your product, the state of your skills, and the state of your commitment.`,

  whyItMatters: `The gap between founders who finish courses like this and those who do not is not talent or intelligence — it is the ability to self-assess and course-correct. Most people drift through the middle of a challenge on autopilot. The best founders treat every checkpoint as an opportunity to ask: "Is this working? What do I need to change?"

This reflection is that checkpoint.`,

  realWorldExample: `In 2004, after Google had already become a billion-dollar company, Larry Page and Sergey Brin brought in management coach Bill Campbell to run a retrospective on the company's first several years. They wanted to understand what had worked, what had not, and what they needed to build differently as they scaled.

That reflection process produced a set of management principles that shaped Google's culture for the next decade. The company that already looked successful from the outside was still doing the work of honest self-assessment. That is what separates companies that compound from companies that plateau.`,

  steps: [
    {
      title: 'Measure your product against your Module 5 goals',
      duration: '10 min',
      content: `Pull up the SMART goals you set in Module 5. For each goal:
• What progress have you made so far?
• Are you on track for your timeline?
• What is the biggest obstacle between you and achieving it?

Be specific and numerical where possible. "I said I would have 10 users by Week 10. I currently have 3. I am behind, and I need to [specific action] to catch up."`,
    },
    {
      title: 'Score yourself on Arena 2 skills',
      duration: '10 min',
      content: `Rate yourself 1-5 on each skill from Arena 2:
• Prompt engineering: Can I consistently get high-quality outputs from AI tools? (1-5)
• Data collection: Do I have real, structured evidence about my customer and their problem? (1-5)
• Prototyping: Can I build working product quickly with no-code tools? (1-5)
• User testing: Do I know how to run a structured test and interpret the results? (1-5)
• Iteration: Am I making product decisions based on data, not just intuition? (1-5)
• AI ethics: Does my product handle data and AI responsibly? (1-5)

Any score below a 3 needs attention before you advance to Arena 3.`,
    },
    {
      title: 'Write your Arena 3 battle plan',
      duration: '15 min',
      content: `Arena 3 (The Arena) will push you to scale, integrate, automate, and optimize your product. Based on where you are right now, answer:

1. What is the current state of your product? (Be honest — is it a real product, a half-built prototype, or a concept?)
2. What does "done" look like by the end of Arena 3?
3. What is your biggest technical challenge going into Arena 3?
4. Who could help you with that challenge? (Classmate, teacher, online community?)

Write this as a plan you will actually use — not for a grade, but for your own clarity.`,
    },
  ],

  gameMission: {
    title: 'Training Center — Survive to Fight Again',
    description: `Not every tribute who makes it through the Training Center is ready for the Arena. This reflection determines whether you are one of them. Honest self-assessment is not weakness — it is the prerequisite for genuine growth.`,
    winCondition: `Submit: (1) your goals check-in with progress measurements, (2) your Arena 2 skill scores with explanations, and (3) your Arena 3 battle plan. Reflection must be honest — especially about what you are not yet good at and what you plan to do about it.`,
  },

  freeTools: [
    { name: 'Notion', url: 'https://notion.so', description: 'Build a running founder journal that you update after every reflection module.' },
    { name: 'Google Docs', url: 'https://docs.google.com', description: 'Keep all four arena reflections in one long document for comparison.' },
    { name: 'Claude', url: 'https://claude.ai', description: 'Ask AI to challenge your battle plan and identify gaps you may have missed.' },
  ],

  reflectionQuestion: `What is the one thing about your product that you have been avoiding thinking about — the uncomfortable truth you keep pushing to the back of your mind? Write it down. What will happen if you continue to avoid it?`,
}

// ─────────────────────────────────────────────
// Module 15 — Scale Your Solution
// ─────────────────────────────────────────────
const module15: ModuleContent = {
  concept: `Scaling means building a product that can handle 10x, 100x, or 1000x more users without requiring 10x, 100x, or 1000x more effort from you. A product that only works when you are manually involved in every interaction is a job, not a business. Scaling is the transition from doing everything yourself to building systems that do the work for you.

For most student founders, scaling starts with a specific question: "What am I doing manually right now that could be automated?" Every manual step in your product — a response you type by hand, a file you send individually, a process you run once a day — is a scaling bottleneck waiting to be removed.

The tools that enable scaling are largely free at the early stage: Zapier, Make, Supabase, Vercel. The infrastructure to support thousands of users costs almost nothing until you actually have thousands of users. Remove that concern and focus on identifying what needs to be automated.`,

  whyItMatters: `WhatsApp had 450 million users and processed 50 billion messages per day when Facebook acquired it for $19 billion in 2014. They did it with 55 employees. That ratio — 8 million users per employee — was only possible because they had built systems that scaled. Every architectural decision they made favored automation over headcount.

You will not build WhatsApp in a semester. But the principle applies at every scale: the earlier you build for automation, the more you can accomplish without adding complexity.`,

  realWorldExample: `When Jan Koum built WhatsApp, he made a deliberate engineering decision: push notifications instead of SMS for message delivery, because push notifications were free at scale where SMS cost fractions of a cent per message. At 50 billion messages a day, that difference was worth billions.

You will not face a decision that dramatic this semester. But you will face decisions about how to handle 10 users vs 100 users vs 1,000 users. Starting those conversations now — even if you only have 5 users — is what separates products that scale from products that collapse under their own weight.`,

  steps: [
    {
      title: 'Map every manual step in your product',
      duration: '15 min',
      content: `Walk through your product from the perspective of a new user. List every step that currently requires you to do something manually:

• Do you send a welcome message by hand?
• Do you process submissions one at a time?
• Do you update a spreadsheet every time something happens?
• Do you manually share files or resources with users?
• Do you manually respond to questions?

Write down every single manual step. This is your scaling roadmap. Everything on this list is a future automation.`,
    },
    {
      title: 'Design your scaled architecture',
      duration: '15 min',
      content: `Imagine your product has 500 users next month. Draw or describe the system that would handle them:

FOR STORAGE: Where does your data live? (Google Sheets, Airtable, Supabase)
FOR DELIVERY: How does your product reach users? (Web app, email, SMS, app)
FOR SUPPORT: How do users get help? (FAQ, chatbot, email)
FOR ONBOARDING: How do new users get set up? (Automated or manual?)
FOR CONTENT: Is your content static or does it need to update? How?

You do not need to build all of this now. You need to know what you are building toward.`,
    },
    {
      title: 'Automate your highest-priority manual step',
      duration: '30 min',
      content: `Pick the single most time-consuming manual step from your list and automate it. Use Zapier, Make, or a built-in feature of your no-code tool.

Common automations:
• New form submission → send welcome email (Zapier: Typeform → Gmail)
• New user signup → add to tracking spreadsheet (Zapier: Glide → Sheets)
• User asks question → AI chatbot responds (Botpress or Voiceflow)
• New content added → notify subscribers (Mailchimp automation)

Document what the automation does, how you set it up, and how you will know it is working.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Build the Machine',
    description: `The tributes who win the arena do not fight every battle personally — they set traps, build systems, and let the terrain work for them. Your product is your arena. This mission asks you to stop doing everything by hand and start building systems that work without you.`,
    winCondition: `Submit: (1) your complete list of manual steps, (2) your scaled architecture diagram or description, and (3) documentation of your implemented automation (screenshot + explanation of what it does). Reflection must describe what you would need to automate to handle 1,000 users.`,
  },

  freeTools: [
    { name: 'Zapier', url: 'https://zapier.com', description: 'Connect 5,000+ apps and automate workflows. Free tier: 100 tasks/month.' },
    { name: 'Make', url: 'https://make.com', description: 'More powerful than Zapier for complex automation. Free tier: 1,000 operations/month.' },
    { name: 'Supabase', url: 'https://supabase.com', description: 'Free open-source database and backend. Scales from 0 to millions of users.' },
  ],

  reflectionQuestion: `What is the one thing your product currently does manually that, if automated, would change everything about how fast you can grow? What is stopping you from automating it this week?`,
}

// ─────────────────────────────────────────────
// Module 16 — Integration Strategies
// ─────────────────────────────────────────────
const module16: ModuleContent = {
  concept: `An integration connects two products so that data or actions in one automatically trigger something in the other. Integrations are the infrastructure of modern products — every tool you use daily is connected to other tools in ways you may never notice. When Spotify knows your workout pace from Apple Health. When Notion pushes reminders to Slack. When a Typeform response triggers a Mailchimp welcome email. All of these are integrations.

For a student founder, integrations are leverage. Instead of building every feature from scratch, you connect tools that already do what you need and focus your effort on the unique value only your product provides. You are not competing with Gmail or Stripe — you are using them as infrastructure to make your unique product more powerful.

The key question when evaluating an integration is: "Does this make my product deliver its core value better, or does it just add complexity?" Integrations should serve your user, not impress your teacher.`,

  whyItMatters: `Zapier was built entirely on the concept that integrating existing tools is more valuable than building new ones. The company was worth over $5 billion in 2021 with no funding. Their entire product is literally "connect this to that." They identified that the most valuable thing they could do was not build new software — it was help other software work together.

Every product you build will live in an ecosystem of tools your users already use. The more naturally your product fits into that ecosystem, the less friction you create, and the more likely users are to adopt and stick with it.`,

  realWorldExample: `When Wade Foster and Bryan Helmig built Zapier in 2011, they had a simple insight: most small businesses use 10-20 different software tools, and those tools do not talk to each other. Every founder who has manually copied data from one spreadsheet to another has experienced this problem.

Zapier's first version connected just a handful of apps. But the model worked so well — and the pain was so universal — that they expanded to thousands of integrations. They never built a single app feature that competed with their customers. They just built the connective tissue between existing tools. That single strategic choice made them a multi-billion dollar company.`,

  steps: [
    {
      title: 'Map your product\'s integration opportunities',
      duration: '15 min',
      content: `Think about the tools your users already use in their daily life. For each one, ask: "Could my product be more valuable if it connected to this?"

Common integration categories for student products:
• COMMUNICATION: Gmail, Slack, Discord, iMessage
• STORAGE: Google Drive, Notion, Airtable
• SCHEDULING: Google Calendar, Calendly
• PAYMENTS: Stripe, Gumroad (if monetizing)
• LEARNING: Google Classroom, Canvas, Schoology
• SOCIAL: Instagram, TikTok, LinkedIn

Create a table: Tool | How it could connect to your product | Value to user`,
    },
    {
      title: 'Build one integration using Zapier or Make',
      duration: '30 min',
      content: `Choose the integration that would most directly improve your user's experience and build it. Free tier tools:

Zapier (zapier.com): Easy setup, visual editor, 100 tasks/month free
Make (make.com): More flexible, 1,000 operations/month free

Example integrations to try:
• Google Form response → Email notification to you + user
• New Glide app signup → Row added to Google Sheet
• User completes something → Slack message to your dashboard
• Timer trigger → Send weekly email digest

Document the integration: what triggers it, what it does, and how you tested it.`,
    },
    {
      title: 'Test your integration end-to-end',
      duration: '15 min',
      content: `Run your integration 3 times with real or test data. For each run:
• Did it trigger correctly?
• Did it complete correctly?
• How long did it take?
• What could break it?

Write down the failure modes — things that would cause the integration to break or produce wrong results. For each failure mode, write one sentence about how you would handle it.

An integration that breaks silently is worse than no integration. Know your failure modes.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Build Your Alliances',
    description: `The tributes who win the arena do not win alone — they build alliances with others who have capabilities they lack. Your integrations are your alliances. Each one adds a capability to your product without requiring you to build it from scratch. This mission proves you know how to build alliances strategically.`,
    winCondition: `Submit: (1) your integration opportunity table, (2) documentation of your built integration (screenshots of Zapier/Make setup), and (3) your end-to-end test results with failure mode analysis. Reflection must explain how your product is stronger because of this integration.`,
  },

  freeTools: [
    { name: 'Zapier', url: 'https://zapier.com', description: 'The most popular integration platform. 5,000+ supported apps. 100 tasks/month free.' },
    { name: 'Make', url: 'https://make.com', description: 'Visual automation builder with more power than Zapier. Free tier available.' },
    { name: 'Pipedream', url: 'https://pipedream.com', description: 'Developer-friendly integration platform. Very generous free tier.' },
  ],

  reflectionQuestion: `If your product could only integrate with one other tool — the one that would make the biggest difference for your users — what would it be and why? Is that integration already built? If not, what is stopping you?`,
}

// ─────────────────────────────────────────────
// Module 17 — Automation Deep Dive
// ─────────────────────────────────────────────
const module17: ModuleContent = {
  concept: `Module 15 introduced automation as a scaling strategy. This module goes deeper. Automation is not just about connecting tools — it is about removing yourself from the critical path of your product. Every time a user gets value from your product without you doing anything, that is automation working.

There are three levels of automation: simple automation (one trigger, one action — "when user signs up, send welcome email"), workflow automation (a sequence of steps triggered by one event), and AI automation (where the actions taken depend on analysis of content, context, or user behavior). As a founder, you need all three.

The goal this module is to identify the highest-leverage workflow in your product — the sequence of steps that happens most often and is most critical to delivering value — and make it run without your involvement.`,

  whyItMatters: `Airbnb automated their dynamic pricing system so that host prices adjust automatically based on demand, local events, and competitor rates. Before this system existed, hosts had to manually update prices — most of them didn't, and they left significant money on the table.

After automation, the average host's revenue increased 40%. Airbnb did not add features — they removed the human from a workflow that could be handled by a system. That single automation created billions of dollars of value.`,

  realWorldExample: `When Pat Flynn built Smart Passive Income into a seven-figure business, the key automation was his email sequence. Every person who subscribed to his newsletter received a series of 10 carefully written emails over 10 days — delivering value, building trust, and eventually offering products. He wrote those emails once. The system sent them automatically to every subscriber, forever.

Flynn said this single automation earned him more money per hour spent than anything else he ever built. He spent 40 hours writing the sequence. It ran automatically for years. That is the power of workflow automation: write once, deploy forever.`,

  steps: [
    {
      title: 'Map your highest-frequency user workflow',
      duration: '15 min',
      content: `Identify the workflow in your product that happens most often. Write every step:

Example (tutoring app):
1. Student opens app
2. Student asks a question
3. App generates AI response
4. Student reads response
5. Student saves it or asks follow-up
6. Session ends

For each step, ask: "Is a human required here, or could this happen automatically?"

The steps that currently require you (or any human) to be involved are your automation targets.`,
    },
    {
      title: 'Design and build your automated workflow',
      duration: '30 min',
      content: `Choose the most impactful human-dependent step and automate it. Use Make or Zapier for multi-step workflows.

Advanced automation examples:
• Student completes an exercise → AI evaluates it → Score saved to database → Student gets feedback email
• User hasn't logged in for 3 days → Automatic re-engagement message sent
• New content added by teacher → All students automatically notified

In Make, you can build these as visual "scenarios" with multiple steps, filters, and conditional logic.

Build it, test it, and document it.`,
    },
    {
      title: 'Add error handling to your automation',
      duration: '15 min',
      content: `Every automation needs error handling — what happens when something goes wrong?

In Zapier: Use "Filters" to stop a workflow if data is missing or wrong
In Make: Use "Error handlers" on each step
In any system: Build a test run every Monday to confirm automations are still working

For your automation, write:
• Scenario 1: Everything works normally → what happens?
• Scenario 2: The trigger fires but data is incomplete → what happens?
• Scenario 3: The integration is broken → how will you find out?

Add at least one error handler to your automation.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Set Your Traps',
    description: `The most effective tributes in the arena do not fight every battle head-on — they set traps that do the work while they focus their energy on what only they can do. Your automated workflow is your trap. Set it once. Let it run.`,
    winCondition: `Submit: (1) your workflow map with human-dependent steps highlighted, (2) your automation in Make or Zapier (screenshot of the scenario/zap), and (3) your error handling documentation with all 3 scenarios. Reflection must explain what you will do with the time your automation saves you.`,
  },

  freeTools: [
    { name: 'Make', url: 'https://make.com', description: 'Build multi-step automations visually. More powerful than Zapier for complex flows.' },
    { name: 'n8n', url: 'https://n8n.io', description: 'Open-source automation tool. Can be self-hosted for free, or use cloud free tier.' },
    { name: 'Airtable', url: 'https://airtable.com', description: 'Database with built-in automation. Great for triggering actions when data changes.' },
  ],

  reflectionQuestion: `Now that you have automated part of your product, what does a week of "running" your product actually look like? What is still manual, and is that manual work valuable (only you can do it) or just something you haven't automated yet?`,
}

// ─────────────────────────────────────────────
// Module 18 — Performance Optimization
// ─────────────────────────────────────────────
const module18: ModuleContent = {
  concept: `Performance is the invisible feature. When your product is fast, users do not notice — they just use it. When it is slow, they leave. Research from Google shows that 53% of mobile users abandon a website if it takes more than 3 seconds to load. Amazon found that a 1-second improvement in page speed increased revenue by 1%. Performance is not a nice-to-have — it is a product feature.

For an AI-powered product, performance has an additional dimension: the response time of your AI. If your product generates a response that takes 30 seconds, users will disengage before it appears. The perception of speed is almost as important as actual speed. Showing progress while things load (spinners, progress bars, streaming text) keeps users engaged even when performance cannot be improved.

This module focuses on three things: measuring your current performance, identifying the biggest bottlenecks, and making at least one concrete improvement.`,

  whyItMatters: `Google once ran an experiment where they slowed their search results by 0.4 seconds. Searches dropped by 8 million per day. Four tenths of a second. The relationship between performance and user behavior is not linear — small changes in speed produce large changes in usage.

For a student product, the stakes are lower — but the principle holds. A user who has to wait 20 seconds for your AI to respond will not come back. A user who gets an instant response will tell their friends.`,

  realWorldExample: `When Netflix moved to a microservices architecture in 2008-2011, they were dealing with a performance crisis: their monolithic system could not scale, and outages were costing them users and revenue. Their engineering team made hundreds of specific performance improvements — caching, load balancing, database optimization — over three years.

By 2012, Netflix had 100% uptime during peak hours and had become one of the most reliable streaming services in the world. Their CTO Greg Peters said the key insight was measuring everything so they knew where the actual bottlenecks were, rather than guessing. You cannot optimize what you cannot measure.`,

  steps: [
    {
      title: 'Measure your product\'s current performance',
      duration: '15 min',
      content: `If your product is web-based, run it through these free tools:

Google PageSpeed Insights (pagespeed.web.dev): Enter your URL, get a performance score and specific issues
GTmetrix (gtmetrix.com): More detailed breakdown of load time, file sizes, and bottlenecks
Browser DevTools: Open Chrome, press F12, go to Network tab, refresh your page, see every request

Write down:
• Your PageSpeed score (0-100)
• Your page load time (seconds)
• The 3 largest files your page loads
• Any red/orange warnings in the report

If your product is not web-based (it's a chatbot, a form, etc.), measure response time instead: how many seconds from user action to user result?`,
    },
    {
      title: 'Identify and fix your biggest bottleneck',
      duration: '25 min',
      content: `Based on your measurements, identify the single biggest performance issue. Common issues and fixes:

LARGE IMAGES: Compress them using squoosh.app (free, runs in browser)
TOO MANY SCRIPTS: Remove unused plugins or third-party tools
SLOW AI RESPONSE: Add a loading indicator so users see progress
NO CACHING: If using a no-code platform, enable caching in settings
MOBILE PERFORMANCE: Test on a real phone, not just a laptop

Make at least one concrete change and measure the result. Document before and after.`,
    },
    {
      title: 'Add a performance perception layer',
      duration: '15 min',
      content: `Even if you cannot improve actual performance, you can improve the perception of performance:

• ADD A LOADING STATE: Show "Generating your answer..." with a spinner instead of a blank screen
• ADD PROGRESSIVE DISCLOSURE: Show the beginning of a response while the rest loads
• ADD A PROGRESS BAR: For multi-step processes, show where users are
• ADD SKELETON SCREENS: Show the shape of content before it loads (like Facebook's gray loading placeholders)

Implement at least one of these in your product and document it with a before/after comparison.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Speed Wins Battles',
    description: `The tribute who is faster in every situation — faster to assess, faster to move, faster to respond — holds an enormous advantage. Speed is not recklessness. It is optimization. This mission asks you to measure your product\'s speed, find where it is losing, and fix it.`,
    winCondition: `Submit: (1) your PageSpeed/performance measurement results (screenshots), (2) your identified bottleneck and the fix you implemented, and (3) before/after comparison showing the improvement. Reflection must explain why performance matters specifically for your product's user experience.`,
  },

  freeTools: [
    { name: 'PageSpeed Insights', url: 'https://pagespeed.web.dev', description: 'Google\'s free tool to measure web performance and get specific recommendations.' },
    { name: 'Squoosh', url: 'https://squoosh.app', description: 'Compress images in the browser for free. Reduces file size by 50-80%.' },
    { name: 'GTmetrix', url: 'https://gtmetrix.com', description: 'Detailed performance analysis with waterfall charts. Free account available.' },
  ],

  reflectionQuestion: `What is the single biggest thing slowing down your user's experience with your product? If you fixed it completely, how would it change how users feel about using your product? Is that worth prioritizing this week?`,
}

// ─────────────────────────────────────────────
// Module 19 — Security and Privacy
// ─────────────────────────────────────────────
const module19: ModuleContent = {
  concept: `Security and privacy are not technical concerns for engineers to handle later — they are fundamental to whether users trust your product. Trust is the most fragile asset a product can have. It takes months to build and seconds to destroy.

Security means protecting your product and its data from unauthorized access. For a student founder, this means using strong passwords and two-factor authentication, not storing sensitive data you don't need, and using established services (Supabase, Firebase, Auth0) for authentication instead of building your own.

Privacy means respecting your users' data — collecting only what you need, being transparent about how it's used, and giving users control over their information. You covered this in the ethics module. This module goes deeper into the technical and practical side.`,

  whyItMatters: `In 2013, Target was hacked through a third-party HVAC vendor's credentials. 40 million credit card numbers were stolen. The breach cost Target $292 million and permanently damaged their reputation with customers. All because of one insecure credential that was never properly protected.

As a student founder, you will not have Target's exposure. But the principle holds at every scale: one security mistake can destroy everything you have built. More practically — if users find out you were careless with their data, they will never trust you again.`,

  realWorldExample: `When Apple launched iOS 14 in 2020 with App Tracking Transparency — the requirement that apps ask users before tracking them across other apps and websites — it was a massive privacy statement. Mark Zuckerberg called it an "existential threat" to Facebook's business model. Apple's response was essentially: "Privacy is not a feature we added. It is a principle we built the company on."

Apple's privacy stance has become one of their most powerful competitive advantages. Users trust Apple with their data more than they trust most other companies. That trust is worth billions. Privacy is not the cost of doing business — it is the business.`,

  steps: [
    {
      title: 'Run a security audit of your product',
      duration: '15 min',
      content: `Check your product against this security checklist:

AUTHENTICATION:
✓ Are you using a proven auth service (Supabase, Firebase Auth, Clerk)?
✓ Do you use two-factor authentication on all admin accounts?
✓ Are passwords stored as hashes (never plain text)?

DATA:
✓ Do you only collect data you actually need?
✓ Is sensitive data (names, emails) stored in a secure database?
✓ Do you have a way to delete a user's data if they request it?

CONNECTIONS:
✓ Does your product use HTTPS? (Check for the padlock in browser)
✓ Are your API keys stored securely (not in public code)?
✓ Do you have any public-facing database endpoints that should be restricted?

Write down any items you checked "No" on.`,
    },
    {
      title: 'Fix your highest-severity security issue',
      duration: '20 min',
      content: `Address your most critical security gap from the audit. Common fixes:

API KEY EXPOSED: Move it to an environment variable (in Vercel, Netlify, or your platform's settings section)
NO HTTPS: Enable SSL through your hosting platform (Vercel, Netlify, and Carrd do this automatically)
NO AUTH: Add Supabase Auth or a simple password protection to any sensitive admin views
TOO MUCH DATA COLLECTED: Remove fields from your form/database that you don't actually use

Document what you fixed and how.`,
    },
    {
      title: 'Write or update your privacy policy',
      duration: '15 min',
      content: `Using your Module 13 data commitment as a starting point, write a full simple privacy policy. It should cover:

1. What data you collect (be specific)
2. Why you collect it (be honest)
3. Who can see it (just you? teachers? third-party services?)
4. How long you keep it
5. How to contact you with privacy requests
6. Whether you share it with anyone (and if so, who)

Use PrivacyPolicies.com or Termly.io to generate a base policy and customize it for your product. Add it to your website's footer.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Protect Your Territory',
    description: `The tribute who leaves their camp unguarded does not survive the night. Every vulnerability in your product is an unguarded perimeter. This mission asks you to find your vulnerabilities, close them, and protect the trust your users have placed in you.`,
    winCondition: `Submit: (1) your completed security audit checklist, (2) documentation of the security fix you implemented, and (3) a link to your live privacy policy page. Reflection must explain why you chose to fix the specific vulnerability you fixed and what the real-world risk was if you had left it unaddressed.`,
  },

  freeTools: [
    { name: 'SSL Labs', url: 'https://ssllabs.com/ssltest/', description: 'Check if your site has valid SSL/HTTPS. Free scan.' },
    { name: 'Termly', url: 'https://termly.io', description: 'Generate a free privacy policy and terms of service for your product.' },
    { name: 'Have I Been Pwned', url: 'https://haveibeenpwned.com', description: 'Check if any emails associated with your product appear in known data breaches.' },
  ],

  reflectionQuestion: `Think about the data your product collects from users. If that data were stolen and published publicly tomorrow, what would happen? What specifically would users lose? What would you lose? Does your answer change how you think about data collection and storage?`,
}

// ─────────────────────────────────────────────
// Module 20 — Documentation
// ─────────────────────────────────────────────
const module20: ModuleContent = {
  concept: `Documentation is how your product communicates without you. Great documentation means users never have to ask how something works, teachers never have to contact you to understand your project, and future versions of you can pick up exactly where you left off without confusion.

There are three types of documentation every founder needs: USER documentation (how users understand and use the product), TECHNICAL documentation (how the product is built and maintained), and FOUNDER documentation (your decisions, reasoning, and plans for your own reference).

Documentation is one of the most consistently undervalued skills in product development. The products that last — and the founders who scale — are the ones who document obsessively.`,

  whyItMatters: `Stripe is famous for having the best developer documentation in the world. Engineers say they can integrate Stripe's payment system faster than any other payment provider — not because Stripe's technology is simpler, but because the documentation is clearer. Stripe's co-founder Patrick Collison has said that documentation quality is one of their most important product principles.

Good documentation does not slow you down. It speeds you up — because you spend less time answering the same questions repeatedly, less time re-figuring-out things you already figured out, and less time onboarding new users or collaborators.`,

  realWorldExample: `Notion, the note-taking and productivity tool, grew almost entirely through word of mouth in its early years. A huge part of that growth was driven by YouTube creators and bloggers writing "how to use Notion" guides — user-generated documentation that Notion itself did not create.

This only happened because Notion was well-designed enough to document. Products that are confusing do not attract good documentation. Products that are clear and purposeful do. By the time Notion had their official documentation and templates, the community had already built an entire ecosystem of user guides. Documentation begets community begets growth.`,

  steps: [
    {
      title: 'Write a one-page user guide',
      duration: '20 min',
      content: `Write a clear, simple guide that a new user could follow to get value from your product in their first 10 minutes. Structure it as:

WHAT IS THIS: One sentence describing what the product does
WHO IT IS FOR: One sentence on your target user
HOW TO GET STARTED: 3-5 numbered steps to get to their first success
HOW TO USE THE MAIN FEATURES: 2-3 paragraphs or bullet points
FAQ: 3-5 questions your users might have

Write this as if you are writing it for someone who has never seen your product and will never meet you. No jargon. No assumed knowledge.`,
    },
    {
      title: 'Create a technical README',
      duration: '15 min',
      content: `Even if your product is no-code, write a technical README that documents:

PRODUCT OVERVIEW: What it does, who uses it
TECH STACK: What tools and platforms are you using (Glide, Zapier, Supabase, etc.)
SETUP INSTRUCTIONS: How would someone else set up this product from scratch?
DATA STRUCTURE: What data does your product collect and where is it stored?
INTEGRATIONS: List all connected tools and what they do
KNOWN ISSUES: What is broken or missing?
ROADMAP: What are you planning to build next?

This document will be invaluable when you are presenting your product or handing it off to someone else.`,
    },
    {
      title: 'Document 3 key decisions with reasoning',
      duration: '15 min',
      content: `Write a short "decision log" with 3 entries. For each key decision you made in building your product:

DECISION: What did you choose to do?
ALTERNATIVES: What else did you consider?
REASONING: Why did you choose this over the alternatives?
WHAT YOU'D CHANGE: Knowing what you know now, would you make the same choice?

Example: "DECISION: Used Glide instead of building a web app. ALTERNATIVES: Carrd (simpler), custom React app (more control). REASONING: Needed a mobile app experience quickly. WHAT I'D CHANGE: If I had more time, I'd build with React for more flexibility."`,
    },
  ],

  gameMission: {
    title: 'The Arena — Leave a Map',
    description: `Every great military leader leaves detailed maps, orders, and contingency plans. Not because they plan to fail — but because they know their success will require others to follow them. Your documentation is the map that lets your product outlive your presence in any single room.`,
    winCondition: `Submit: (1) your user guide (link or attachment), (2) your technical README, and (3) your decision log with 3 entries. Reflection must explain why you made the decision you are most uncertain about and what you would tell your future self about it.`,
  },

  freeTools: [
    { name: 'Notion', url: 'https://notion.so', description: 'Build beautiful, shareable documentation with nested pages, tables, and embeds.' },
    { name: 'GitBook', url: 'https://gitbook.com', description: 'Professional documentation platform. Free for public/open projects.' },
    { name: 'Google Docs', url: 'https://docs.google.com', description: 'Simple and shareable. Good for a first pass at documentation.' },
  ],

  reflectionQuestion: `Imagine handing your product to someone who has never met you, with only your documentation to guide them. What would break? What would confuse them? What does your answer tell you about what you still need to document?`,
}

// ─────────────────────────────────────────────
// Module 21 — Week 3 Reflection
// ─────────────────────────────────────────────
const module21: ModuleContent = {
  concept: `You have completed Arena 3 — the most technically demanding arena in the course. You have scaled your product, integrated external tools, automated critical workflows, optimized performance, hardened security, and documented everything. That is an enormous amount of work.

This reflection module has one goal: honest measurement. Not of your effort, but of your product. Does it actually work? Do real users find value in it? And are you ready to enter the final arena — the Victory Tour — where you will market, price, and launch your product publicly?

The Victory Tour (Arena 4) is about taking everything you have built and putting it in front of the world. To do that well, your product needs to be genuinely ready — not perfect, but functional, documented, and valuable.`,

  whyItMatters: `Founders who skip reflection and rush from building to launching often discover at launch that they have fundamental problems they could have caught earlier. The time to discover that your product does not solve the problem is in week 10, not at launch.

Conversely, founders who use this checkpoint honestly — identifying what works, what is broken, and what is simply not needed — launch cleaner, get better feedback, and grow faster.`,

  realWorldExample: `Before Notion's public launch in 2018, co-founder Ivan Zhao spent years in private beta with a small group of users. He was obsessive about making sure the product was genuinely useful to those users before opening it to the world. When they did launch, it spread fast because every early user was a convert — not a polite beta tester.

The patience to do thorough pre-launch reflection was a core part of Notion's go-to-market success. They did not launch until they were confident the product was ready. This module is your moment to make that judgment call.`,

  steps: [
    {
      title: 'Evaluate your product on 5 dimensions',
      duration: '15 min',
      content: `Rate your product 1-5 on each dimension and write 2-3 sentences explaining each score:

FUNCTIONALITY: Does it work reliably? Can a new user use it without help? (1-5)
VALUE: Does it meaningfully solve the problem you set out to solve? (1-5)
PERFORMANCE: Is it fast enough that users do not get frustrated waiting? (1-5)
SECURITY: Is user data protected? Are there obvious vulnerabilities? (1-5)
DOCUMENTATION: Could someone understand and use it from your docs alone? (1-5)

Total score out of 25. Anything below 15 needs additional work before launch.`,
    },
    {
      title: 'Identify your 3 most critical pre-launch fixes',
      duration: '10 min',
      content: `Based on your evaluation, list the 3 most important things your product needs before you launch publicly. Rank them by:

RISK: If I don't fix this, could it cause users to abandon the product or harm them?
IMPACT: If I fix this, how much better does the product become?
EFFORT: How long will this take to fix?

Focus on the high-risk, high-impact, low-effort items first.`,
    },
    {
      title: 'Set your Victory Tour launch goal',
      duration: '10 min',
      content: `Define exactly what you are aiming for at the end of Arena 4:

• How many real users will you have?
• What will they be doing with your product?
• What will you charge (if anything)?
• What will you measure as your primary success metric?
• What is the minimum outcome that would make you proud of what you built?

Write this down. Share it with your teacher. This is your public commitment going into the final arena.`,
    },
  ],

  gameMission: {
    title: 'The Arena — Prepare for Victory',
    description: `The tribute who survives all three early arenas is the one who is prepared to stand in the final arena and compete. This is that moment. Assess your readiness honestly, fix what needs fixing, and declare your victory conditions. The final arena is waiting.`,
    winCondition: `Submit: (1) your 5-dimension product evaluation with scores and explanations, (2) your 3 critical pre-launch fixes with priority ranking, and (3) your Victory Tour launch goal with all fields filled in. Reflection must be honest — what is the thing you are most uncertain about going into your public launch?`,
  },

  freeTools: [
    { name: 'Notion', url: 'https://notion.so', description: 'Build a pre-launch checklist you can track and share.' },
    { name: 'Claude', url: 'https://claude.ai', description: 'Ask AI to challenge your readiness assessment and find gaps you may have missed.' },
    { name: 'Loom', url: 'https://loom.com', description: 'Record a 2-minute product demo to test if your product is explainable in 2 minutes.' },
  ],

  reflectionQuestion: `Imagine it is launch day and 50 real users are trying your product for the first time. What is the thing most likely to go wrong? What are you doing right now to prevent it?`,
}

// ─────────────────────────────────────────────
// Module 22 — Marketing Your AI
// ─────────────────────────────────────────────
const module22: ModuleContent = {
  concept: `Marketing is the process of helping the right people discover that your product exists, understand what it does, and decide to try it. It is not advertising. It is not spinning. It is communicating clearly to the specific people who have the problem you solve — so they can make an informed decision about whether your product is for them.

For an AI product, marketing has an additional challenge: most people do not understand what AI can do, are skeptical of what it claims to do, and have been burned by products that overpromised. Your marketing needs to be concrete, specific, and honest. Show, do not tell. "Our AI helps you study for AP exams in half the time" is better than "AI-powered revolutionary study platform."

The most effective marketing for student-built products at this stage is content and community. Create something useful for your target audience — a guide, a tool, a resource — and let it bring them to you.`,

  whyItMatters: `Dollar Shave Club launched in 2012 with a $4,500 YouTube video. Their founder, Michael Dubin, wrote it, starred in it, and filmed it in a warehouse. It was irreverent, specific, and honest — "Our blades are f***ing great." It went viral immediately. Within 48 hours, the company had 12,000 subscribers. Unilever acquired it for $1 billion in 2016.

The video worked not because it had a big budget but because it communicated with radical clarity to a specific audience (men who were bored of overpriced drugstore razors) about a specific benefit (cheap, simple, good blades). Clarity beats creativity. Specificity beats scale.`,

  realWorldExample: `Canva grew to 100 million users largely through a referral-and-content strategy. They created thousands of free templates. They ranked for every design-related search term on Google. They built a referral program where sharing a design shared Canva.

At no point in their early growth did Canva run paid advertising. Their marketing was entirely content-based. Every free template was a form of marketing. Every shared design was a form of marketing. Every tutorial was a form of marketing. They built a product that marketed itself by delivering value before asking for anything in return.`,

  steps: [
    {
      title: 'Define your marketing message in one sentence',
      duration: '10 min',
      content: `Using this formula, write your core marketing message:

"[PRODUCT NAME] helps [SPECIFIC PERSON] [DO SPECIFIC THING] without [SPECIFIC PAIN]."

Examples:
• "StudyBot helps high school juniors review AP Biology flashcards in 10 minutes a night without making their own."
• "BudgetBot helps first-generation college students track spending without spreadsheets."

Test your sentence: If you said it to a stranger who matches your persona, would they immediately understand what your product does? If not, make it more specific.`,
    },
    {
      title: 'Choose 2 marketing channels and create your first piece',
      duration: '30 min',
      content: `Choose 2 channels where your target user spends time:

• SOCIAL MEDIA: TikTok, Instagram Reels, YouTube Shorts — short videos showing your product solving the problem
• REDDIT: Post a genuinely helpful response in a relevant subreddit, mention your product if appropriate
• EMAIL: Build a list by offering something free (template, guide, resource) in exchange for email
• DISCORD/SLACK: Join communities where your persona hangs out and contribute value before mentioning your product
• SCHOOL: Posters, class presentations, word of mouth — your most direct channel

Create one piece of content for each channel. It does not need to be perfect. It needs to be specific and honest.`,
    },
    {
      title: 'Set up a simple referral mechanism',
      duration: '15 min',
      content: `The cheapest marketing is word of mouth. Make it easy for users who love your product to tell their friends. Options:

• ADD A "SHARE" BUTTON: One click to share the product link with a pre-written message
• CREATE A REFERRAL INCENTIVE: "Share with a friend and you both get X"
• ASK FOR REVIEWS: "If you found this helpful, share it with one friend who needs it"
• CREATE A SHAREABLE OUTPUT: Something your product creates that naturally has your brand on it

Implement one of these and document it.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — Tell Your Story',
    description: `Every victor in The Hunger Games goes on a Victory Tour — they travel to each district and present themselves to the public. This is your version. You have built something real. Now it is time to tell people it exists. This mission is about getting your message out, not about perfecting your product further.`,
    winCondition: `Submit: (1) your core marketing message, (2) your two pieces of content (links, screenshots, or copies), and (3) your referral mechanism implementation. Reflection must include the results of sharing your content — even if the result was "nobody engaged." Data is data.`,
  },

  freeTools: [
    { name: 'Buffer', url: 'https://buffer.com', description: 'Schedule and publish social media posts across platforms. Free tier available.' },
    { name: 'Canva', url: 'https://canva.com', description: 'Design social media graphics, presentation slides, and marketing materials for free.' },
    { name: 'Mailchimp', url: 'https://mailchimp.com', description: 'Build an email list and send newsletters. Free for up to 500 contacts.' },
  ],

  reflectionQuestion: `Look at the marketing content you created. If you showed it to your target persona, would their first reaction be "this was made for me" or "this is generic"? What is one specific change that would make it feel more personal and targeted?`,
}

// ─────────────────────────────────────────────
// Module 23 — Pricing Strategies
// ─────────────────────────────────────────────
const module23: ModuleContent = {
  concept: `Pricing is not just a number — it is a signal. The price you charge communicates something about the value of your product, the type of customer you want, and the kind of company you are building. Price too low and people assume low quality. Price too high and the wrong customers get frustrated. Get it right and pricing becomes one of your most powerful growth tools.

For a student-built product, the most important pricing decisions are: free vs paid, and if paid, what model. The three main models are FREEMIUM (free with paid upgrades), SUBSCRIPTION (monthly/annual fee), and ONE-TIME (pay once, use forever). Each has different implications for revenue, retention, and user behavior.

At your stage, the most common mistake is charging nothing because you're scared of rejection. Free is not a strategy — it is a postponed decision. Even if your product is free now, you need to understand what it could eventually charge for.`,

  whyItMatters: `Spotify launched in 2008 with a freemium model that many people thought was suicide — why would anyone pay for music if they can get it free? Within a decade, Spotify had 100 million paying subscribers. The freemium model worked not despite the free tier but because of it — free users experienced the product's value and converted to paid.

Pricing decisions made early determine the entire economics of your product. A product that is always free trains users to expect free forever. A product that starts paid trains users to expect to pay. Starting free and moving to paid is one of the hardest transitions in product development. Think about pricing now, even if you are not charging yet.`,

  realWorldExample: `Notion launched as free in 2018 — a controversial decision among the founding team. Their reasoning was that at their stage, user growth mattered more than revenue. They needed to prove value at scale before asking for money.

By 2019, they had hundreds of thousands of users, strong word of mouth, and a clear picture of what power users were willing to pay for. They introduced paid plans targeted at teams and power users. The free tier continued to generate growth; the paid tiers generated revenue. The sequencing — free first, paid second, conversion third — was deliberate and it worked. Notion is now valued at $10 billion.`,

  steps: [
    {
      title: 'Research 3 competitor pricing models',
      duration: '15 min',
      content: `Find 3 products in your space (or adjacent spaces) and document their pricing:

• What tiers do they offer?
• What does the free tier include?
• What does the paid tier add?
• What is the price point for paid?
• How do they explain the value of upgrading?

Note anything surprising — prices higher or lower than you expected, features behind a paywall that surprised you, or free features that surprised you.

This research tells you what your target users are already trained to expect.`,
    },
    {
      title: 'Design your pricing model',
      duration: '15 min',
      content: `Choose a model for your product and define the tiers:

FREEMIUM MODEL:
FREE: [Core features — what gets users in the door]
PAID ($X/month): [Premium features — what makes it worth paying for]

SUBSCRIPTION MODEL:
MONTHLY: $X (what's included)
ANNUAL: $Y (what discount/bonus)

ONE-TIME PURCHASE: $Z (what's included forever)

Even if you are not charging today, write out what your pricing would be. This forces you to think about what your product is actually worth and to whom.`,
    },
    {
      title: 'Set up a payment method (even if free for now)',
      duration: '15 min',
      content: `Set up the infrastructure for eventual payment. This does not mean charging anyone today.

Options:
• Gumroad (gumroad.com): Sell digital products. Set price to $0 for free, flip to paid later.
• Stripe (stripe.com): Professional payment processing. Free to set up, charges per transaction.
• Buy Me a Coffee (buymeacoffee.com): Accept optional support/tips. Great for student projects.

Create an account, connect it to your product (even if just a link), and document how you would convert a free user to a paid user.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — Name Your Price',
    description: `The tribute who understands the value of what they have created — and can communicate it clearly to others — controls the terms of their victory. Pricing is that understanding made concrete. This mission asks you to put a number on what you have built, and explain why.`,
    winCondition: `Submit: (1) your competitor pricing research, (2) your designed pricing model with tiers, and (3) your payment infrastructure setup (screenshot). Reflection must explain your pricing logic — why did you choose these specific price points and tier structures?`,
  },

  freeTools: [
    { name: 'Gumroad', url: 'https://gumroad.com', description: 'Sell digital products with zero upfront cost. Free to create; 10% fee on sales.' },
    { name: 'Stripe', url: 'https://stripe.com', description: 'Professional payment processing. No monthly fee; 2.9% + $0.30 per transaction.' },
    { name: 'Buy Me a Coffee', url: 'https://buymeacoffee.com', description: 'Accept tips and one-time support. Simple to set up. 5% platform fee.' },
  ],

  reflectionQuestion: `If 100 people used your product every week, what would you charge each of them — and why? Now: if you could only charge one of those 100 people (the one who benefits most), what would you charge that person? What does the difference between those two numbers tell you about your product's value distribution?`,
}

// ─────────────────────────────────────────────
// Module 24 — Launch Preparation
// ─────────────────────────────────────────────
const module24: ModuleContent = {
  concept: `A launch is not a single moment — it is a coordinated sequence of actions designed to create maximum awareness and adoption in a short window of time. Good launches look spontaneous. They are not. Every post, every email, every outreach message is planned, timed, and coordinated before the day arrives.

Launch preparation means three things: making sure your product is ready (functional, fast, secure, documented), making sure your audience is ready (you have people to tell), and making sure you are ready (you know exactly what you are doing and when on launch day).

The biggest mistake founders make on launch day is under-preparing. They launch to silence because they did not build an audience first, did not post at the right time, and did not have a clear call to action. Preparation eliminates silence.`,

  whyItMatters: `When Superhuman was ready to launch publicly in 2019, CEO Rahul Vohra had been personally onboarding every user for two years. By launch day, he had built relationships with hundreds of influential email power users — journalists, investors, founders — who were excited to tell their audiences about the product.

The public launch felt like a viral moment. It was actually years of preparation compressed into a single day. Your launch will not require two years of preparation, but the principle holds: the size of your launch is determined by the size of your audience before your launch.`,

  realWorldExample: `When Product Hunt launched in 2013 as a mailing list before it was even a website, founder Ryan Hoover had been deliberately building relationships with early-stage founders for years on Twitter, at meetups, and through writing. When he needed a critical mass of people to share and upvote products, he had them — because he had been genuinely useful to them before he needed anything.

His product grew to 2 million users in its first year, primarily through the network he had built before the product existed. Launch preparation started long before launch day.`,

  steps: [
    {
      title: 'Build your launch checklist',
      duration: '15 min',
      content: `Write a complete launch checklist — everything that needs to be true before you go live:

PRODUCT:
✓ Core feature works reliably
✓ Onboarding flow is tested
✓ Mobile experience is acceptable
✓ Privacy policy is live

AUDIENCE:
✓ At least 10 people have agreed to try it on launch day
✓ You have at least one shareable piece of content ready
✓ Your Product Hunt / BetaList listing is drafted

TRACKING:
✓ Analytics are installed and working
✓ You know what metrics you will track on day 1
✓ You have a way to capture user email on first visit

Go through each item honestly. Check or note what still needs work.`,
    },
    {
      title: 'Set your launch date and time',
      duration: '10 min',
      content: `Choose a specific launch date (within the next 2 weeks) and a specific time.

Launch day best practices:
• PRODUCT HUNT: Launch between 12:01 AM and 8 AM PST for maximum upvote time
• SOCIAL MEDIA: Launch Tuesday-Thursday between 9 AM and 12 PM (highest engagement)
• EMAIL: Send at 9 AM on Tuesday or Thursday
• AVOID: Monday (people are overwhelmed), Friday (people are disengaged)

Write your launch date, time, and primary channel in your doc. Share it with your teacher.`,
    },
    {
      title: 'Draft all launch-day content in advance',
      duration: '20 min',
      content: `Write every piece of content you will post on launch day — before launch day. Do not improvise.

SOCIAL POST (for each platform you're using):
• Headline (attention-grabbing, specific)
• Description (what it does, who it's for)
• Call to action (link + "try it free" or "sign up")
• Visual (screenshot, demo gif, or designed graphic)

EMAIL TO YOUR LIST (if you have one):
• Subject line (test 2 options)
• Body (3 short paragraphs: problem → product → CTA)

PERSONAL OUTREACH (to your 10 launch-day users):
• Individual DM or text, personalized to each person

Save all of this in one Google Doc titled "LAUNCH DAY PLAYBOOK."`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — Before the Curtain Rises',
    description: `Every great performance begins with exhaustive preparation. The lights go up on a show that has rehearsed a thousand times. Your launch is that show. This mission is the final rehearsal — make sure every element is ready before the curtain rises.`,
    winCondition: `Submit: (1) your completed launch checklist with all items addressed, (2) your confirmed launch date and time, and (3) your complete Launch Day Playbook with all content drafted. Reflection must explain what you are most nervous about for launch day and what you have done to prepare for it.`,
  },

  freeTools: [
    { name: 'Product Hunt', url: 'https://producthunt.com', description: 'Launch your product to thousands of early adopters. Free to submit.' },
    { name: 'BetaList', url: 'https://betalist.com', description: 'List your startup before launch to collect beta signups. Free submission.' },
    { name: 'Indie Hackers', url: 'https://indiehackers.com', description: 'Community of founders building products. Great place to share your launch story.' },
  ],

  reflectionQuestion: `Read back your launch day playbook. If you executed it exactly as written, what is the most likely outcome? What is the best realistic outcome? What would you need to do differently to turn the most likely outcome into the best realistic outcome?`,
}

// ─────────────────────────────────────────────
// Module 25 — Soft Launch
// ─────────────────────────────────────────────
const module25: ModuleContent = {
  concept: `A soft launch is a limited, controlled release of your product to a small group of real users before your public launch. It is your final test of product-market fit, your last chance to catch critical bugs, and your first real data on how users behave when they are not being observed.

The purpose of a soft launch is not to get press or go viral. It is to learn. You are releasing to 10-20 people — your most trusted potential users — and watching closely what they do. Their behavior in the first 48 hours will tell you more about your product than months of internal testing.

A soft launch also creates momentum. The people who use your product before it launches publicly are your best advocates. Treat them like VIPs, because they are.`,

  whyItMatters: `Gmail launched in 2004 by invitation only. For two years, you could only get a Gmail account if someone with an account invited you. This was partly infrastructure (they needed to manage load) and partly brilliant marketing (scarcity created demand). By the time Gmail opened to everyone in 2007, hundreds of millions of people wanted an account.

The invite-only soft launch was not just about managing scale. It created a community of highly engaged early users who were invested in the product's success because they felt like they had exclusive access. That psychological effect is available to any founder at any scale.`,

  realWorldExample: `When Robinhood — the commission-free stock trading app — was ready to launch in 2013, they built a waitlist. Not just any waitlist. They designed it so that each person who signed up got a unique link. Sharing that link moved you up in line, and you could see exactly what position you were at. The number was visible, real, and social.

Within days, the waitlist had over 1 million people. They had not launched. They had not spent a dollar on advertising. They had just made waiting feel like an achievement and sharing feel like a reward. When they launched, they had a built-in audience hungry to use the product.`,

  steps: [
    {
      title: 'Identify and invite your 10 soft launch users',
      duration: '10 min',
      content: `Choose 10 people for your soft launch. Ideal soft launch users are:
• People who match your persona description
• People who have already expressed interest (responded to your survey, tried your MVP)
• People who will give you honest feedback, not just encouragement
• A mix of people — different ages, backgrounds, use cases

Write a personalized message to each one:
"Hey [name], I've been building [product] to help [problem]. You mentioned you deal with this too. I'm doing a small beta test before the official launch — would you be willing to try it and give me 5 minutes of feedback? Here's the link: [URL]"

Send the messages. Track who said yes.`,
    },
    {
      title: 'Monitor the soft launch for 48 hours',
      duration: '20 min over 2 days',
      content: `During your 48-hour soft launch window, actively monitor:

USAGE DATA (if you have analytics):
• How many of your 10 users actually signed up?
• How many completed the core action?
• How many came back more than once?

DIRECT FEEDBACK:
• Reach out individually to anyone who signed up but did not complete the core action
• Ask: "What happened? What stopped you?"

BUGS:
• Anything that broke? Fix it immediately and notify affected users.

Keep a running log of everything that happens during the soft launch.`,
    },
    {
      title: 'Write your soft launch report',
      duration: '15 min',
      content: `Summarize your soft launch with:

NUMBERS:
• Invited: 10
• Signed up: X
• Completed core action: X
• Came back: X
• Would recommend (asked directly): X

QUALITATIVE:
• Most common positive feedback
• Most common criticism or confusion
• Most surprising user behavior

DECISIONS:
• What are you fixing before public launch?
• What are you keeping exactly as-is?
• Are you ready for public launch? Yes/Not quite/No`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — Test the Waters',
    description: `Before the full Victory Tour, every returning tribute tests their reception in one district before the full circuit. This is your one-district test. Put your product in front of real people in a controlled setting and learn what happens before you face the full arena.`,
    winCondition: `Submit: (1) your list of 10 soft launch invitations with personalized messages (paraphrased), (2) your 48-hour monitoring log, and (3) your soft launch report with all numbers and decisions. Reflection must include your honest assessment: is your product ready for public launch?`,
  },

  freeTools: [
    { name: 'Typeform', url: 'https://typeform.com', description: 'Collect structured feedback from your soft launch users with a polished survey.' },
    { name: 'Loom', url: 'https://loom.com', description: 'Record a 2-minute personal video to send to soft launch users. Makes outreach feel human.' },
    { name: 'Google Analytics', url: 'https://analytics.google.com', description: 'Track page visits, user behavior, and core action completion in real time.' },
  ],

  reflectionQuestion: `Of your 10 soft launch users, how many completed the core action your product was built for? If the answer is less than 7, something is wrong. What is it — and what are you doing about it before public launch?`,
}

// ─────────────────────────────────────────────
// Module 26 — Gather Launch Feedback
// ─────────────────────────────────────────────
const module26: ModuleContent = {
  concept: `Post-launch feedback is different from pre-launch research. Pre-launch, you are testing hypotheses. Post-launch, you are measuring reality. Users who sign up after your soft launch have made a real choice — they found your product, decided it was worth trying, and engaged with it. Their feedback is the most valuable data you will collect in this course.

The most important post-launch metric is retention: do people come back? A product that gets 100 sign-ups and 2 return users has a retention problem, regardless of how impressive the sign-up number sounds. Retention is the signal that your product is delivering real, recurring value.

The second most important signal is the Net Promoter Score (NPS) question: "How likely are you to recommend this to a friend, on a scale of 0-10?" Users who answer 9 or 10 are your promoters — the people who will grow your product through word of mouth. Users who answer 6 or below are detractors — they are actively damaging your reputation. Understanding which bucket your users fall into is critical.`,

  whyItMatters: `Rahul Vohra, founder of Superhuman, used a specific survey question to determine whether his product was ready to grow: "How would you feel if you could no longer use Superhuman?" He refused to run paid acquisition until 40% of users answered "Very disappointed."

When he first surveyed users, only 22% gave that answer. So instead of growing, he focused exclusively on improving retention for the users who already loved the product — and converting the ones who were lukewarm into true believers. Two years later, the number was 58%. He had built a product that people were genuinely upset about losing. That is the bar worth aiming for.`,

  realWorldExample: `When Figma launched in 2012, Dylan Field (co-founder) spent the first six months personally emailing every designer who signed up, asking for feedback. He had 12,000 users. He emailed them individually. The insights from those conversations shaped Figma's product roadmap for years and built an intensely loyal early community that spread the product through design circles.

Individual follow-up at a small scale is how you build the kind of loyalty that later looks like viral growth. You cannot fake it. You have to do it.`,

  steps: [
    {
      title: 'Send a post-launch NPS survey to all users',
      duration: '15 min',
      content: `Create a 3-question survey and send it to every user who has tried your product:

Q1: "How likely are you to recommend [product] to a friend who has the same problem? (0-10)"
Q2: "What is the main reason for your score?"
Q3: "What is the one thing that would make this product significantly better for you?"

Send via:
• Email (if you have their email)
• In-app notification (if your platform supports it)
• Personal text/DM (for your original beta users)

Give users 5 days to respond. Follow up once.`,
    },
    {
      title: 'Calculate your NPS and analyze the reasons',
      duration: '15 min',
      content: `Calculate your NPS:
• PROMOTERS: Users who answered 9 or 10
• PASSIVES: Users who answered 7 or 8
• DETRACTORS: Users who answered 0 to 6

NPS = % Promoters − % Detractors

A score above 0 is acceptable. Above 30 is good. Above 50 is excellent. Above 70 is world-class (Apple, Netflix).

Now read every open-text response. Find patterns:
• What do promoters love? (Do more of this)
• What do detractors dislike? (Address this or accept that they are not your customer)
• What feature is mentioned most in Q3? (This is your roadmap)`,
    },
    {
      title: 'Have 3 in-depth conversations with your best users',
      duration: '30 min',
      content: `Find your 3 users with the highest NPS scores (9s and 10s) and ask for a 15-minute video call or text conversation.

Ask:
1. "Walk me through exactly how you use this product. When? Where? Why?"
2. "What would you be doing if this product didn't exist?"
3. "Who else should be using this? Is there a friend or colleague you would send this to right now?"

These conversations reveal your product's real value — often framed in words you have never used yourself. Use those words in your marketing.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — Hear the Crowd',
    description: `The Victory Tour is designed for the crowd to react to you. But the tribute who truly wins listens to what the crowd says — not just hears the applause. This mission requires you to collect structured feedback from your users and understand it deeply enough to act on it.`,
    winCondition: `Submit: (1) your NPS survey (link or screenshot), (2) your NPS score and analysis with patterns from open-text responses, and (3) notes from your 3 in-depth user conversations. Reflection must include the one piece of feedback that most changed how you think about your product.`,
  },

  freeTools: [
    { name: 'Typeform', url: 'https://typeform.com', description: 'Beautiful NPS surveys with automatic score calculation. Free tier available.' },
    { name: 'Hotjar', url: 'https://hotjar.com', description: 'Collect in-app feedback with polls and surveys. Free for small sites.' },
    { name: 'Delighted', url: 'https://delighted.com', description: 'Purpose-built NPS survey tool. Free for 25 responses/month.' },
  ],

  reflectionQuestion: `Look at your NPS detractors — the users who gave you a 6 or lower. What specifically do they not like? Are these people who were never really your target customer, or are they people who are your target but you failed to serve? The answer to that question determines whether you should change your product or change your target customer.`,
}

// ─────────────────────────────────────────────
// Module 27 — Final Refinements
// ─────────────────────────────────────────────
const module27: ModuleContent = {
  concept: `You are close to the finish line. This module is about the difference between a product that works and a product that impresses — the fine-tuning that transforms "functional" into "excellent." Final refinements are the 20% of effort that produces 80% of the impression.

Final refinements are not new features. They are polish: fixing the awkward wording in your onboarding flow, removing the three steps nobody uses, smoothing the one transition that feels janky, and making sure the most important moment in your product — the moment a user first experiences its value — is as clean and clear as possible.

The best products are not the ones with the most features. They are the ones where every feature present is necessary and every unnecessary feature has been removed. Subtraction is a design skill.`,

  whyItMatters: `When Steve Jobs was designing the original iPhone, he famously removed features. He removed the physical keyboard. He removed the stylus. He removed all buttons except one. Every member of his team could give him a good reason why each removed feature should have stayed. He removed them anyway.

The result was a product that felt instantly intuitive to people who had never used a touchscreen smartphone. The absence of complexity was the feature. Every time you remove something from your product that does not need to be there, you make everything else easier to understand.`,

  realWorldExample: `When the team at Basecamp (then called 37signals) was building their project management product, they shipped version 1 with deliberately fewer features than competitors like Microsoft Project. They called this "less software" — the belief that software should have fewer features, not more.

Their users were not frustrated by the missing features. They were relieved by the clarity. Basecamp grew to be one of the most successful bootstrapped software companies in history — not by adding more, but by having the discipline to keep it simple.`,

  steps: [
    {
      title: 'Do a full end-to-end walkthrough as a new user',
      duration: '20 min',
      content: `Use your product from scratch — as if you have never seen it before. Go through every step. Take notes on:

• CONFUSION: Where did you hesitate or feel unclear?
• FRICTION: Where did a step feel unnecessarily complicated?
• DELIGHT: Where did something feel particularly good?
• EMPTINESS: Where was there nothing to see or do when there should be?

Create a list sorted into: FIX NOW (high friction), IMPROVE IF TIME (moderate friction), LEAVE ALONE (working well).`,
    },
    {
      title: 'Make your top 5 polish improvements',
      duration: '30 min',
      content: `From your walkthrough list, choose the 5 most impactful improvements and make them. These should be small, specific fixes:

• REWRITE a confusing button label or heading
• REMOVE a step that users consistently skip
• ADD a short explainer to a confusing screen
• FIX the mobile experience on your most important screen
• IMPROVE the empty state (what users see when there is no content yet)

Document each change with before/after screenshots or descriptions.`,
    },
    {
      title: 'Write your final product description',
      duration: '15 min',
      content: `Write the definitive description of your product as it exists today. This is not marketing copy — it is a clear, honest description for your portfolio, your presentation, and your submission:

PRODUCT NAME:
WHAT IT DOES: (One sentence, no jargon)
WHO IT IS FOR: (Specific persona)
THE PROBLEM IT SOLVES: (Specific problem)
HOW IT WORKS: (3-step user flow)
WHAT MAKES IT DIFFERENT: (Your unique insight or approach)
CURRENT STATUS: (How many users, what metrics, what stage)

This description will be the foundation of everything you produce in Module 28 and 29.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — The Final Polish',
    description: `Every victor prepares carefully for the final appearance of the Victory Tour. The tribute who shows up polished, prepared, and confident earns the respect of every district. This mission is that preparation. Make your product worthy of the stage.`,
    winCondition: `Submit: (1) your end-to-end walkthrough notes, (2) before/after documentation of your 5 improvements, and (3) your final product description. Reflection must explain the single most important change you made in this module and why it matters.`,
  },

  freeTools: [
    { name: 'Loom', url: 'https://loom.com', description: 'Record yourself doing the end-to-end walkthrough. Watching the recording reveals issues you miss in the moment.' },
    { name: 'Notion', url: 'https://notion.so', description: 'Write and maintain your final product description in a shareable page.' },
    { name: 'Whimsical', url: 'https://whimsical.com', description: 'Quickly update your product flow diagrams to match the refined version.' },
  ],

  reflectionQuestion: `What did you almost cut from your product in this module but decided to keep? What almost didn't make it in that you added? What does your decision-making process in the final stretch reveal about what you actually believe your product's core value is?`,
}

// ─────────────────────────────────────────────
// Module 28 — Full Launch Day
// ─────────────────────────────────────────────
const module28: ModuleContent = {
  concept: `This is it. Everything you have built across 27 modules leads to this moment. Launch day is not the end of your product — it is the beginning of its public life. But it is a milestone worth treating with intention and preparation.

A successful launch day has three phases: BEFORE (preparation and scheduling), DURING (execution and real-time response), and AFTER (first-day analysis and follow-up). Most founders focus only on the "during" — the posting, the sharing, the announcement. The before and after are where launches succeed or fail.

Your goal for launch day is not to go viral. Your goal is to get your product in front of 50-100 real users who match your persona and give you honest signal about whether it works at a slightly larger scale.`,

  whyItMatters: `Notion's Product Hunt launch in April 2018 was one of the most successful launches in the platform's history. They reached #1 Product of the Day with over 1,700 upvotes. But the launch worked not because of the day itself — it worked because the Notion team had spent months personally building relationships with productive people who were active on Product Hunt.

On launch day, their supporters showed up immediately, created social proof, and the positive momentum fed on itself. The day was a compressed expression of years of community building. Your launch day will be a compressed expression of everything you have done over the past semester.`,

  realWorldExample: `When Ryan Hoover launched Product Hunt in November 2013, he did it with a single email to 170 people he knew personally. No press release. No paid promotion. No launch event. Just a personal email saying "I built this thing. I think you'll like it. Try it."

Within 24 hours, those 170 people had invited others. The community grew to 2,000 members in the first week. Hoover's insight was that a personal invitation from someone you trust is 100x more powerful than an anonymous announcement. For your launch day, prioritize direct, personal outreach over mass broadcasting.`,

  steps: [
    {
      title: 'Execute your pre-launch checklist (final check)',
      duration: '15 min',
      content: `Run through your Module 24 launch checklist one final time:
✓ Product is live and working
✓ Onboarding flow tested with 3 people today
✓ Analytics installed and tracking
✓ All launch day content is ready to post
✓ Your 10 personal outreach messages are drafted
✓ Product Hunt / BetaList listing is ready (if using)
✓ You know what you are measuring today

Fix any final items. Do not launch until everything is checked.`,
    },
    {
      title: 'Launch: execute your playbook',
      duration: '1 hour',
      content: `At your scheduled time, execute your Launch Day Playbook from Module 24:

MINUTE 1-10: Post on your primary channel (social, Product Hunt, or email list)
MINUTE 10-30: Send your 10 personal outreach messages — each one individually, personalized
MINUTE 30-60: Respond to every comment, question, and message in real time. Do not automate this. Be present.

Track in real time:
• How many people visited your product page?
• How many signed up?
• What are people saying?

Keep a running log — you will use it for your post-launch analysis.`,
    },
    {
      title: 'Close out launch day',
      duration: '20 min',
      content: `At the end of your launch day, compile your results:

REACH: How many people did your announcement reach?
SIGNUPS: How many new users signed up today?
ACTIVITY: How many of those users completed the core action?
COMMENTS/FEEDBACK: What did people say publicly?
DIRECT MESSAGES: What did people say privately?

Write a one-paragraph narrative of your launch day. What worked? What didn't? What surprised you? What did you learn?

Send a thank-you message to everyone who tried the product today.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — The Final Parade',
    description: `Every game culminates in one public moment of victory. This is yours. After 27 modules of building, testing, iterating, and preparing — today you go public. Execute with everything you have.`,
    winCondition: `Submit: (1) your final pre-launch checklist (all items checked), (2) your launch day log with real-time notes, and (3) your end-of-day summary (numbers + narrative). Reflection must describe the single most meaningful moment of launch day — something that happened that you will remember.`,
  },

  freeTools: [
    { name: 'Product Hunt', url: 'https://producthunt.com', description: 'Submit your product for launch day visibility. Free to submit.' },
    { name: 'Buffer', url: 'https://buffer.com', description: 'Schedule launch day social posts in advance so you can focus on engagement.' },
    { name: 'Google Analytics', url: 'https://analytics.google.com', description: 'Watch your real-time analytics dashboard during launch. Free.' },
  ],

  reflectionQuestion: `On a scale of 1-10, how did launch day go compared to your expectations? What would you do differently if you were launching again tomorrow with everything you know right now? And more importantly — what are you going to do tomorrow to keep the momentum going?`,
}

// ─────────────────────────────────────────────
// Module 29 — Post-Launch Analysis
// ─────────────────────────────────────────────
const module29: ModuleContent = {
  concept: `The work is not over when the launch is over. In many ways, the most important work starts now. Post-launch analysis is the process of systematically reviewing what happened, understanding why it happened, and deciding what to do next. It is the difference between a one-time event and a growing product.

Good post-launch analysis answers four questions: What happened (the data)? Why did it happen (the interpretation)? What does it mean (the insight)? What should we do differently (the action)? Most founders answer only the first question — they look at the numbers and feel proud or disappointed. The next three questions are where growth lives.

This module also asks you to write your founder legacy statement — a paragraph about what you built this semester, what you learned, and what you would tell your future self. This is not a formality. It is the most important document you will write in this course.`,

  whyItMatters: `Jeff Bezos wrote an annual letter to Amazon shareholders every year from 1997 to 2021. Each letter began with a reprint of his original 1997 letter — a reminder of the principles the company was built on and a tool for measuring whether they were still living up to them.

The letters were post-launch analyses at the company level: here is what we built, here is what we learned, here is where we fell short, here is what we are doing about it. Bezos said the discipline of writing these letters forced a clarity of thinking that no internal meeting could replicate. Writing forces you to know what you actually think.`,

  realWorldExample: `Stripe co-founders Patrick and John Collison spent years doing "sales safaris" after launching — sitting with potential customers and watching them try to integrate payment processing into their products. Every time they saw confusion, friction, or a workaround, they treated it as a data point.

Their post-launch analysis was continuous and obsessive. The result was that Stripe went from "a payments API for developers" to the infrastructure for 3.1 million businesses processing hundreds of billions of dollars annually. The post-launch work turned a good launch into a generational company.`,

  steps: [
    {
      title: 'Pull and analyze your full metrics',
      duration: '20 min',
      content: `Gather all quantitative data from your product since launch:

USER METRICS:
• Total signups
• Returning users (anyone who came back more than once)
• Completion rate (% who completed core action)
• Retention rate (% who came back within 7 days)

ENGAGEMENT METRICS:
• Average session length (if trackable)
• Most-visited features or pages
• Biggest drop-off points

GROWTH METRICS:
• How did users find you? (Source breakdown if available)
• How many came from personal outreach vs organic discovery?

Write a brief interpretation of each metric: is this good, bad, or surprising?`,
    },
    {
      title: 'Write your post-launch analysis document',
      duration: '20 min',
      content: `Structure your analysis:

WHAT WORKED:
• Which parts of your launch strategy produced users?
• Which product features did users love?
• What surprised you in a positive way?

WHAT DIDN'T WORK:
• What did you expect to happen that didn't?
• Where did users disengage?
• What would you do completely differently?

IF YOU LAUNCHED AGAIN:
• What would you change about the product?
• What would you change about the launch strategy?
• What would you prioritize in the first 30 days?

WHAT'S NEXT:
• If you continued building this, what would the next 3 months look like?`,
    },
    {
      title: 'Write your founder legacy statement',
      duration: '15 min',
      content: `Write a 2-3 paragraph legacy statement that answers:

1. What did you build this semester? (Be specific — not "an AI tool" but exactly what it does, who it's for, and what problem it solves)
2. What is the most important thing you learned? (Not a platitude — something you could not have written in week 1 because you had not yet experienced it)
3. What do you commit to doing next? (A specific, time-bound action, not a vague aspiration)

This statement will live in your public vault. Future founders, employers, and collaborators will read it. Write it with that audience in mind.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — The Reckoning',
    description: `Every champion must account for their victory. Not to apologize for it, but to understand it. The tribute who knows exactly why they survived — and what they would do differently — is the one who wins the next game. This mission is that reckoning.`,
    winCondition: `Submit: (1) your complete metrics analysis with interpretation, (2) your post-launch analysis document with all four sections, and (3) your founder legacy statement. Reflection must answer: what kind of founder are you now compared to who you were in Module 1?`,
  },

  freeTools: [
    { name: 'Google Analytics', url: 'https://analytics.google.com', description: 'Pull all your user behavior data. Free for all product sizes.' },
    { name: 'Mixpanel', url: 'https://mixpanel.com', description: 'Product analytics with user journey tracking. Free tier for small products.' },
    { name: 'Notion', url: 'https://notion.so', description: 'Write and publish your post-launch analysis and legacy statement.' },
  ],

  reflectionQuestion: `Read what you wrote in Module 1 — your founding statement, your founder type, your motto. How have those things changed? What do you know now that you could not have known then? And what has stayed exactly the same — the part of you that was always going to be a founder?`,
}

// ─────────────────────────────────────────────
// Module 30 — Celebrate and Plan Ahead
// ─────────────────────────────────────────────
const module30: ModuleContent = {
  concept: `You made it. Thirty modules. Four arenas. One complete product built from scratch. Most people never do this. Most adults — with more time, more resources, and more experience than you — never sit down and build something that solves a real problem for real people and puts it in front of the world. You did.

This final module has two purposes. The first is to celebrate — genuinely, without caveats. Celebration is not self-indulgence. It is acknowledgment that hard work led to real results, and acknowledgment creates the motivation to do it again. The second purpose is to plan ahead — because this is not the end of your founder journey. It is the beginning.

The question for this module is not "what did I build?" You already know that. The question is "who do I want to become, and what is the next thing I am going to build to become that person?"`,

  whyItMatters: `Reid Hoffman, co-founder of LinkedIn, has said that if you are not embarrassed by the first version of your product, you launched too late. Version 1 is not the goal — it is the launchpad. Every great product in the world was once a version 1 that made its creator wince. The willingness to ship something imperfect and improve it is what separates founders from dreamers.

You have now shipped something. Whatever it is — a landing page with 5 users or a working app with 100 — you have shipped it. That puts you ahead of 99% of people who will talk about starting something someday.`,

  realWorldExample: `When Mark Zuckerberg launched the first version of Facebook from his dorm room in 2004, it was a simple site for Harvard students to share profiles and rate each other. It had no news feed, no groups, no events, no marketplace, no video. It was, by any measure, a rough first version.

In an interview decades later, he said that the most important decision he made at every stage was not which feature to build next — it was whether to keep going. The willingness to keep going through doubt, criticism, and setbacks was the skill that mattered most. Not the code. Not the design. The decision to continue.

You now have that skill. You have proven it by finishing.`,

  steps: [
    {
      title: 'Celebrate — for real',
      duration: '15 min',
      content: `Do something to mark this moment. Not for anyone else — for yourself.

Options:
• Write yourself a letter from the perspective of your future self, congratulating you on what you built
• Take a screenshot of your live product and write one sentence about what it represents
• Tell one person in your life — not a classmate, someone outside school — what you built and why you are proud of it
• Record a 1-minute Loom video of yourself walking through your product and save it to watch in 5 years

Whatever you choose, make it intentional. You built a real thing. Mark the moment.`,
    },
    {
      title: 'Write your "What\'s Next" plan',
      duration: '20 min',
      content: `Answer these questions in writing:

IN THE NEXT 30 DAYS:
• Will you continue building this product? (Yes/No/Maybe — any answer is valid)
• What is the one most important action you will take on this product or on your skills as a founder?

IN THE NEXT 6 MONTHS:
• Do you want to apply to summer entrepreneurship programs? (Your teacher can help with recommendations)
• Do you want to enter a business competition? (Many are free to enter)
• Is there a next product idea already forming in your mind?

IN THE NEXT 3 YEARS:
• What kind of work do you want to be doing?
• How does what you built this semester point toward that future?

This is your roadmap — not a guarantee, but a direction.`,
    },
    {
      title: 'Publish your public founder vault',
      duration: '10 min',
      content: `Make sure your Founder Vault is complete and set to public. It should show:
✓ Your business name and description
✓ Your product URL (live link to what you built)
✓ Your badges (all the ones you earned)
✓ Your legacy statement (from Module 29)
✓ Your founder type and motto

Copy your public vault link. Share it with your teacher. Post it somewhere — LinkedIn, a text to your family, a screenshot for your Instagram. Let people see what you built.

This portfolio exists forever. Add to it.`,
    },
  ],

  gameMission: {
    title: 'Victory Tour — The Final Bow',
    description: `The Victory Tour ends at the Capitol. Every tribute who survived the full game stands before the crowd, raises their hands, and accepts the acknowledgment of what they accomplished. This is your moment. Not because the game is over — but because you won this round, and winning deserves to be recognized before the next game begins.`,
    winCondition: `Submit: (1) your celebration artifact (screenshot, letter, Loom link — any format), (2) your "What's Next" plan with all three timeframes answered, and (3) your public vault link. Reflection must answer: who are you as a founder, and what are you going to build next?`,
  },

  freeTools: [
    { name: 'LinkedIn', url: 'https://linkedin.com', description: 'Create or update your profile to include what you built. Recruiters and founders are there.' },
    { name: 'Wellfound', url: 'https://wellfound.com', description: 'Formerly AngelList. Build a founder portfolio and explore startup opportunities.' },
    { name: 'Loom', url: 'https://loom.com', description: 'Record a product demo walkthrough as a permanent record of what you built.' },
  ],

  reflectionQuestion: `You are at the end of Module 30. Write the one sentence that best captures what you learned about yourself as a builder — not about entrepreneurship, not about AI, but about you specifically. What do you know about how you work, what you are capable of, and what you are going to do with that knowledge?`,
}

// ─────────────────────────────────────────────
// Export all module content
// ─────────────────────────────────────────────
export const MODULE_CONTENT: Record<number, ModuleContent> = {
  1:  module1,
  2:  module2,
  3:  module3,
  4:  module4,
  5:  module5,
  6:  module6,
  7:  module7,
  8:  module8,
  9:  module9,
  10: module10,
  11: module11,
  12: module12,
  13: module13,
  14: module14,
  15: module15,
  16: module16,
  17: module17,
  18: module18,
  19: module19,
  20: module20,
  21: module21,
  22: module22,
  23: module23,
  24: module24,
  25: module25,
  26: module26,
  27: module27,
  28: module28,
  29: module29,
  30: module30,
}
