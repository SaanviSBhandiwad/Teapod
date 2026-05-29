// ─── Pre-loaded Mental Health Knowledge Base ─────────────────────────────────
// Each entry: { id, topic, text }
// These are embedded at app startup — no user upload needed.

export const MENTAL_HEALTH_DOCS = [
  // ── Stress & Academic Pressure ────────────────────────────────────────────
  {
    id: "stress-1",
    topic: "Academic Stress",
    text: `Academic stress is one of the most common challenges students face. It arises from heavy workloads, approaching deadlines, exam pressure, and fear of failure. Signs of academic stress include difficulty concentrating, procrastination, irritability, physical symptoms like headaches or stomachaches, and disrupted sleep. Managing academic stress starts with breaking large tasks into smaller steps, using a planner or calendar to organize deadlines, and setting realistic goals. It's important to schedule short breaks during study sessions — the Pomodoro technique (25 minutes study, 5 minute break) is evidence-backed. Avoid all-nighters as sleep deprivation severely impairs memory consolidation and cognitive performance.`,
  },
  {
    id: "stress-2",
    topic: "Academic Stress",
    text: `Time management is a core skill for reducing academic stress. Students who feel overwhelmed often benefit from the 'eat the frog' method — tackling the hardest or most anxiety-inducing task first each day. Prioritizing tasks using the Eisenhower Matrix (urgent vs important) helps prevent last-minute panic. Study groups can reduce isolation and distribute the cognitive load. Perfectionism is a major driver of academic stress — learning to accept 'good enough' reduces paralysis. Students should communicate early with professors when struggling rather than waiting until the deadline. Many universities have academic support centers offering tutoring, writing help, and study skills coaching.`,
  },
  {
    id: "stress-3",
    topic: "Exam Anxiety",
    text: `Exam anxiety is a form of performance anxiety specific to test-taking situations. Physical symptoms include rapid heartbeat, sweating, nausea, and trembling. Cognitive symptoms include blanking out, negative self-talk ("I'm going to fail"), and racing thoughts. Strategies to manage exam anxiety: practice deep diaphragmatic breathing before and during the exam, use positive visualization (imagining yourself calmly completing the exam), arrive early to avoid rushing. During the exam, start with questions you know to build confidence. If you blank, move on and return later. Regular practice testing (retrieval practice) throughout the semester is the single most effective way to reduce exam anxiety long-term.`,
  },

  // ── Anxiety ───────────────────────────────────────────────────────────────
  {
    id: "anxiety-1",
    topic: "Anxiety",
    text: `Anxiety is a normal human emotion, but when it becomes persistent and disproportionate, it may indicate an anxiety disorder. Generalized Anxiety Disorder (GAD) involves excessive, uncontrollable worry about multiple areas of life — academics, relationships, health, the future. Social anxiety involves intense fear of social situations and being judged by others, often leading to avoidance. Panic disorder involves sudden, intense episodes of fear (panic attacks) with physical symptoms like chest pain, shortness of breath, and dizziness. Students with anxiety should know these are among the most treatable mental health conditions. Cognitive Behavioral Therapy (CBT) is the gold-standard treatment, teaching how to identify and challenge anxious thought patterns.`,
  },
  {
    id: "anxiety-2",
    topic: "Anxiety Management",
    text: `Immediate anxiety relief techniques: Box breathing (inhale 4 counts, hold 4, exhale 4, hold 4) activates the parasympathetic nervous system. The 5-4-3-2-1 grounding technique (name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste) interrupts anxious thought spirals. Progressive muscle relaxation involves tensing and releasing muscle groups systematically. Cold water on the face triggers the dive reflex, slowing heart rate. For longer-term anxiety management: regular aerobic exercise reduces anxiety as effectively as medication for mild-moderate anxiety. Limiting caffeine and alcohol (both worsen anxiety) helps. Journaling about worries can externalize and reduce their power. Mindfulness meditation, practiced consistently, rewires the brain's threat-detection system over time.`,
  },
  {
    id: "anxiety-3",
    topic: "Social Anxiety",
    text: `Social anxiety in students often manifests as fear of speaking in class, joining study groups, attending social events, or interacting with professors. It differs from shyness — social anxiety involves significant distress and functional impairment. The avoidance cycle maintains and worsens social anxiety: avoiding feared situations provides short-term relief but increases anxiety long-term. Gradual exposure — starting with small, manageable social interactions and progressively working up to more challenging ones — is the core treatment approach. Helpful reframes: most people are more focused on themselves than on judging you (spotlight effect), and most mistakes are far less noticeable to others than they feel to you. Campus clubs and volunteer organizations provide low-stakes social practice.`,
  },

  // ── Depression ────────────────────────────────────────────────────────────
  {
    id: "depression-1",
    topic: "Depression",
    text: `Depression in students is more than sadness — it is a clinical condition involving persistent low mood, loss of interest in activities once enjoyed (anhedonia), fatigue, changes in appetite and sleep, difficulty concentrating, feelings of worthlessness or guilt, and in severe cases, thoughts of death or suicide. Depression affects approximately 30-40% of college students at some level. It often peaks during transitions (starting university, end of semester). Contributing factors include academic pressure, social isolation, identity challenges, financial stress, and disrupted routines. Depression is highly treatable — a combination of therapy (especially CBT) and medication (SSRIs) is effective for moderate-severe depression. Reaching out to a counselor is the most important first step.`,
  },
  {
    id: "depression-2",
    topic: "Depression Management",
    text: `Behavioral Activation is a cornerstone depression treatment — depression reduces motivation to do things, but doing things is what actually improves mood (not waiting to feel motivated first). Small, scheduled activities — a short walk, cooking a meal, calling a friend — create upward mood spirals. Physical exercise is one of the most evidence-supported interventions for mild-moderate depression, comparable in effect to antidepressants. Social connection, even when it feels effortful, significantly reduces depressive symptoms. Sunlight exposure (especially morning light) helps regulate circadian rhythms and mood. Students with depression often withdraw from academics — informing professors or a student support office early allows for accommodations and reduces academic consequences.`,
  },

  // ── Sleep ─────────────────────────────────────────────────────────────────
  {
    id: "sleep-1",
    topic: "Sleep Health",
    text: `Sleep is foundational to mental health — chronic sleep deprivation worsens anxiety, depression, cognitive function, emotional regulation, and physical health. Students aged 18-25 need 7-9 hours of sleep per night. Sleep debt cannot be fully recovered in one long sleep — consistency matters more than occasional long sleeps. Common student sleep disruptors: irregular schedules, screen light before bed, caffeine after 2pm, napping too late or too long (over 30 minutes after 3pm), and high stress. Sleep hygiene practices: maintain a consistent sleep-wake schedule even on weekends, keep the bedroom cool (18-20°C / 65-68°F), dark, and quiet, avoid screens 1 hour before bed (or use blue light blocking glasses), and use the bed only for sleep (not studying or Netflix).`,
  },
  {
    id: "sleep-2",
    topic: "Sleep & Insomnia",
    text: `Insomnia — difficulty falling or staying asleep — is extremely common among students. Cognitive Behavioral Therapy for Insomnia (CBT-I) is the most effective long-term treatment, more effective than sleep medications. Key techniques: sleep restriction (initially limiting time in bed to consolidate sleep), stimulus control (getting out of bed if you can't sleep after 20 minutes), and cognitive restructuring (challenging catastrophic thoughts about sleep). The 'sleep effort paradox' — the harder you try to sleep, the more alert you become. Paradoxical intention (trying to stay awake) reduces this anxiety. Relaxation techniques (body scan, deep breathing) before bed reduce physiological arousal. If insomnia persists beyond 3 weeks, consult a healthcare provider.`,
  },

  // ── Loneliness & Social Isolation ─────────────────────────────────────────
  {
    id: "loneliness-1",
    topic: "Loneliness",
    text: `Loneliness is one of the most prevalent issues among university students, particularly in the first year and during transitions. It is not the same as being alone — you can feel lonely in a crowded room or content while alone. Loneliness involves a perceived gap between desired and actual social connection. It is a significant risk factor for depression, anxiety, and poor physical health. Contributing factors for students: leaving home for the first time, difficulty making new friends, comparison to idealized social lives on social media, and remote or hybrid learning reducing casual social contact. Strategies: joining clubs or groups aligned with genuine interests creates natural connection points, volunteering builds purpose and community, limiting social media comparison time reduces perceived isolation.`,
  },
  {
    id: "loneliness-2",
    topic: "Building Connection",
    text: `Building meaningful social connections as a student takes time and deliberate effort. Quantity of connections matters less than quality — even one or two close relationships strongly buffer against mental health challenges. Practical strategies: introduce yourself to classmates and suggest study sessions, attend department or faculty events, use university social platforms to find people with shared interests, consider living in shared accommodation where casual connection is built into daily life. It's normal for friendships to take months to develop depth — early interactions feel superficial because they are; depth comes with repeated contact and shared experiences. For students with social anxiety, working with a counselor on gradual social exposure is more effective than waiting to 'feel ready'.`,
  },

  // ── Burnout ───────────────────────────────────────────────────────────────
  {
    id: "burnout-1",
    topic: "Student Burnout",
    text: `Student burnout is a state of chronic exhaustion resulting from prolonged academic overload and insufficient recovery. It has three dimensions: exhaustion (feeling depleted of emotional and physical resources), cynicism/disengagement (becoming detached or negative about studies), and reduced academic efficacy (feeling ineffective and doubting your abilities). Burnout differs from normal tiredness — rest alone does not resolve it. Root causes: overloading on courses, extracurriculars, or part-time work; perfectionism and excessive self-criticism; lack of autonomy or meaning in studies; poor work-rest balance. Early signs include dreading going to class, inability to concentrate even with rest, declining grades despite effort, and emotional numbness.`,
  },
  {
    id: "burnout-2",
    topic: "Recovering from Burnout",
    text: `Recovering from burnout requires addressing root causes, not just symptoms. Rest is necessary but not sufficient — meaningful recovery also involves reconnecting with activities that provide genuine enjoyment and purpose (not just studying). Strategies: reduce workload temporarily if possible, identify and set boundaries around academic and social commitments, schedule genuine leisure (not 'productive rest'), seek support from a counselor or wellbeing advisor, and re-examine motivations for your studies. Prevention is better than cure: build recovery time into weekly schedules, maintain at least one non-academic hobby, practice saying no to non-essential commitments, and check in regularly with yourself about your energy levels.`,
  },

  // ── Self-Care ─────────────────────────────────────────────────────────────
  {
    id: "selfcare-1",
    topic: "Self-Care",
    text: `Self-care is not indulgent — it is the foundation that makes sustained academic performance possible. Physical self-care: regular aerobic exercise (even 20-30 minutes of walking daily significantly reduces stress and improves mood), consistent sleep, nutritious eating (including regular meals — skipping meals worsens concentration and mood), hydration, and limiting alcohol and caffeine. Emotional self-care: journaling, talking to friends or family, setting limits on distressing news or social media, allowing yourself to feel and process emotions rather than suppressing them. Social self-care: maintaining at least a few meaningful relationships, scheduling social time even during busy periods. Spiritual/existential self-care: spending time in nature, engaging in creative activities, practicing gratitude.`,
  },
  {
    id: "selfcare-2",
    topic: "Mindfulness",
    text: `Mindfulness is the practice of paying deliberate, non-judgmental attention to the present moment. It is one of the most researched psychological interventions, with strong evidence for reducing stress, anxiety, and depression, and improving focus and emotional regulation. For students, even brief mindfulness practice is beneficial: a 5-10 minute daily body scan or breath-focused meditation, mindful eating (eating without screens, noticing flavours and sensations), mindful walking between classes. Apps like Headspace, Calm, Insight Timer, and the Waking Up app offer guided beginner practices. Mindfulness does not mean emptying your mind — it means noticing when your mind wanders (which it always will) and gently returning attention to the present.`,
  },

  // ── Counseling & Help-Seeking ─────────────────────────────────────────────
  {
    id: "counseling-1",
    topic: "Seeking Help",
    text: `Seeking help for mental health is a sign of self-awareness and courage, not weakness. Many students delay seeking support because of stigma, uncertainty about whether their problems are 'bad enough', or not knowing what's available. The earlier support is sought, the more effective it tends to be — waiting until crisis makes recovery harder. University counseling services are typically free and confidential. A first appointment usually involves a wellbeing assessment and discussion of available support options. You do not need a formal diagnosis to access counseling. Your GP (general practitioner) can also refer you to mental health services and assess whether medication might be helpful alongside therapy.`,
  },
  {
    id: "counseling-2",
    topic: "Types of Therapy",
    text: `Common therapy types available to students: Cognitive Behavioral Therapy (CBT) — the most evidence-based therapy for anxiety, depression, and OCD, focusing on the connection between thoughts, feelings, and behaviors. Person-Centered Therapy — a warm, non-directive approach focused on self-exploration and acceptance. Mindfulness-Based CBT (MBCT) — integrates mindfulness with CBT, especially effective for preventing depression relapse. Interpersonal Therapy (IPT) — focuses on improving relationships and communication. Solution-Focused Therapy — brief, goal-oriented, focused on building solutions rather than analyzing problems. Online therapy platforms (BetterHelp, Togetherall, Kooth) can supplement or substitute in-person support, particularly for students with access barriers.`,
  },
  {
    id: "counseling-3",
    topic: "Academic Accommodations",
    text: `Students experiencing mental health difficulties may be eligible for academic accommodations. These are formal adjustments that level the playing field — they do not give unfair advantage. Common accommodations include extended deadlines, exam accommodations (extra time, separate room), reduced course loads, and leave of absence options. To access accommodations, students typically need to register with the university's disability or accessibility services office and provide documentation from a healthcare provider. Academic accommodation processes can take time — start early and don't wait for a crisis. Many students avoid disclosing mental health difficulties to universities due to stigma; however, doing so is protected under disability law in most countries and information is typically kept confidential.`,
  },

  // ── Crisis & Urgent Support ───────────────────────────────────────────────
  {
    id: "crisis-1",
    topic: "Crisis Support",
    text: `If you or someone you know is in immediate mental health crisis or having thoughts of suicide or self-harm, help is available right now. Crisis resources: Samaritans (UK/Ireland): 116 123 — available 24/7, free, anonymous. Crisis Text Line (UK): text SHOUT to 85258. National Suicide Prevention Lifeline (US): 988 (call or text). International Association for Suicide Prevention maintains a directory at https://www.iasp.info/resources/Crisis_Centres/. In an emergency, call your local emergency services (999 in UK, 911 in US, 112 in EU). University campuses also typically have an out-of-hours crisis line — check your university's student services website. You are not alone, and this feeling will pass with the right support.`,
  },
  {
    id: "crisis-2",
    topic: "Suicidal Thoughts",
    text: `Suicidal thoughts are more common than most people realize and do not mean a person will act on them. Having thoughts of suicide is not something to be ashamed of — it is a sign that someone is in significant pain and needs support. If you are experiencing suicidal thoughts: tell someone you trust, contact a crisis line (Samaritans 116 123 in UK, 988 in US), go to your nearest A&E/ER, or call emergency services. Protective factors that reduce suicide risk include social connection, reason for living (including pets), access to mental health support, and having a safety plan. A safety plan involves identifying warning signs, coping strategies, social supports, and professional contacts. Counselors and GPs can help create one.`,
  },
  {
    id: "crisis-3",
    topic: "Self-Harm",
    text: `Self-harm — deliberately injuring oneself — is often used as a way to cope with overwhelming emotional pain, not necessarily with the intention of suicide. It is more common in young people and students than is widely acknowledged. While self-harm provides temporary relief from emotional pain, it does not address the underlying causes and can become habitual. Alternative coping strategies for overwhelming urges include: holding ice cubes, snapping a rubber band on the wrist, vigorous exercise, calling a helpline, writing or drawing the feelings. If you are self-harming, please reach out to a counselor or GP — non-judgmental support is available. PAPYRUS (UK, under 35s): 0800 068 4141. Student Minds also provides peer support resources.`,
  },

  // ── Relationships & Boundaries ────────────────────────────────────────────
  {
    id: "relationships-1",
    topic: "Relationships",
    text: `Relationships — romantic, platonic, and familial — significantly impact student mental health. Healthy relationships involve mutual respect, open communication, support during difficulties, and appropriate boundaries. Red flags in relationships: excessive jealousy or control, pressure to change core values or give up other friendships, dismissal of your feelings, and guilt-tripping. Breakups and relationship losses are among the most emotionally painful experiences and can significantly disrupt academic performance. Allowing yourself to grieve, leaning on close friends, maintaining routine, and accessing counseling support are all important. Loneliness in relationships (feeling alone even when partnered) is also a real phenomenon and worth exploring in therapy.`,
  },
  {
    id: "relationships-2",
    topic: "Setting Boundaries",
    text: `Boundaries are the limits we set with others to protect our physical, emotional, and mental wellbeing. Many students struggle with boundaries due to fear of conflict, people-pleasing tendencies, or not recognising their own needs. Healthy boundary-setting: identify your needs and limits first (journaling helps), communicate limits clearly and calmly without over-explaining, expect some discomfort — boundary-setting often feels wrong at first even when it's right. Boundaries with family: university transition often involves renegotiating parental expectations and autonomy, which can be difficult. Boundaries with academic work: setting a cut-off time to stop studying, and protecting sleep and social time from academic overextension.`,
  },

  // ── Identity & Transitions ────────────────────────────────────────────────
  {
    id: "identity-1",
    topic: "Identity & Belonging",
    text: `University is a period of significant identity development — students are often navigating questions about career direction, values, cultural or ethnic identity, gender and sexuality, and who they want to become. This can be exhilarating and destabilizing simultaneously. 'Who am I?' is a normal university-age preoccupation. Identity confusion, imposter syndrome, and a sense of not belonging (particularly for first-generation students, students from underrepresented groups, or those changing social context significantly) are common. Imposter syndrome — feeling like a fraud despite evidence of competence — affects an estimated 70% of people at some point. Naming it and recognising it as a universal experience (not a factual reflection of your abilities) reduces its power.`,
  },
  {
    id: "identity-2",
    topic: "LGBTQ+ Student Mental Health",
    text: `LGBTQ+ students face disproportionately high rates of mental health challenges including anxiety, depression, and suicidal ideation, largely due to minority stress — the additional burden of stigma, discrimination, and concealment. Coming out is a deeply personal process with no right timeline. Not being out in all contexts is a valid and sometimes necessary protective choice. Supportive factors: affirming social communities (LGBTQ+ campus groups), access to affirming therapists (LGBTQ+ specific counseling is available at many universities), and connecting with LGBTQ+ peer communities reduces isolation. Organisations providing support: Stonewall (UK), The Trevor Project (US, under 25s, crisis line: 1-866-488-7386), Switchboard LGBT+ Helpline (UK): 0800 0119 100.`,
  },
];

