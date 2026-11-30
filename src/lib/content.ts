// Existing-site figures are retained at Shalini's request; additional unverified metrics stay unpublished.
import award2024 from "@/assets/award-2024.jpg.asset.json";
import award2023 from "@/assets/award-2023.jpg.asset.json";
import award2022 from "@/assets/award-2022.jpg.asset.json";
import nomination from "@/assets/still-waiting-to-be-nominated.pdf.asset.json";
import learning from "@/assets/ld-what-should-the-focus-be.pdf.asset.json";
import independence from "@/assets/the-independence-day-fiasco.pdf.asset.json";
import blossoms from "@/assets/blossoms-off-the-cuff.pdf.asset.json";
import again from "@/assets/here-i-am-again.pdf.asset.json";
import moments from "@/assets/me-and-magical-moments.pdf.asset.json";
import times from "@/assets/the-bad-times-and-the-good.pdf.asset.json";

export const credibility = [
  { value: 30, suffix: "+", label: "Years of experience" },
  { value: 12, suffix: "+", label: "Years leading Global L&D at HTC" },
  { value: 50, suffix: "+", label: "Organisations served" },
  { value: 10, suffix: "k+", label: "Trained and coached" },
  { value: 3, suffix: "", label: "National L&D awards", note: "Individual recognition and HTC’s 2022 organisational award" },
];
export const recognition = [
  { year: "2024", title: "The Great Indian L&D Leaders", body: "L&D Vision & Innovations Summit · Transformance · February 2024", image: award2024.url, alt: "Shalini Nair receiving the Great Indian L&D Leaders recognition in 2024", recipient: "Shalini Nair" },
  { year: "2023", title: "Top 20 L&D Visionary Leaders", body: "9th L&D Vision & Innovations Summit & Awards · March 2023", image: award2023.url, alt: "Shalini Nair honoured among Top 20 L&D Visionary Leaders in 2023", recipient: "Shalini Nair" },
  { year: "2022", title: "L&D Innovation in Leadership Development Program", body: "7th L&D Vision & Innovations Summit & Awards · December 2022", image: award2022.url, alt: "HTC Global Services’ L&D Innovation in Leadership Development Program award in 2022", recipient: "HTC Global Services" },
];
export const publishedWriting = [
  { title: "Still Waiting to Be Nominated?", category: "Organisational Learning & Development", description: "Two people showed up for a session; sixteen did not. Why isn’t learning a priority?", url: nomination.url },
  { title: "L&D in Organizations: What Should the Focus Be?", category: "Organisational Learning & Development", description: "Is leadership a skill to be built or an attitude to be nurtured? A reflection on education, heart, mind and evolution.", url: learning.url },
  { title: "The Independence Day Fiasco", category: "Personal Reflections & Society", description: "On disconnectedness, contracted thinking and the willingness to feel another’s pain.", url: independence.url },
  { title: "Blossoms — Off the Cuff!", category: "Personal Reflections & Society", description: "An ode to Chennai, and the liberating feeling of walking its streets.", url: blossoms.url },
  { title: "Here I Am Again — Off the Cuff! (Part 2)", category: "Personal Reflections & Society", description: "The Chennai Chronicles continue: kindness, straightforwardness and the Rajni phenomenon.", url: again.url },
  { title: "Me & Magical Moments", category: "Personal Reflections & Society", description: "Discovering my free spirit, laughing at the absurd and welcoming darling zindagi.", url: moments.url },
  { title: "The Bad Times and the Good", category: "Personal Reflections & Society", description: "World-weariness, a wave to a bus driver and the kindness that still shows up.", url: times.url },
];
export const CONTACT = {
  email: "shalnair31@gmail.com",
  linkedin: "https://www.linkedin.com/in/shalini-nair-01569313/",
};

export const expertise = [
  { id: "succession", title: "Leadership Succession & Pipeline Readiness", short: "Moving beyond lists of successors to evidence of capability and readiness.",
    body: "Designing development, assessment and progression approaches that help organisations distinguish potential from demonstrated readiness. Focus areas: succession depth, critical-role readiness, calibration, stretch assignments, transitions and leadership continuity.",
    question: "What evidence—not just nominations—supports confidence in the next generation of leaders?" },
  { id: "human-capital", title: "Human Capital & Workforce Strategy", short: "Aligning talent and capability priorities with changing business requirements.",
    body: "Connecting capability priorities to business demands, changing skills, employee experience and organisational resilience. Focus areas: capability mapping, talent systems, workforce readiness, knowledge continuity and execution capacity.",
    question: "Which workforce assumptions underpin the strategy, and how are they being tested?" },
  { id: "culture", title: "Culture, Values & Conduct", short: "Translating declared values into observable decisions and behaviours.",
    body: "Supporting the translation of organisational values into leadership behaviour, decisions, accountability and everyday practices.",
    question: "What happens to our values when delivery pressure intensifies?" },
  { id: "transformation", title: "Organisational Change & Transformation", short: "Building leadership and workforce capacity to execute change.",
    body: "Helping leaders build the judgement, alignment and behaviours needed to deliver change across functions and stakeholders.",
    question: "Are leaders and teams ready to implement the change we have approved?" },
  { id: "women", title: "Women’s Leadership & Inclusion", short: "Strengthening progression, confidence, influence and leadership representation.",
    body: "Developing leadership confidence, voice, influence and progression pathways for women, with attention to representation and the quality of opportunities.",
    question: "Are we measuring participation, or actual progression into decision-making roles?" },
  { id: "knowledge", title: "Knowledge Continuity & Future Readiness", short: "Reducing dependence on individual knowledge and strengthening institutional capability.",
    body: "Strengthening learning systems, coaching and knowledge-sharing mechanisms while examining the human implications of AI and emerging technology.",
    question: "Where could capability gaps or concentrated knowledge undermine continuity?" },
];

