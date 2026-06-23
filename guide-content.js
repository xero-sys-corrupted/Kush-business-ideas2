/* ============================================================
   GUIDE-CONTENT.JS
   This is what replaces the old "live AI call" that didn't work
   outside of Claude.ai. Instead of calling an API (which needs a
   server + a paid API key to run on a real website), this file
   builds a complete launch guide instantly, using the idea's own
   data fields (title, price, tools, category, etc).

   Because it's built from data.js, if you edit an idea's price
   or tools later, the guide updates itself automatically -- you
   never have to rewrite guide text by hand.

   You don't need to edit this file to add ideas. Only open this
   file if you want to change the WORDING of the guides.
   ============================================================ */

const CATEGORY_INSIGHTS = {
  'ai-skills': {
    audience: "students who've heard of ChatGPT and Claude but waste hours on bad prompts and generic results",
    hook: "You're not selling \"AI tips\" — you're selling back the hours they waste every week on trial and error.",
    instaAngle: "before/after prompt comparisons and quick \"AI hack they don't teach in college\" reels",
    mistakeExtra: "Don't copy generic prompts you found online — test every single one yourself first, so buyers get exactly the result you promised."
  },
  'career': {
    audience: "final-year students and freshers trying to land an internship or their first job",
    hook: "Career anxiety is the strongest buying emotion in your audience — they'll pay to feel less lost.",
    instaAngle: "\"how I got my internship\" story-style reels and before/after resume reveals",
    mistakeExtra: "Don't give generic career advice — show one real, specific result (a reply rate, an interview count) so it feels provable, not vague."
  },
  'study': {
    audience: "students who want to study smarter, especially in the weeks before exams or deadlines",
    hook: "You're selling saved time and reduced stress, not just a template — lead with that feeling.",
    instaAngle: "aesthetic \"my study setup\" reels and slow scroll-throughs of the system in use",
    mistakeExtra: "Don't overload it with features — one clean, usable system beats ten tabs nobody opens twice."
  },
  'finance': {
    audience: "students who've never managed money seriously and feel quietly anxious about it",
    hook: "Money content converts well because everyone's curious but nobody wants to admit they don't get it.",
    instaAngle: "relatable \"things no one taught us about money\" reels with simple, honest number breakdowns",
    mistakeExtra: "Never give specific stock, mutual fund or crypto recommendations — keep it educational and template-based to stay safe and trustworthy."
  },
  'social': {
    audience: "students and young creators trying to grow an Instagram page or a personal brand",
    hook: "You're selling a shortcut around months of trial and error they'd otherwise have to go through alone.",
    instaAngle: "meta content — reels about reels, using your own growth as the proof",
    mistakeExtra: "Don't promise follower counts or guaranteed virality — sell the system and process, not outcomes you can't control."
  },
  'bundle': {
    audience: "students who want maximum value in one purchase instead of buying several small products separately",
    hook: "Bundles sell on perceived value — make the \"if bought separately\" price visible everywhere you market it.",
    instaAngle: "\"everything inside this bundle\" unboxing-style scroll-through reels",
    mistakeExtra: "Don't just staple random files together — add a clear index/start-here file so it feels organized, not like clutter."
  },
  'exam': {
    audience: "students prepping for a specific exam who are anxious about time running out",
    hook: "Exam buyers convert fast because the deadline is real and external — they can't keep postponing it.",
    instaAngle: "countdown-style reels (\"X days left\") and study-with-me content",
    mistakeExtra: "Be precise about exactly which exam, year, and syllabus this covers — vague \"exam prep\" listings get refund requests."
  },
  'unique': {
    audience: "a specific, underserved audience that bigger creators are currently ignoring",
    hook: "You win here purely by being the one person seriously serving this niche — don't water it down to broaden the audience.",
    instaAngle: "niche-specific content where you talk directly to that one audience, not a general one",
    mistakeExtra: "Don't try to make it appeal to \"everyone\" — the more specific the niche, the easier it is to market and the less competition you face."
  }
};

