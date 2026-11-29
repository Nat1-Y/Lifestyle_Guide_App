export const booksDatabase = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    description: "Tiny changes, remarkable results. Transform your life through the compound effect of small habits.",
    timeRequired: 5,
    moods: ["habits", "practical", "quick-win"],
    routineSlots: ["morning-coffee", "lunch-break"],
    format: "takeaways",
    takeaways: [
      "Make habits obvious by designing your environment for success",
      "Stack new habits onto existing ones for automatic behavior",
      "Focus on 1% improvements daily—they compound into massive change"
    ],
    whyItFits: "Perfect for building sustainable routines with minimal time investment"
  },
  {
    id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=600&fit=crop",
    description: "Rules for focused success in a distracted world. Master the art of concentration.",
    timeRequired: 15,
    moods: ["focus", "practical", "deep-dive"],
    routineSlots: ["morning-coffee", "commute"],
    format: "full-tracking",
    takeaways: [
      "Schedule deep work blocks and treat them as sacred appointments",
      "Embrace boredom to train your focus muscle",
      "Create shutdown rituals to separate work from life"
    ],
    whyItFits: "Ideal for those seeking to maximize productivity and minimize distractions"
  },
  {
    id: 3,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    cover: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400&h=600&fit=crop",
    description: "Timeless lessons on wealth, greed, and happiness. Understand the human side of finance.",
    timeRequired: 10,
    moods: ["business", "psychology", "inspiring"],
    routineSlots: ["lunch-break", "before-bed"],
    format: "takeaways",
    takeaways: [
      "Wealth is what you don't see—it's the money you haven't spent",
      "Reasonable > rational when it comes to money decisions",
      "Save for flexibility and control over your time, not just purchases"
    ],
    whyItFits: "Short, digestible chapters that reframe your relationship with money"
  },
  {
    id: 4,
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    cover: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=600&fit=crop",
    description: "Nobel Prize winner reveals how we think and make decisions. Mind-expanding insights.",
    timeRequired: 30,
    moods: ["psychology", "deep-dive"],
    routineSlots: ["before-bed", "commute"],
    format: "full-tracking",
    takeaways: [
      "System 1 (fast) and System 2 (slow) thinking shape all decisions",
      "We're overconfident in our judgments and predictions",
      "Framing effects dramatically change our choices"
    ],
    whyItFits: "Dense but rewarding—perfect for deep evening reflection"
  },
  {
    id: 5,
    title: "The Artist's Way",
    author: "Julia Cameron",
    cover: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=600&fit=crop",
    description: "Unlock your creative blocks and discover your authentic voice through 12 transformative weeks.",
    timeRequired: 15,
    moods: ["creativity", "inspiring", "practical"],
    routineSlots: ["morning-coffee", "before-bed"],
    format: "full-tracking",
    takeaways: [
      "Morning pages clear mental clutter and unlock creativity daily",
      "Take yourself on weekly 'artist dates' to refill the creative well",
      "Creativity is a spiritual practice, not a luxury"
    ],
    whyItFits: "Perfect morning ritual to unlock your creative potential"
  },
  {
    id: 6,
    title: "Meditations",
    author: "Marcus Aurelius",
    cover: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=600&fit=crop",
    description: "Ancient Stoic wisdom from a Roman emperor. Personal reflections on virtue and resilience.",
    timeRequired: 5,
    moods: ["focus", "inspiring", "quick-win"],
    routineSlots: ["morning-coffee", "before-bed"],
    format: "takeaways",
    takeaways: [
      "You have power over your mind—not outside events. Realize this, and you will find strength",
      "The obstacle is the way: turn challenges into opportunities",
      "Live in the present moment; it's all you truly have"
    ],
    whyItFits: "Bite-sized wisdom perfect for daily reflection and grounding"
  },
  {
    id: 7,
    title: "Range",
    author: "David Epstein",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    description: "Why generalists triumph in a specialized world. Embrace diverse experience.",
    timeRequired: 20,
    moods: ["business", "inspiring", "deep-dive"],
    routineSlots: ["commute", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "Late specialization and broad experience often beat early focus",
      "Learning slowly and inefficiently can lead to better long-term retention",
      "Analogical thinking from different domains sparks innovation"
    ],
    whyItFits: "Challenges conventional wisdom with compelling stories and research"
  },
  {
    id: 8,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=600&fit=crop",
    description: "A guide to spiritual enlightenment through present-moment awareness.",
    timeRequired: 10,
    moods: ["focus", "inspiring"],
    routineSlots: ["before-bed", "morning-coffee"],
    format: "takeaways",
    takeaways: [
      "The mind creates suffering through identification with past and future",
      "Watching your thoughts without judgment creates inner space",
      "True power and peace exist only in the Now"
    ],
    whyItFits: "Calming and centering—ideal for evening wind-down or morning intention-setting"
  },
  {
    id: 9,
    title: "Shoe Dog",
    author: "Phil Knight",
    cover: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=600&fit=crop",
    description: "The Nike founder's raw, honest memoir of building a global empire from nothing.",
    timeRequired: 25,
    moods: ["business", "inspiring"],
    routineSlots: ["commute", "before-bed"],
    format: "full-tracking",
    takeaways: [
      "Success rarely follows a straight line—embrace chaos and uncertainty",
      "Surround yourself with believers who share your mission",
      "The journey matters more than the destination"
    ],
    whyItFits: "Captivating storytelling that feels like chatting with a founder over coffee"
  },
  {
    id: 10,
    title: "The War of Art",
    author: "Steven Pressfield",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    description: "Break through creative resistance and do the work that matters. No excuses.",
    timeRequired: 5,
    moods: ["creativity", "practical", "quick-win"],
    routineSlots: ["morning-coffee", "lunch-break"],
    format: "takeaways",
    takeaways: [
      "Resistance is the enemy—turn pro and show up daily regardless of mood",
      "The more important a project is, the more resistance you'll face",
      "Start before you're ready; action cures fear"
    ],
    whyItFits: "Short, punchy chapters that kick you into creative action"
  },
  {
    id: 11,
    title: "Sapiens",
    author: "Yuval Noah Harari",
    cover: "https://images.unsplash.com/photo-1476357471311-43c0db9fb2b4?w=400&h=600&fit=crop",
    description: "A brief history of humankind, from Stone Age to Silicon Valley. Mind-expanding scope.",
    timeRequired: 30,
    moods: ["psychology", "deep-dive"],
    routineSlots: ["before-bed", "commute"],
    format: "full-tracking",
    takeaways: [
      "Shared myths and stories enabled human cooperation at scale",
      "The Agricultural Revolution was history's biggest fraud for individual humans",
      "Money, religion, and empires are all fictions that shape reality"
    ],
    whyItFits: "Dense, thought-provoking content perfect for committed learners"
  },
  {
    id: 12,
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    description: "A magical library between life and death where you can try out all your unlived lives.",
    timeRequired: 15,
    moods: ["fiction", "inspiring"],
    routineSlots: ["before-bed", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "Every life has potential; regret doesn't mean you chose wrong",
      "Gratitude for the present moment is transformative",
      "Small choices create ripple effects across time"
    ],
    whyItFits: "Beautiful fiction that doubles as life philosophy—perfect bedtime escape"
  },
  {
    id: 13,
    title: "Essentialism",
    author: "Greg McKeown",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    description: "The disciplined pursuit of less. Do less, but better, by eliminating the non-essential.",
    timeRequired: 10,
    moods: ["focus", "practical", "quick-win"],
    routineSlots: ["morning-coffee", "lunch-break"],
    format: "takeaways",
    takeaways: [
      "If it isn't a clear yes, it's a clear no—protect your priorities",
      "Build buffer time into your schedule for the unexpected",
      "Sleep and play are essential, not optional extras"
    ],
    whyItFits: "Actionable framework for simplifying your life and work"
  },
  {
    id: 14,
    title: "The 4-Hour Workweek",
    author: "Tim Ferriss",
    cover: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=600&fit=crop",
    description: "Escape the 9-5, live anywhere, and join the new rich with lifestyle design.",
    timeRequired: 20,
    moods: ["business", "practical", "inspiring"],
    routineSlots: ["commute", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "Eliminate, automate, delegate to free up time and mental energy",
      "Mini-retirements throughout life beat one retirement at the end",
      "Income is relative; design your lifestyle first, then fund it"
    ],
    whyItFits: "Radical thinking that challenges work assumptions and opens possibilities"
  },
  {
    id: 15,
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    cover: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=400&h=600&fit=crop",
    description: "A psychiatrist's profound account of finding purpose in Nazi concentration camps.",
    timeRequired: 10,
    moods: ["psychology", "inspiring", "deep-dive"],
    routineSlots: ["before-bed", "morning-coffee"],
    format: "takeaways",
    takeaways: [
      "Those who have a 'why' to live can bear almost any 'how'",
      "Suffering ceases to be suffering when it has meaning",
      "We cannot avoid suffering, but we can choose how to respond"
    ],
    whyItFits: "Profound yet accessible wisdom that puts daily struggles in perspective"
  },
  {
    id: 16,
    title: "Creativity, Inc.",
    author: "Ed Catmull",
    cover: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=600&fit=crop",
    description: "Pixar co-founder reveals how to build and sustain a creative culture.",
    timeRequired: 25,
    moods: ["business", "creativity", "inspiring"],
    routineSlots: ["commute", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "Create a 'Braintrust'—candid feedback without authority makes ideas better",
      "Protect new ideas from premature judgment; ugliness is essential to creativity",
      "Failure is not a necessary evil; it's a necessary consequence of innovation"
    ],
    whyItFits: "Behind-the-scenes look at building lasting creative excellence"
  },
  {
    id: 17,
    title: "How to Win Friends and Influence People",
    author: "Dale Carnegie",
    cover: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=600&fit=crop",
    description: "Timeless principles for human connection and persuasion. Still relevant 85+ years later.",
    timeRequired: 15,
    moods: ["practical", "quick-win", "psychology"],
    routineSlots: ["morning-coffee", "commute", "lunch-break"],
    format: "takeaways",
    takeaways: [
      "Become genuinely interested in other people, not just interesting yourself",
      "Remember and use people's names—it's the sweetest sound to them",
      "Let others save face; never criticize, condemn, or complain publicly"
    ],
    whyItFits: "Immediately applicable social skills you can practice today"
  },
  {
    id: 18,
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    description: "A shepherd's mystical journey to find his personal legend. Allegorical and inspiring.",
    timeRequired: 10,
    moods: ["fiction", "inspiring"],
    routineSlots: ["before-bed", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "When you want something, the universe conspires to help you achieve it",
      "The treasure you seek is often where you least expect—sometimes back home",
      "Listen to your heart; it knows the path to your Personal Legend"
    ],
    whyItFits: "Quick, uplifting read that sparks reflection on your own journey"
  },
  {
    id: 19,
    title: "Influence",
    author: "Robert Cialdini",
    cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=400&h=600&fit=crop",
    description: "The psychology of persuasion. Six universal principles that move people to say yes.",
    timeRequired: 20,
    moods: ["psychology", "business", "practical"],
    routineSlots: ["commute", "lunch-break"],
    format: "full-tracking",
    takeaways: [
      "Reciprocity: People feel obligated to give back when they receive",
      "Scarcity creates urgency: we want more of what's less available",
      "Social proof: we follow the crowd when uncertain"
    ],
    whyItFits: "Understand and ethically apply persuasion in business and life"
  },
  {
    id: 20,
    title: "The Daily Stoic",
    author: "Ryan Holiday",
    cover: "https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=400&h=600&fit=crop",
    description: "366 daily meditations on wisdom, perseverance, and the art of living well.",
    timeRequired: 5,
    moods: ["focus", "inspiring", "quick-win"],
    routineSlots: ["morning-coffee", "before-bed"],
    format: "takeaways",
    takeaways: [
      "Control your perceptions—external events have no inherent meaning",
      "Direct your actions toward virtue, not validation or outcomes",
      "Accept what you cannot change with grace and wisdom"
    ],
    whyItFits: "Perfect daily ritual—one page, one insight, one action"
  }
];

// Helper functions for filtering
export const filterByMood = (books, mood) => {
  return books.filter(book => book.moods.includes(mood));
};

export const filterByTime = (books, timeAvailable) => {
  return books.filter(book => book.timeRequired <= timeAvailable);
};

export const filterByRoutineSlot = (books, slot) => {
  return books.filter(book => book.routineSlots.includes(slot));
};

export const filterByFormat = (books, format) => {
  return books.filter(book => book.format === format);
};

export const getRecommendation = (preferences) => {
  let filtered = [...booksDatabase];

  if (preferences.mood) {
    filtered = filterByMood(filtered, preferences.mood);
  }
  
  if (preferences.timeAvailable) {
    filtered = filterByTime(filtered, preferences.timeAvailable);
  }
  
  if (preferences.routineSlot) {
    filtered = filterByRoutineSlot(filtered, preferences.routineSlot);
  }
  
  if (preferences.format) {
    filtered = filterByFormat(filtered, preferences.format);
  }

  // Return random book from filtered results
  if (filtered.length > 0) {
    return filtered[Math.floor(Math.random() * filtered.length)];
  }
  
  // Fallback to any book if no matches
  return booksDatabase[Math.floor(Math.random() * booksDatabase.length)];
};