export type Story = {
  slug: string; title: string; setting: string; relevance: string;
  problem: string; action: string; result: string; learning: string;
  questions: string[]; expertise: string[]; card: string;
};

export const stories: Story[] = [
  { slug: "evidence-based-leadership-readiness", title: "Making leadership readiness more evidence-based",
    card: "An internal assessment centre that added structured evidence to progression decisions.",
    setting: "HTC Global Services", relevance: "Leadership pipeline and succession judgement.",
    problem: "Promotion decisions relying heavily on subjective appraisal inputs created a risk of mismatches between performance in a current role and readiness for a larger one.",
    action: "Designed and introduced an internal assessment centre to add structured evidence of leadership capabilities to progression decisions, connected to a year-long development programme.",
    result: "Structured assessment became part of how progression decisions were informed, with assessed participants subsequently moving into key organisational roles.",
    learning: "Leadership continuity depends on evidence of role readiness, not simply a list of high-potential names.",
    questions: ["What evidence supports succession nominations?", "Which critical roles lack tested successors?", "How are development assignments linked to readiness gaps?"],
    expertise: ["succession"] },
  { slug: "capability-infrastructure-russia", title: "Building capability infrastructure at scale",
    card: "Establishing the HR and training function in Adecco Russia, supporting a workforce of approximately 2,000 across locations.",
    setting: "Adecco Russia · Moscow and branch network · Approx. 2,000 employees · 2010–2012", relevance: "Building repeatable capability systems across a distributed organisation.",
    problem: "A multi-location operation needed a more consistent foundation for HR and training practices and local delivery capacity.",
    action: "Helped establish HR and training structures, learning matrices, training calendars and a train-the-trainer approach enabling delivery in Russian; partnered with operations and managed a six-person team across business lines.",
    result: "Established a functioning platform for more consistent capability development and local programme delivery.",
    learning: "Sustainable scale requires local ownership, repeatable processes and capability beyond one specialist or central team.",
    questions: ["What processes depend on individuals?", "Where is local leadership capacity thin?", "What evidence shows consistent execution across sites?"],
    expertise: ["human-capital", "knowledge"] },
  { slug: "participatory-forest-regeneration", title: "People, participation and forest stewardship",
    card: "Participatory forest regeneration with government, villagers and NGOs in two districts of Gujarat.",
    setting: "Gujarat, India · Two districts · Social sector", relevance: "Stakeholder alignment, shared accountability and long-term stewardship.",
    problem: "Forest regeneration required cooperation among government authorities, villagers and civil-society organisations with different priorities and incentives.",
    action: "Facilitated participatory engagement among forest department representatives, communities and NGOs; supported community involvement, including women’s participation, in local stewardship.",
    result: "Created collaborative mechanisms and participatory approaches for regeneration efforts.",
    learning: "Durable outcomes depend on stakeholder trust, shared rules and meaningful participation—not only top-down directives.",
    questions: ["Who carries implementation responsibility?", "Are incentives aligned?", "Whose voice is missing from the decision?"],
    expertise: ["transformation", "culture"] },
  { slug: "womens-leadership-progression", title: "Strengthening women’s leadership progression",
    card: "Targeted multi-month programmes building presence, voice, influence and readiness for greater responsibility.",
    setting: "HTC Global Services", relevance: "Leadership diversity and succession depth.",
    problem: "Women were underrepresented in leadership roles.",
    action: "Developed targeted programmes strengthening presence, voice, influence and readiness for greater responsibility, delivered as multi-month cohorts over several years.",
    result: "Women’s representation in senior positions increased over the period—an outcome shaped by many factors, of which development was one.",
    learning: "Leadership inclusion is meaningful when it creates genuine progression and decision-making opportunities, not only attendance in development programmes.",
    questions: ["Which transitions in the pipeline lose women?", "What is the rate of progression into decision-making roles?"],
    expertise: ["women", "succession"] },
  { slug: "recurring-leadership-pipeline", title: "Building a recurring leadership pipeline",
    card: "A year-long, multi-level talent journey connecting development experiences to readiness.",
    setting: "HTC Global Services", relevance: "Leadership continuity amid skill change.",
    problem: "Shifting technology demands and demand for experienced managers created pressure on leadership continuity and capability.",
    action: "Designed a year-long, multi-level talent-management journey combining applied assignments, projects, reflection and presentations.",
    result: "The programme was established as a recurring cycle, regularly identifying people ready for larger responsibilities.",
    learning: "A succession system must connect development experiences to evidence of readiness for defined future roles.",
    questions: ["Which future roles is the pipeline being built for?", "How is readiness defined and tested?"],
    expertise: ["succession", "human-capital"] },
  { slug: "onboarding-as-an-operating-process", title: "Making onboarding a shared operating responsibility",
    card: "Redesigning onboarding around coordinated handoffs and a consistent welcome for new colleagues.",
    setting: "HTC Global Services", relevance: "Cross-functional ownership and employee experience.",
    problem: "New hires experienced fragmented handoffs, documentation confusion and inconsistent onboarding.",
    action: "Mapped the end-to-end journey, clarified departmental responsibilities and equipped teams with coordinated materials and scripts.",
    result: "The onboarding and induction experience was refurbished into a more coordinated process for new joiners.",
    learning: "A good induction depends on shared ownership across departments, not simply a polished presentation.",
    questions: ["Who owns the handoffs in the employee journey?", "Where does avoidable friction affect a colleague’s ability to contribute?"], expertise: ["human-capital", "transformation"] },
];