function titleCaseList(arr){
  if(!arr || arr.length===0) return 'free AI tools';
  if(arr.length===1) return arr[0];
  return arr.slice(0,-1).join(', ')+' and '+arr[arr.length-1];
}

function pickAiTool(tools){
  const t = (tools||[]).find(x => x==='Claude' || x==='ChatGPT');
  return t || 'an AI tool like Claude';
}

function creationSteps(idea){
  const ai = pickAiTool(idea.tools);
  const tools = (idea.tools||[]).map(t=>t.toLowerCase());
  const steps = [];
  steps.push(`Open **${ai}** and describe exactly what you're building: "${idea.desc}" Ask it to draft a complete first version in one go — structure, content, and all.`);
  if(tools.includes('notion')){
    steps.push(`Build the structure inside **Notion** as a duplicable template. Use the AI's draft for the content, but design the page layout yourself so it feels premium, not like a default template.`);
  } else if(tools.includes('canva')){
    steps.push(`Move the AI's draft into **Canva** and design it as a clean PDF. Pick one font pairing and 2-3 brand colors, and keep every page consistent.`);
  } else {
    steps.push(`Format the AI's draft into a clean, downloadable PDF. **Canva** is the easiest free tool for this if you don't already have one of your tools open.`);
  }
  steps.push(`Read through everything once for accuracy — AI can sound confident while still getting small facts wrong, so double-check anything specific before you sell it.`);
  steps.push(`Add at least one real example, screenshot, or sample of your own. This is the single biggest difference between a product that gets 5-star reviews and one that gets refund requests.`);
  steps.push(`Export the final file as a PDF (or copy your Notion template link) and save it clearly, e.g. "${idea.title.replace(/[^a-zA-Z0-9 ]/g,'').trim()}_Final" — this is the exact file you'll upload to Gumroad next.`);
  return steps;
}

function gumroadSteps(idea){
  return [
    `Go to **gumroad.com** and sign up free with your email — no approval wait, you can be live in minutes.`,
    `Click **New Product** → choose **Digital Product** → name it exactly "${idea.title}".`,
    `Upload your file and write a short, benefit-first description — lead with the outcome the buyer gets, not just a list of features.`,
    `Set the price to **₹${idea.price}**. If you want to test demand first, you can also enable "pay what you want" with ₹${idea.price} as the minimum.`,
    `Under **Settings → Payments**, link your bank account/UPI for payouts. If Gumroad's India payout timing ever feels slow, set up a **Razorpay Payment Page** as a backup checkout link you can share directly on WhatsApp or Instagram.`,
    `Copy your Gumroad product link — this is the only link you'll need to share anywhere.`
  ];
}

function instaSteps(idea, ci){
  return [
    `Post content around ${ci.instaAngle}, tagged clearly with what "${idea.title}" actually does.`,
    `Put your Gumroad link in your bio (or use a free Linktree/Beacons page if you're promoting more than one product).`,
    `Send it personally to 15-20 people in your close friends list or WhatsApp groups who match this audience — your first sales almost always come from people, not the algorithm.`,
    `Reply to every comment and DM on your posts within the first hour — early engagement is what gets a post pushed to more people.`,
    `Repost your best-performing piece of content to your Story with a direct "swipe up" / link sticker to the product, 2-3 days after the original post.`
  ];
}

function launchWeeks(idea){
  return [
    `**Week 1 — Build:** finish the product end-to-end and test the actual download yourself, exactly as a buyer would experience it.`,
    `**Week 2 — Set up:** create your Gumroad listing, design 3-4 pieces of promotional content, and quietly share it with your warmest contacts first.`,
    `**Week 3 — Launch:** post publicly on Instagram, follow up with anyone who showed interest in Week 2, and ask your first 2-3 buyers for a quick review.`,
    `**Week 4 — Push:** repost what performed best, try one new content angle, and use real buyer feedback to tighten your description and product copy.`
  ];
}