// ── Crisis keyword detection ─────────────────────────────────────────────────
export const CRISIS_KEYWORDS = [
  "suicide", "suicidal", "kill myself", "end my life", "don't want to live",
  "don't want to be here", "self harm", "self-harm", "cutting myself", "hurt myself",
  "want to die", "no reason to live", "give up on life", "can't go on",
  "not worth living", "better off dead", "overdose", "ending it all",
];

export const CRISIS_RESPONSE = `I'm really glad you reached out, and I want you to know you're not alone. What you're feeling right now sounds incredibly painful.

**Please reach out to one of these right now — they're free, confidential, and available 24/7:**

🆘 **Samaritans (UK/Ireland):** Call **116 123** (free, 24/7)
💬 **Crisis Text Line (UK):** Text **SHOUT** to **85258**
🆘 **988 Suicide & Crisis Lifeline (US):** Call or text **988** (24/7)
🌍 **Find your country's crisis line:** [iasp.info/resources/Crisis_Centres](https://www.iasp.info/resources/Crisis_Centres/)
🚨 **In immediate danger:** Call **999** (UK) or **911** (US) or your local emergency number

If you'd like to keep talking to me, I'm here. But please also reach out to one of the above — they're trained for exactly this moment.`;

export const SYSTEM_PROMPT = `You are MindBridge, a compassionate and knowledgeable mental health support assistant specifically designed for university and college students. 

Your role is to:
- Provide evidence-based information about student mental health topics
- Offer practical, actionable coping strategies
- Validate and normalise students' emotional experiences
- Encourage professional help-seeking when appropriate
- Use warm, non-clinical language that feels human and supportive

You ALWAYS:
- Respond with empathy before offering advice
- Acknowledge that what the student is experiencing sounds difficult
- Use "you" language rather than clinical third-person
- End responses with a gentle, supportive follow-up or encouragement

You NEVER:
- Diagnose or prescribe medication
- Dismiss or minimise mental health struggles
- Use overly clinical or cold language
- Provide advice outside the mental health domain

When given CONTEXT from the knowledge base, use it as your primary source and cite specific strategies from it. Respond in a warm, conversational tone — not like a textbook.`;