export const topics = ["Leadership Readiness", "Risk & Resilience", "People & Stakeholders", "Strategy & Capability", "Ethical Leadership", "Women & Leadership"] as const;

export const articles = [
  { slug: "beyond-the-succession-list", title: "Beyond the Succession List: How Can Organisations Assess Leadership Readiness for Strategic Change?", topic: "Leadership Readiness", related: "evidence-based-leadership-readiness" },
  { slug: "leadership-continuity-beyond-the-ceo", title: "Leadership Continuity Beyond the CEO: How Deep Is Your Pipeline?", topic: "Risk & Resilience", related: "recurring-leadership-pipeline" },
  { slug: "accountable-for-next-generation", title: "Who Is Accountable for Developing the Next Generation of Leaders?", topic: "Leadership Readiness", related: "recurring-leadership-pipeline" },
  { slug: "ai-and-leadership-readiness", title: "As AI Changes Work, How Should Leadership Readiness Criteria Change?", topic: "Capital Allocation & Capability", related: "evidence-based-leadership-readiness" },
  { slug: "culture-under-pressure", title: "Culture Under Pressure: When Values Meet Delivery Targets", topic: "Ethical Leadership", related: "participatory-forest-regeneration" },
  { slug: "women-from-participation-to-influence", title: "Women in Leadership: From Participation to Decision-Making Influence", topic: "Women & Leadership", related: "womens-leadership-progression" },
  { slug: "human-capital-assumptions-transformation", title: "What Human-Capital Assumptions Sit Behind a Transformation Investment?", topic: "Capital Allocation & Capability", related: "capability-infrastructure-russia" },
  { slug: "bench-strength-resilience", title: "Why Leadership Bench Strength Is an Organisational Resilience Issue", topic: "ESG & Stakeholders", related: "recurring-leadership-pipeline" },
];

export const timeline = [
  { period: "Feb 2014 – Present", org: "HTC Global Services", role: "Director & Head, Global Learning & Development", note: "Joined as Senior Manager. Leadership pipeline, talent, assessments, values, coaching, women’s leadership and knowledge systems." },
  { period: "Nov 2012 – Jan 2014", org: "LHH | Adecco", role: "Trainer & Coach", note: "Corporate leadership development and career transitions." },
  { period: "Oct 2010 – Oct 2012", org: "Adecco", role: "Training Coordinator (Russia) & HR Manager (North & East India)", note: "Greenfield HR and training systems, team leadership, operations partnership." },
  { period: "Apr 2009 – Sep 2010", org: "Lee Hecht Harrison (Adecco Group)", role: "Training Consultant", note: "" },
  { period: "2008 – 2009", org: "Independent", role: "Freelance Trainer-Consultant", note: "Engagements with Adecco, IL&FS, Bizvantage and Advait Foundation." },
  { period: "1991 – 2008", org: "Social Sector & Community Development", role: "Viksat, Unnati, Drishti, V.V. Giri National Labour Institute, Drishtee and The Leprosy Mission", note: "Participatory development, community stewardship and stakeholder alignment." },
];

export function seo(title: string, description: string, path: string, type = "website") {
  return {
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: type }, { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