function hit20kPlan(idea){
  const units = Math.ceil(20000/idea.price);
  const perWeek = Math.ceil(units/4);
  return [
    `At **₹${idea.price}** per copy, you need **${units} sales** in the month to cross ₹20,000 — that's only about **${perWeek} sales a week**.`,
    `That's well within reach from one engaged Instagram post plus warm outreach — you don't need to go viral, you just need to show up consistently.`,
    `Track every sale in a simple note: date, where the buyer found you, and what content brought them in. After 2 weeks you'll clearly see which content type is actually converting, so you can do more of that and less of everything else.`
  ];
}

function automationSteps(idea){
  return [
    `Gumroad auto-delivers the file the second someone pays — you genuinely don't have to do anything manually after that.`,
    `Schedule a week of Instagram content in one sitting using the native scheduler or a free tool like Meta Business Suite, so posting doesn't depend on you remembering every day.`,
    `Start a WhatsApp broadcast list or Telegram channel for interested students — when you launch your next product, you can message everyone at once instead of starting from zero.`,
    `Once you're past your first 10-15 sales, pin your best-converting post to the top of your profile so new visitors see proof before they see anything else.`
  ];
}

function mistakesList(idea, ci){
  return [
    `Pricing it too low to seem "affordable" — at ₹${idea.price}, the price only feels fair if your description clearly explains the outcome, not just the format.`,
    `Launching before testing the actual download/file yourself, end-to-end, exactly like a buyer would.`,
    `Posting once and giving up — most first sales come from your 5th to 15th piece of content, not your 1st.`,
    `Not asking your first buyers for feedback — even 2-3 reviews in week one builds enough trust for the next visitor to buy with confidence.`,
    ci.mistakeExtra
  ];
}

function proTip(idea, ci){
  const hl = idea.highlight ? ` It's already tagged as a "${idea.highlight}" idea, which usually means demand is there before you've even posted once.` : '';
  return `${ci.hook}${hl} The single highest-leverage thing you can do for "${idea.title}" is talk to 5 real people in your target audience (${ci.audience}) before you finish building it — ask what they'd actually pay for, then build that, not what you assume they want.`;
}

function generateGuide(idea){
  const ci = CATEGORY_INSIGHTS[idea.cat] || CATEGORY_INSIGHTS['unique'];
  const lines = [];

  lines.push('## What This Product Is & Why Students Will Buy It');
  lines.push(idea.desc);
  lines.push(`This sells to **${ci.audience}**. ${ci.hook}`);
  const copiesMin = Math.max(1, Math.round(idea.earnMin/idea.price));
  const copiesMax = Math.max(copiesMin+1, Math.round(idea.earnMax/idea.price));
  lines.push(`At ₹${idea.price} per copy, it's priced as an easy "yes" — low enough that a student doesn't need to think twice, while needing only **${copiesMin}–${copiesMax} sales a month** to land in the ${fmt(idea.earnMin)}–${fmt(idea.earnMax)} range.`);

  lines.push('## How to Create It Using AI (Step by Step)');
  creationSteps(idea).forEach((s,i)=> lines.push((i+1)+'. '+s));

  lines.push('## How to Set Up Your Store on Gumroad (15 mins)');
  gumroadSteps(idea).forEach((s,i)=> lines.push((i+1)+'. '+s));

  lines.push('## Instagram Marketing Strategy to Get First 10 Sales');
  instaSteps(idea, ci).forEach(s => lines.push('- '+s));

  lines.push('## 30-Day Launch Plan (Week by Week)');
  launchWeeks(idea).forEach(s => lines.push('- '+s));

  lines.push('## How to Hit ₹20,000 in Month 1');
  hit20kPlan(idea).forEach(s => lines.push(s));

  lines.push('## Automation — How to Make This Run on Its Own');
  automationSteps(idea).forEach(s => lines.push('- '+s));

  lines.push('## 5 Mistakes to Avoid');
  mistakesList(idea, ci).forEach(s => lines.push('- '+s));

  lines.push('## One Pro Tip That Changes Everything');
  lines.push(proTip(idea, ci));

  return lines.join('\n');
}
