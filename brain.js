/* ============================================================
   ADD SUPPORT — Teacher "Brain" (linked notes on neurodiversity)
   Each note: id, title, type, evidence, tags, body, sources
   - type: hub | condition | strategy | caution | nz
   - evidence: strong | good | mixed | weak | against | info
   - Links inside the body use [[id]] or [[id|shown text]]
   Written for a Years 5–6 teacher in Aotearoa New Zealand.
   This is a summary to help planning — not medical advice.
   ============================================================ */

const BRAIN_TYPES = {
  hub:       {label:'Start here',     colour:'#8E86BE'},
  condition: {label:'Neurodiversity', colour:'#4E8F93'},
  strategy:  {label:'What helps',     colour:'#7FA88B'},
  caution:   {label:'Myths & cautions', colour:'#E3A27F'},
  nz:        {label:'NZ support',     colour:'#D9B36C'}
};
const BRAIN_EVIDENCE = {
  strong: {label:'Strong evidence', colour:'#5E9E72'},
  good:   {label:'Good evidence',   colour:'#7FA88B'},
  mixed:  {label:'Mixed / emerging evidence', colour:'#DB9437'},
  weak:   {label:'Weak evidence',   colour:'#C98A6A'},
  against:{label:'Evidence does not support', colour:'#C9645A'},
  info:   {label:'Background',      colour:'#8B95A1'}
};

const S = {  // shared source links (re-used across notes)
  ncaep:   {t:'NCAEP (2020) Evidence-Based Practices for Children, Youth & Young Adults with Autism — Executive Summary', u:'https://ncaep.fpg.unc.edu/sites/ncaep.fpg.unc.edu/files/imce/documents/EBP%20Executive%20Summary.pdf'},
  ncaepPaper:{t:'Steinbrenner et al. (2021) Evidence-based practices for autistic children and youth: third generation review (open access)', u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8510990/'},
  afirm:   {t:'AFIRM — free online modules on each autism evidence-based practice (UNC)', u:'https://afirm.fpg.unc.edu/'},
  eef:     {t:'EEF — Special Educational Needs in Mainstream Schools (guidance report & poster)', u:'https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/send'},
  eefInc:  {t:'EEF — Guide to Inclusive Teaching', u:'https://educationendowmentfoundation.org.uk/education-evidence/inclusive-teaching'},
  tkiAll:  {t:'Inclusive Education (TKI) — all teacher guides', u:'https://inclusive.tki.org.nz/guides/'},
  tkiAut:  {t:'Inclusive Education (TKI) — Autism and learning: organisations & resources', u:'https://inclusive.tki.org.nz/guides/autism-and-learning/organisations-programmes-and-resources'},
  tkiAdhd: {t:'Inclusive Education (TKI) — ADHD and learning: organisations & resources', u:'https://inclusive.tki.org.nz/guides/adhd-and-learning/organisations-programmes-and-resources'},
  tkiDys:  {t:'Inclusive Education (TKI) — Dyslexia and learning', u:'https://inclusive.tki.org.nz/guides/dyslexia-and-learning/'},
  tkiSL:   {t:'Inclusive Education (TKI) — Understanding structured literacy', u:'https://inclusive.tki.org.nz/guides/dyslexia-and-learning/understanding-structured-literacy'},
  tkiFasd: {t:'Inclusive Education (TKI) — Fetal alcohol spectrum disorder and learning', u:'https://inclusive.tki.org.nz/guides/fetal-alcohol-spectrum-disorder-and-learning'},
  tkiFasdU:{t:'Inclusive Education (TKI) — Understanding FASD', u:'https://inclusive.tki.org.nz/guides/fetal-alcohol-spectrum-disorder-and-learning/understanding-fasd'},
  nzGuide: {t:'Aotearoa New Zealand Autism Guideline: He Waka Huia Takiwātanga Rau (Whaikaha, 3rd ed. 2022)', u:'https://www.whaikaha.govt.nz/resources/strategies-and-studies/guidelines/nz-autism-guideline'},
  altog:   {t:'Altogether Autism — Autism and ADHD in education', u:'https://www.altogetherautism.org.nz/autism-and-adhd-in-education/'},
  autismnz:{t:'Autism New Zealand', u:'https://www.autismnz.org.nz/'},
  hubAdhd: {t:'The Education Hub (NZ) — ADHD: An overview', u:'https://theeducationhub.org.nz/adhd-an-overview'},
  hubAdhdW:{t:'The Education Hub (NZ) — Understanding ADHD (webinar summary, A/Prof Dione Healey)', u:'https://theeducationhub.org.nz/?p=80302'},
  hubND:   {t:'The Education Hub (NZ) — Neurodiversity: An overview (PDF)', u:'https://cdn.theeducationhub.org.nz/wp-content/uploads/2020/06/Neurodiversity-An-overview.pdf'},
  hub2e:   {t:'The Education Hub (NZ) — Twice-exceptional students (PDF)', u:'https://cdn.theeducationhub.org.nz/wp-content/uploads/2022/10/Twice-exceptional-students.pdf'},
  adhdnz:  {t:'ADHD New Zealand', u:'https://www.adhd.org.nz/'},
  speld:   {t:'SPELD NZ — ADHD and specific learning disabilities', u:'https://www.speld.org.nz/specific-learning-disability-definitions/adhd-attention-deficit-hyperactivity-disorder'},
  drcMeta: {t:'Iznardo et al. (2020) Daily Behavior Report Cards for children with ADHD: a meta-analysis (J Atten Disord)', u:'https://pubmed.ncbi.nlm.nih.gov/29135352/'},
  adhdSch: {t:'Moore et al. — School-based interventions for ADHD: systematic review of RCTs', u:'https://research-information.bris.ac.uk/en/publications/schoolbased-interventions-for-attention-deficithyperactivity-diso/'},
  adhdCls: {t:'Gaastra et al. (2016) Classroom interventions for off-task & disruptive behaviour in ADHD: meta-analysis (PLOS ONE)', u:'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4757442/'},
  vas:     {t:'Knight, Sartini & Spriggs (2015) Visual Activity Schedules as evidence-based practice for autism', u:'https://link.springer.com/10.1007/s10803-014-2201-z'},
  vasT:    {t:'Mouzakes & Thompson (2025) A closer look at the visual schedule part of transition interventions', u:'https://digitalcommons.law.wne.edu/casfacpubs/10'},
  slNZ:    {t:'Tāhurangi — Structured literacy approaches: what schools need to know (Nov 2025)', u:'https://newzealandcurriculum.tahurangi.education.govt.nz/structured-literacy-approaches-what-schools-need-to-know'},
  dfnz:    {t:'Dyslexia Foundation of NZ — "Structured literacy no magic bullet for neurodiverse students" (Scoop)', u:'https://www.scoop.co.nz/stories/ED2405/S00053.htm'},
  dysc:    {t:'Edutopia — Shining a light on dyscalculia', u:'https://www.edutopia.org/article/teaching-students-dyscalculia/'},
  dyscEW:  {t:'EdWeek — What dyslexia research can teach us about dyscalculia (Lynn Fuchs)', u:'https://edweek.org/teaching-learning/dyscalculia-and-dyslexia-reading-disabilities-offer-insights-for-math-support/2023/05'},
  coop:    {t:'Royal College of OTs — CO-OP for children with DCD: evidence summary (2023)', u:'https://www.rcot.co.uk/media/659/download'},
  dcdAcc:  {t:'Understood.org — Classroom accommodations for developmental coordination disorder', u:'https://www.understood.org/en/articles/at-a-glance-classroom-accommodations-for-dcd'},
  radld:   {t:'RADLD — Raising Awareness of Developmental Language Disorder (free resources)', u:'https://radld.org/'},
  dldTes:  {t:'Tes — Helping pupils with DLD (Ebbels & Marr)', u:'https://www.tes.com/magazine/teaching-learning/general/helping-pupils-developmental-language-disorder'},
  dldRev:  {t:'Whole-class oral language strategies for students with DLD: systematic review (2026)', u:'https://journals.sagepub.com/doi/full/10.1177/23969415261457433'},
  fasdcan: {t:'FASD-CAN — NZ FASD Care Action Network (support, webinars, educator course)', u:'https://www.fasd-can.org.nz/'},
  hubFasd: {t:'The Education Hub (NZ) — FASD and the classroom', u:'https://theeducationhub.org.nz/?p=57172'},
  tsAct:   {t:'Tourettes Action — Key facts for teachers (PDF)', u:'https://www.tourettes-action.org.uk/storage/downloads/1583409432_tourettes-action-key-facts-for-teachers_Feb2020.pdf'},
  tsGosh:  {t:'Great Ormond Street — Managing tics in the classroom', u:'https://www.gosh.nhs.uk/wards-and-departments/departments/clinical-specialties/psychological-and-mental-health-services-pamhs/the-tic-service/managing-tics-in-the-classroom/'},
  tsTA:    {t:'Tourette Association of America — Classroom strategies and techniques', u:'https://www.tourette.org/resource/classroom-strategies-techniques-students-tourette-syndrome/'},
  anxAcc:  {t:'Child avoidance of anxiety-provoking situations in the classroom and teacher accommodation (2021)', u:'https://cambridge.org/core/journals/journal-of-psychologists-and-counsellors-in-schools/article/child-avoidance-of-anxietyprovoking-situations-in-the-classroom-and-teacher-accommodation/FE643FEEC3CB228AE5E5A4B39FC02C4B'},
  anxCBT:  {t:'CBT for anxious youth in schools — review (PMC)', u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5538375'},
  zones1:  {t:'Romanowycz et al. — Effectiveness of the Zones of Regulation: review (UniSA)', u:'https://ojs.unisa.edu.au/index.php/tahs/article/view/1595'},
  zones2:  {t:'ASAT — Review of the Zones of Regulation program (Mason, Leaf & Gerhardt 2024)', u:'https://asatonline.org/research-treatment/research-synopses/review-of-the-zones-of-regulation-program/'},
  vests:   {t:'ASAT — Weighted vests: what the research says', u:'https://asatonline.org/for-parents/learn-more-about-specific-treatments/weighed-vests/'},
  vests2:  {t:'Hodgetts et al. (2011) Weighted vests, stereotyped behaviours and arousal in autistic children', u:'https://pubmed.ncbi.nlm.nih.gov/20839040/'},
  overlay: {t:'Tes — The myth that coloured overlays help dyslexic pupils (Jeremy Law)', u:'https://www.tes.com/news/myth-coloured-overlays-help-dyslexic-pupils'},
  overlay2:{t:'Nessy — Dyslexia and coloured overlays (summary of reviews)', u:'https://www.nessy.com/uk/teachers/further-dyslexia-information/dyslexia-and-vision'},
  fidget:  {t:'Edutopia — Do fidgets help students focus? (research round-up, 2024)', u:'https://www.edutopia.org/article/do-fidgets-help-students-focus'},
  fidget2: {t:'Graziano et al. (2020) Fidget spinners and young children with ADHD (J Atten Disord)', u:'https://pubmed.ncbi.nlm.nih.gov/29676193/'},
  fidget3: {t:'UC Davis MIND Institute — Does fidgeting help people with ADHD focus?', u:'https://health.ucdavis.edu/mind-institute/news/headlines/does-fidgeting-help-people-with-adhd-focus-/2024/10'},
  rtlb:    {t:'Ministry of Education — Resource Teachers: Learning and Behaviour (RTLB)', u:'https://www.education.govt.nz/education-professionals/schools-year-0-13/learning-support/resource-teachers-learning-and-behaviour'},
  ls:      {t:'KidsHealth NZ — Learning support when your child is at school (SENCO, LSC, RTLB, ORS)', u:'https://kidshealth.org.nz/learning-support/learning-support-when-your-child-is-at-school'},
  lsdm:    {t:'Ministry of Education — Learning Support Delivery Model', u:'https://education.govt.nz/our-work/changes-in-education/strengthening-learning-support/a-new-model-for-delivering-learning-support'},
  gifted2e:{t:'Gifted Learners (TKI) — Twice/multi-exceptional learners', u:'https://gifted.tki.org.nz/twice-multi-exceptional-learners'},
  rtlb2e:  {t:'NZCER Set — RTLB support for twice-exceptional students (Anketell & Hill 2022)', u:'https://www.nzcer.org.nz/node/72269'}
};

const BRAIN_NOTES = [

/* ---------------- START HERE ---------------- */
{id:'start', title:'Start here — how to use this Brain', type:'hub', evidence:'info', tags:['overview'],
body:`Each note is a short, practical summary for a classroom teacher. The coloured dots on the graph are:
- **Purple**: start-here notes
- **Teal**: kinds of neurodiversity
- **Green**: strategies and what helps
- **Orange**: myths and cautions
- **Gold**: New Zealand support and services

Every note has an **evidence label** so you can see at a glance how solid the research is. Click any [[neurodiversity|linked word]] to jump between notes, just like Obsidian. Use **My notes** at the bottom of each page to keep your own observations (saved on this computer only).

## Good places to begin
- [[neurodiversity]]: the big picture
- [[inclusive-teaching]]: what works for everyone, and works even better for neurodivergent learners
- [[using-add-support]]: how this app's features match the research
- [[nz-learning-support]]: who to ask for help in NZ

> This is a teacher's summary, not medical advice. Diagnosis and therapy belong with health professionals. The best source of information about a child is the child and their whānau.`, sources:[S.eef, S.tkiAll]},

{id:'neurodiversity', title:'Neurodiversity — the big picture', type:'hub', evidence:'info', tags:['overview','language'],
body:`**Neurodiversity** means the natural variation in how human brains work. A **neurodivergent** learner's brain works differently from what school systems usually expect. Common examples are [[autism]], [[adhd]], [[dyslexia]], [[dyscalculia]], [[dcd]], [[dld]], [[tourette]] and [[fasd]].

## Things worth knowing
- **Co-occurrence is the norm, not the exception.** A child with one difference often has another, e.g. autism + ADHD, ADHD + dyslexia, or Tourette + ADHD. Plan for the child, not the label.
- **Needs matter more than labels.** The EEF's evidence review suggests building a picture of each pupil's needs rather than waiting for a diagnosis. See [[learner-profile]].
- **Masking.** Some children (often girls) hold it together at school and fall apart at home. A "fine at school" report does not mean a child is coping.
- **Strengths are real.** Deep interests, pattern-spotting, creativity and honesty are common. See [[strengths-based]] and [[twice-exceptional]].
- **Behaviour is communication.** Unmet sensory, language or regulation needs often look like "naughtiness". See [[sensory]] and [[dld]].

## In te reo Māori
The NZ autism guideline uses **takiwātanga** ("in their own time and space") for autism. Autistic people are **tāngata whaitakiwātanga**.

## Where to go next
[[inclusive-teaching]] · [[nz-learning-support]] · [[partner-whanau]]`, sources:[S.hubND, S.eef, S.nzGuide, S.altog]},

{id:'inclusive-teaching', title:'Inclusive teaching — what works for everyone', type:'hub', evidence:'strong', tags:['overview','teaching'],
body:`The Education Endowment Foundation's SEND review found that pupils with additional needs **most need excellent everyday teaching**. Specialist add-ons come after that, not instead of it.

## The EEF's five recommendations (paraphrased)
1. Create a **positive, supportive environment for every pupil**, including a proactive approach to behaviour. See [[behaviour-support]].
2. **Build an ongoing, holistic understanding** of each pupil's needs, working with whānau and the pupil. See [[learner-profile]], [[partner-whanau]].
3. Make sure every pupil gets **high-quality teaching**. Five approaches stand out:
   - [[explicit-instruction]]
   - cognitive and **metacognitive strategies** (teaching how to plan, monitor and check)
   - [[explicit-instruction|scaffolding]]
   - **flexible grouping**
   - **technology** used well. See [[assistive-tech]].
4. **Add** high-quality, structured small-group or one-to-one support where needed.
5. Use **teacher aides** to supplement teaching, not replace it, so children are not separated from the teacher.

## Practical "every day" moves
- Clear routines and a visible plan for the day. See [[visual-supports]].
- Instructions in short chunks, written as well as spoken. See [[language-load]].
- Warnings before changes. See [[transitions]].
- Planned [[movement-breaks]].
- Lots of specific praise. See [[reinforcement]].`, sources:[S.eef, S.eefInc]},

{id:'using-add-support', title:'How Add Support matches the research', type:'hub', evidence:'info', tags:['app'],
body:`How each feature of this app lines up with the evidence:

| App feature | Based on | Evidence |
|---|---|---|
| Picture timetable, day and week | [[visual-supports]] | Strong (autism) |
| Visual countdown timers | [[visual-supports]], [[transitions]] | Strong as part of a package |
| Heads-up alerts ("change in 5 minutes") | [[transitions]] (antecedent-based) | Strong (autism) |
| First / Then board | [[reinforcement]] | Strong |
| Step-by-step guides | [[task-analysis]] | Strong (autism) |
| Behaviour colours + end-of-day letter | [[daily-report-card]] | Strong (ADHD) |
| To-do list with ticks | [[self-management]] | Strong (autism), good (ADHD) |
| Feelings check-in, calm breathing | [[emotional-regulation]] | Mixed: use, but watch closely |
| Messages and "I need help" buttons | [[aac]], [[anxiety]] | Good |

## Tips for getting the most from it
- **Daily report card:** keep it to **2–4 clear targets** and send the letter home **every day**. Whānau praise or rewards at home make it work much better.
- **Visual timetable:** use it **with** teaching. Point to it, refer to it, and practise checking it.
- **Warnings:** give them **every time**, not only when you remember. Predictability is the point.
- **Feelings:** respond to what's sent, but avoid letting "I'm worried" become an automatic exit from hard tasks. See [[anxiety]].`, sources:[S.ncaep, S.drcMeta, S.vas]},

/* ---------------- CONDITIONS ---------------- */
{id:'autism', title:'Autism (takiwātanga)', type:'condition', evidence:'info', tags:['autism'],
body:`Autism is a lifelong neurodevelopmental difference. It affects **social communication** and involves **focused interests, a preference for routine, and sensory differences**. Every autistic child is different ("if you've met one autistic person…").

## What you might notice
- Distress at **unexpected change**: relief teachers, assembly days, wet lunches
- Literal understanding of language; finds sarcasm and vague instructions hard ("in a minute")
- **Sensory overload** (noise, lights, smells, crowds) or seeking sensory input. See [[sensory]]
- Deep knowledge of special interests; may talk at length about them
- Prefers working alone, or needs explicit teaching of group-work "rules"
- **Meltdowns** (overwhelm, not tantrums) or **shutdowns**; often after school from masking

## What helps (NCAEP: 28 evidence-based practices)
- [[visual-supports]]: schedules, timers, written instructions
- [[transitions]]: warnings, priming, predictable routines (antecedent-based interventions)
- [[reinforcement]]: First/Then, earning preferred activities
- [[task-analysis]]: breaking skills into steps
- [[self-management]]: self-monitoring checklists
- [[social-narratives]]: preparing for new situations
- [[movement-breaks]]: exercise and movement
- Using **special interests** to motivate (e.g. maths problems about trains)
- A **quiet space** to regulate. See [[sensory]]

## Watch out
- Avoid forcing eye contact. Many autistic people listen better without it.
- Don't remove calm-down tools or breaks as a punishment.
- See [[weighted-vests]] and [[zones-of-regulation]] for popular tools with weak evidence.

**NZ:** [[nz-organisations]] · [[nz-learning-support]] · NZ Autism Guideline`, sources:[S.ncaep, S.ncaepPaper, S.afirm, S.nzGuide, S.tkiAut, S.autismnz]},

{id:'adhd', title:'ADHD', type:'condition', evidence:'info', tags:['adhd'],
body:`ADHD is a neurodevelopmental difference in **self-regulation**: attention, activity level, impulse control and often **emotions**. It is **not** caused by laziness, bad parenting or too much screen time. It shows up in three main ways:
- **mostly inattentive** (dreamy, disorganised, loses things; often missed in girls)
- **mostly hyperactive/impulsive**
- **combined**

## What you might notice
- Starts tasks but doesn't finish; forgets multi-step instructions
- Calls out, interrupts, rushes and makes careless errors
- Constant movement, or "zoned out"
- Big emotional reactions that pass quickly
- Works brilliantly on things they find interesting (hyperfocus)
- **Time-blindness**: underestimates how long things take

## What helps
- [[daily-report-card]]: one of the best-supported school interventions for ADHD
- [[behaviour-support]]: clear expectations, specific praise, quick consistent feedback
- [[self-management]]: self-monitoring and self-regulation skills
- [[reinforcement]]: frequent, immediate rewards work better than distant ones
- [[visual-supports]] and timers to make time visible
- **Chunk tasks**, check in early, and give a written checklist. See [[task-analysis]]
- Planned [[movement-breaks]] and active roles (handing out books, messenger)
- Seat near the teacher and away from doors and windows

## Watch out
- [[fidget-toys]]: mixed evidence. Some help, spinners hurt attention.
- Medication is a whānau/doctor decision. **Never share it with other students**, and don't comment on it.
- Many children with ADHD also have [[dyslexia]], [[anxiety]], [[autism]] or [[tourette]].`, sources:[S.hubAdhd, S.hubAdhdW, S.drcMeta, S.adhdSch, S.adhdCls, S.tkiAdhd, S.adhdnz]},

{id:'dyslexia', title:'Dyslexia', type:'condition', evidence:'info', tags:['literacy'],
body:`Dyslexia is a specific learning difference that mainly affects **accurate and fluent word reading and spelling**. At its core it is a **language-based (phonological) difficulty**, not a vision problem, and it has nothing to do with intelligence.

## What you might notice
- Slow, effortful reading; guesses words from the first letter or the pictures
- Spelling far below their spoken vocabulary and ideas
- Trouble remembering sound–letter patterns, the times tables or sequences (days, months)
- Avoids reading aloud; tires quickly; may act out to avoid reading
- Strong oral ideas, but written work is short

## What helps
- [[structured-literacy]]: explicit, systematic, cumulative phonics and morphology. Now part of the NZ curriculum.
- [[assistive-tech]]: text-to-speech, speech-to-text, audiobooks. Removes the reading barrier from learning content.
- Mark ideas separately from spelling; accept alternatives to writing (oral, video, diagrams)
- Pre-teach key vocabulary; give printed notes instead of copying from the board
- Extra time, and never force reading aloud in front of peers
- **Protect self-esteem.** Many dyslexic students start to believe they're "dumb".

## Watch out
- [[coloured-overlays]] are not a treatment for dyslexia.
- Structured literacy helps, but it doesn't "cure" dyslexia. Ongoing accommodations are still needed.
- Can co-occur with [[adhd]], [[dcd]] and [[dld]]. See also [[twice-exceptional]].`, sources:[S.tkiDys, S.tkiSL, S.overlay2, S.dfnz]},

{id:'dyscalculia', title:'Dyscalculia (maths learning difficulty)', type:'condition', evidence:'info', tags:['maths'],
body:`Dyscalculia is a persistent difficulty with **number sense**: understanding quantities, number relationships and calculation. It is much less researched than dyslexia, but just as real.

## What you might notice
- **Counts dots on a die** instead of seeing "4" at a glance
- Relies on finger counting long after peers have stopped
- Struggles to order numbers, skip count or estimate
- Can't remember number facts, even after lots of practice
- Gets lost in multi-step procedures; maths anxiety

## What helps
- [[explicit-instruction]] with plenty of worked examples
- Build **number sense**: number lines, part–whole, decomposition, comparing quantities
- **Concrete → pictorial → abstract**: materials first, then drawings, then symbols
- Small-group, **intensive, explicit** intervention has good research support
- Reduce working-memory load: number lines, fact charts, step cards (see [[task-analysis]])
- Address **maths anxiety**. Low-stakes practice; avoid timed public tests.

## Notes
- Often overlaps with [[dyslexia]], [[adhd]] and [[dld]] (the language of maths).
- Mad Minute–style timed tests can be very stressful. Consider personal-best goals instead.`, sources:[S.dysc, S.dyscEW, S.eef]},

{id:'dcd', title:'DCD / dyspraxia (coordination)', type:'condition', evidence:'info', tags:['motor'],
body:`Developmental Coordination Disorder (often called **dyspraxia**) affects the **planning and coordination of movement**. Everyday physical tasks take much more effort.

## What you might notice
- Messy or slow handwriting; presses too hard or too light; tires quickly
- Struggles with scissors, rulers, buttons, shoelaces, opening lunchboxes
- Bumps into things; finds PE, ball games and changing clothes hard
- Disorganised desk and bag; slow to get started
- May avoid PE or writing because it's tiring or embarrassing

## What helps
- **Reduce the writing load**: typing, speech-to-text, scribing, partly completed sheets. See [[assistive-tech]]
- Teach physical skills in **small steps** with practice. See [[task-analysis]]
- Pencil grips, sloped boards, wide-ruled paper, good chair and table height
- Extra time and a clear, uncluttered workspace; colour-coded folders
- In PE, adapt equipment (bigger balls) and focus on personal progress
- Specialist therapy: the OT approach **CO-OP** (child-chosen goals, problem-solving strategies) has strong evidence

## Notes
- Often co-occurs with [[adhd]], [[dyslexia]] and [[dld]].
- Ask the [[nz-learning-support|SENCO/RTLB]] about OT referral pathways.`, sources:[S.dcdAcc, S.coop]},

{id:'dld', title:'Developmental Language Disorder (DLD)', type:'condition', evidence:'info', tags:['language'],
body:`DLD is a lifelong difficulty **understanding and/or using spoken language**, with no known cause such as hearing loss. It is common: about **7.5% of children**, roughly **two in every class**. It's often missed or mistaken for poor behaviour, inattention or low ability.

## What you might notice
- Follows the class rather than the instructions; "doesn't listen"
- Struggles with longer instructions, new vocabulary, "why" and "how" questions
- Short or muddled sentences; hard to retell a story in order
- Word-finding pauses ("the thing… you know")
- Reading comprehension is weaker than decoding
- Frustration, withdrawal or acting out

## What helps
- [[language-load]]: short, simple instructions in the order things happen; check understanding
- **Pre-teach** topic vocabulary and revisit it often; word walls with pictures
- **Visuals and gestures** alongside speech. See [[visual-supports]]
- Allow **thinking time** before expecting an answer
- Model correct language back rather than correcting directly
- Speech-language therapy through [[nz-learning-support]]

## Notes
- Teachers often rely on online tips for DLD. A 2026 review found gaps between popular advice and peer-reviewed evidence. Stick to the basics above, and use the RADLD resources.`, sources:[S.radld, S.dldTes, S.dldRev]},

{id:'sensory', title:'Sensory processing differences', type:'condition', evidence:'mixed', tags:['sensory','autism','adhd'],
body:`Many neurodivergent children (especially **autistic** children, and many with **ADHD** or **FASD**) process sensory input differently. They may be **over-responsive** (noise hurts, labels itch) or **under-responsive** and seek input (crashing, chewing, spinning).

## What you might notice
- Covers ears, hides, or becomes distressed in assemblies, on wet days or at the end of the day
- Avoids messy play, certain foods or certain textures
- Constantly moving, touching or chewing
- Things fall apart late in the day as the sensory "bucket" overflows

## What helps (practical, low-risk)
- **Adjust the environment first**: quieter seating, less clutter, softer light, warnings before loud bells
- **Ear defenders** or headphones available, without fuss
- A **calm corner or quiet space** the student can ask to use. Teach how and when to use it
- Planned [[movement-breaks]] with "heavy work" jobs (carrying books, stacking chairs)
- Let the student tell you what helps (see [[learner-profile]]). The Add Support "Too noisy" button is for this.

## Evidence caution
- Making the environment more comfortable is sensible and low-risk.
- Specific "sensory" products and therapies have **very mixed evidence**. See [[weighted-vests]] and [[fidget-toys]].
- The NCAEP review lists **Ayres Sensory Integration®** (a specific OT therapy) as evidence-based. That is not the same as sensory toys or "sensory diets" in class.`, sources:[S.ncaep, S.vests, S.nzGuide]},

{id:'anxiety', title:'Anxiety', type:'condition', evidence:'info', tags:['wellbeing'],
body:`Anxiety disorders are the **most common mental-health difficulty in childhood**. They are also very common alongside [[autism]], [[adhd]], [[tourette]] and learning differences. Anxious children often **avoid** what they fear.

## What you might notice
- Stomach aches or toilet trips before certain lessons; school refusal
- Perfectionism; won't start in case it's wrong; erases constantly
- Frozen, silent or tearful when put on the spot
- Needs lots of reassurance; anger when routines change

## What helps
- **Predictability**: [[visual-supports]], [[transitions]], warnings about changes
- **Gentle, step-by-step bravery** instead of total avoidance. Break scary tasks into small steps, praise the attempt, then build up.
- Teach and practise calming skills **when calm** (breathing, a plan). See [[emotional-regulation]]
- Private, planned ways to ask for help (the "I need help" button)
- Work with whānau. Evidence-based treatment is **CBT**, and school-based and parent-led CBT both show benefits.

## Important caution: "accommodation"
Letting a child skip everything they fear can **keep anxiety going**. Research suggests teachers' accommodation of avoidance is linked to higher avoidance and anxiety. Aim for **support plus small steps forward**, not removal.

> If a child talks about self-harm or not wanting to be alive, follow your school's safety procedures straight away.`, sources:[S.anxAcc, S.anxCBT]},

{id:'tourette', title:'Tourette syndrome & tics', type:'condition', evidence:'info', tags:['tics'],
body:`Tourette syndrome (TS) is a neurological condition where a person has had **motor and vocal tics for over a year**. Tics are sudden, repeated movements or sounds that are **not deliberate**. They come and go, and get worse with stress, excitement or tiredness. About **1 in 100** schoolchildren are affected.

## What you might notice
- Blinking, shrugging, sniffing, throat-clearing, humming, repeating words
- Tics may get louder or more frequent in tests, transitions and exciting times
- Only around **10–15%** have swearing tics, despite the stereotype
- About **half** also have [[adhd]]; anxiety and OCD are also common

## What helps
- **Don't draw attention to tics.** Never tell the child to stop. Reminders usually make tics worse.
- Rewards and punishments **cannot** control tics, so don't use them for tics
- Agree a **discreet exit pass** for when tics build up, and a quiet place to go
- **Seating** at the side front is usually less exposed than the centre front
- Extra time and a separate room for tests if needed
- With permission from the child and whānau, help the class understand. This reduces teasing.

## Notes
- Writing and handwriting can be affected. See [[assistive-tech]].
- Treat tics that look "aimed at you" as tics, not defiance.`, sources:[S.tsAct, S.tsGosh, S.tsTA]},

{id:'fasd', title:'FASD (Fetal Alcohol Spectrum Disorder)', type:'condition', evidence:'info', tags:['fasd'],
body:`FASD is a lifelong brain-based condition caused by **alcohol exposure before birth**. Te Whatu Ora estimates **up to 3,000 NZ babies** are born with FASD each year. Diagnosis in NZ is hard to get, so many children are undiagnosed or misdiagnosed (often as ADHD or "behaviour").

## What you might notice
- **Inconsistent**: knows it today, gone tomorrow (this is not laziness or defiance)
- Difficulty with memory, cause-and-effect and learning from consequences
- Very literal; struggles with abstract ideas (time, money, maths)
- Easily overwhelmed, with **cognitive fatigue**; [[sensory]] differences
- Easily led by others; social difficulties

## What helps
- **"Try differently, not harder"**: change the environment and the task, not just the consequences
- Lots of **repetition**, routine and [[visual-supports]]; the same steps every time
- Short instructions, one at a time. See [[language-load]]
- Concrete, hands-on learning; [[task-analysis]]
- Planned **rest breaks** to manage cognitive fatigue
- Relationship first. Keep calm, low-language responses when the child is dysregulated
- Work closely with caregivers (many children live with whānau carers or in foster care)

## NZ
The TKI FASD guide and **FASD-CAN** (including a NZ educator course) are the best places to start. See [[nz-organisations]].`, sources:[S.tkiFasd, S.tkiFasdU, S.fasdcan, S.hubFasd]},

{id:'twice-exceptional', title:'Twice-exceptional (gifted + neurodivergent)', type:'condition', evidence:'info', tags:['gifted'],
body:`**Twice-exceptional (2e)** learners are gifted (or have high potential) **and** have a learning difference, such as [[dyslexia]], [[adhd]] or [[autism]]. Their strengths and difficulties can **hide each other**, so they're often seen as "average" or as a behaviour problem.

## What you might notice
- Big ideas and advanced vocabulary, but very poor written output
- Bored and disruptive with easy work, overwhelmed by organisation
- Perfectionism, anxiety, frustration ("I know it but I can't get it down")
- Large gaps between subjects or between spoken and written work

## What helps
- **Teach to the strength, support the difficulty**: offer challenge and enrichment as well as accommodations
- Let them show understanding in other ways (oral, models, digital). See [[assistive-tech]]
- Don't make access to gifted programmes depend on neat written work
- Watch wellbeing. 2e students are at higher risk of anxiety and underachievement.
- NZ research suggests specialist teachers of the gifted often recognise 2e learners better. Ask for both perspectives.`, sources:[S.gifted2e, S.hub2e, S.rtlb2e]},

/* ---------------- STRATEGIES ---------------- */
{id:'visual-supports', title:'Visual supports & schedules', type:'strategy', evidence:'strong', tags:['autism','adhd','fasd','dld'],
body:`Visual supports turn spoken, fleeting information into something **permanent the child can check**: picture timetables, timers, First/Then boards, written instructions and choice boards.

## Evidence
- **Visual supports** are one of the 28 evidence-based practices for autism (NCAEP 2020).
- Reviews of visual activity schedules rate them an evidence-based practice, **especially when used with systematic teaching** (prompting, practising and rewarding schedule use).
- A 2025 review found it is still unclear how much the **schedule part alone** improves transitions. Pair schedules with [[transitions|warnings]] and [[reinforcement]].
- Also helpful for [[adhd]] (making time visible), [[dld]], [[fasd]] and [[anxiety]].

## How to do it well
- Show the **whole day**, with the current activity clearly marked
- **Teach** the child to check it: point, say, practise
- **Update it before changes** happen, and show changes on the schedule
- Visual **timers** for "how long" (the Add Support timer discs)
- Use real photos or clear symbols that suit the child's age

**In this app:** My day, Week, timers, First/Then. See [[using-add-support]].`, sources:[S.ncaep, S.vas, S.vasT, S.afirm]},

{id:'transitions', title:'Transitions, warnings & predictability', type:'strategy', evidence:'strong', tags:['autism','anxiety','adhd'],
body:`Many neurodivergent children find **switching** between activities hard: stopping something enjoyable, moving rooms, or an unexpected change. Planning ahead prevents a lot of distress.

## Evidence
**Antecedent-based interventions** (changing what happens *before* behaviour, e.g. warnings, priming and environment changes) are an NCAEP evidence-based practice for autism.

## How to do it well
- **Warnings**: "5 minutes until we pack up", then "2 minutes" (use the Heads-up button)
- **Preview** new events: relief teacher, trip, assembly, fire drill. Show photos and run through what will happen. See [[social-narratives]]
- **Finish-later box**: a place to put unfinished work, so stopping doesn't mean losing it
- Keep **routines the same** (same order, same signals)
- A **transition object or job** (carry the register, be line leader)
- Be extra careful on **unusual days**: wet days, the end of term, sports days

**In this app:** Heads-up alerts, Note for today, timers to breaks.`, sources:[S.ncaep, S.ncaepPaper]},

{id:'reinforcement', title:'Reinforcement, praise & First/Then', type:'strategy', evidence:'strong', tags:['autism','adhd'],
body:`**Reinforcement** means following a behaviour with something the child values, so the behaviour happens more. **First/Then** (do a less-preferred task, then a preferred one) is a simple visual version.

## Evidence
- **Reinforcement** is an NCAEP evidence-based practice for autism.
- Behavioural classroom management, including praise and rewards, is well supported for [[adhd]].

## How to do it well
- Make praise **specific**: "You started straight away and wrote 3 sentences" rather than "good job"
- Aim for **many more positives than corrections**
- For ADHD, rewards need to be **immediate and frequent**. Distant rewards don't work as well.
- Let the child help choose rewards; **use special interests**
- Keep First/Then honest. Always deliver the "then".
- Gradually stretch the "first" part as success builds

## Watch out
- Never take away regulation tools (breaks, calm corner, headphones) as a consequence.
- Rewards can't control tics. See [[tourette]].`, sources:[S.ncaep, S.adhdCls]},

{id:'daily-report-card', title:'Daily report card (home–school)', type:'strategy', evidence:'strong', tags:['adhd'],
body:`A **daily report card (DRC)** rates a few specific behaviour targets during the school day and sends the result home each day. Whānau then follow up with praise or small rewards.

## Evidence
- A meta-analysis of group studies found DRCs **effectively reduce the frequency and severity of ADHD symptoms in class**.
- A large review of school-based ADHD interventions found DRCs **promising**, with moderate-to-large effects. They were also the intervention teachers **consistently rated positively**.

## How to do it well
- Choose **2–4 specific, positive targets** (e.g. "starts work within 2 minutes", "uses hands safely")
- Rate at **set points in the day**. Add Support records at morning tea, lunch and home time.
- Set achievable goals at first, then **raise the bar gradually**
- Send it home **every day**, good days and bad
- Agree the home follow-up with whānau (praise, small privileges)
- Keep the tone **encouraging**, and tomorrow is a fresh start

**In this app:** Behaviour colours and the end-of-day letter. See [[using-add-support]].`, sources:[S.drcMeta, S.adhdSch]},

{id:'behaviour-support', title:'Positive, proactive behaviour support', type:'strategy', evidence:'strong', tags:['adhd','autism','fasd'],
body:`Classroom-wide behaviour strategies help neurodivergent children **and** their classmates. A meta-analysis found classroom interventions for children with ADHD symptoms also benefited classmates' behaviour and learning.

## Core moves
- **Clear, few, positively-worded expectations**, taught and practised
- **Specific praise** far more often than corrections. See [[reinforcement]]
- **Pre-correction**: remind the child of the expectation *before* the tricky moment
- Calm, private, brief corrections; avoid public power struggles
- Ask **what is this behaviour telling me?** (escape, sensory, attention, can't do the task?) and change the cause. See [[sensory]], [[dld]], [[anxiety]]
- Plan for **meltdowns** (autism/FASD): reduce language, keep everyone safe, give space and time, and talk later when calm

## For individual plans
Combine with a [[daily-report-card]], [[self-management]] and an agreed plan with whānau. RTLB can help with a functional behaviour assessment. See [[nz-learning-support]].`, sources:[S.adhdCls, S.eef, S.ncaep]},

{id:'self-management', title:'Self-management & self-monitoring', type:'strategy', evidence:'strong', tags:['autism','adhd'],
body:`Teaching students to **monitor and record their own behaviour or progress** builds independence. Examples are ticking off tasks, rating their own focus, and checking work against a list.

## Evidence
- **Self-management** is an NCAEP evidence-based practice for autism.
- In a review of ADHD school interventions, **self-regulation** was an important ingredient in effective interventions.

## How to do it well
- Start with **one clear target** ("Did I start my work?")
- Use a simple **checklist or to-do list** they tick themselves
- Short intervals at first (every 10–15 minutes), then longer
- Check accuracy together sometimes, and praise honest self-rating
- Fade adult prompts over time

**In this app:** the To-do list. Ticks show live on your hub.`, sources:[S.ncaep, S.adhdSch]},

{id:'task-analysis', title:'Task analysis — breaking tasks into steps', type:'strategy', evidence:'strong', tags:['autism','fasd','dcd','adhd'],
body:`**Task analysis** breaks a complex skill or routine into small, ordered steps and teaches them one at a time. Examples: unpacking in the morning, starting a maths page, getting changed for PE.

## Evidence
**Task analysis** is an NCAEP evidence-based practice for autism. Step-by-step approaches are also recommended for [[fasd]], [[dcd]] and [[adhd]] (working memory).

## How to do it well
- Watch a peer do the task, and write down every step
- One action per step, in plain words, with a picture where possible
- Teach and practise. **Prompt, then fade** the prompts
- Keep the steps the **same every time**
- Praise finishing each step at first, then only the whole task

**In this app:** Step guides. Add your own in the hub, one step per line, starting with an emoji.`, sources:[S.ncaep, S.afirm]},

{id:'social-narratives', title:'Social narratives (e.g. Social Stories™)', type:'strategy', evidence:'good', tags:['autism','anxiety'],
body:`A **social narrative** is a short, personalised story that describes a situation, what usually happens, and helpful things the child can do. Examples: a trip, a relief teacher, a fire drill, joining a game.

## Evidence
**Social narratives** are an NCAEP evidence-based practice, and **Social Stories™** met criteria as a manualised intervention.

## How to do it well
- Write it **from the child's point of view**, in calm, positive language
- Mostly **describe** (what happens, why, how people feel). Only add a few "I can try…" sentences
- Use real photos of the place or people where possible
- Read it **before** the event, a few times, at a calm moment
- Keep it accurate. Don't promise things that might change.`, sources:[S.ncaep, S.afirm]},

{id:'explicit-instruction', title:'Explicit instruction & scaffolding', type:'strategy', evidence:'strong', tags:['teaching','dyslexia','dyscalculia'],
body:`**Explicit instruction** means clearly modelling and explaining, then **guided practice** with feedback, then independent practice. It is "I do, we do, you do". **Scaffolding** is the temporary support that is removed as competence grows.

## Evidence
The EEF names explicit instruction and scaffolding among its "best bets" for pupils with SEND, inside high-quality teaching for everyone. See [[inclusive-teaching]].

## How to do it well
- Small steps; check understanding often (mini whiteboards)
- **Worked examples** next to the practice questions
- Keep a model or exemplar visible while the class works
- Writing frames, sentence starters, partly completed tables
- Regular review of earlier learning (spaced practice)
- Fade scaffolds deliberately, rather than all at once

Links: [[structured-literacy]] · [[dyscalculia]] · [[task-analysis]]`, sources:[S.eef, S.eefInc]},

{id:'structured-literacy', title:'Structured literacy', type:'strategy', evidence:'strong', tags:['dyslexia','literacy','nz'],
body:`**Structured literacy** teaches the building blocks of written language **explicitly, systematically and cumulatively**:
- phonological awareness
- phonics and decoding
- spelling patterns
- morphology (word parts)
- syntax
- vocabulary and comprehension

## In New Zealand
Structured literacy approaches are now **part of the English learning area** in the Years 0–10 curriculum. Ministry PLD and resources are available, including for Years 4–6.

## Why it matters for [[dyslexia]]
The TKI guide recommends structured literacy for students with dyslexia and others who struggle with decoding, because it directly targets phonological skills, decoding and spelling.

## In Years 5–6
- Keep explicit phonics and **morphology** going for students who still struggle to decode. Don't stop at Year 3.
- Use **decodable or controlled text** for practice, plus rich texts read aloud for vocabulary and comprehension
- Use multi-sensory practice (say, write, build, check)

## A balanced view
The Dyslexia Foundation of NZ cautions that structured literacy is **not a cure** for dyslexia. Students still need accommodations such as [[assistive-tech]].`, sources:[S.slNZ, S.tkiSL, S.tkiDys, S.dfnz]},

{id:'language-load', title:'Reducing language load', type:'strategy', evidence:'good', tags:['dld','fasd','autism','adhd'],
body:`Many neurodivergent learners (especially with [[dld]], [[fasd]], [[autism]] and [[adhd]]) struggle when **too much spoken language** comes at once.

## How to do it
- Get attention first (name, then the instruction)
- **Short sentences**, in the order things happen: "Get your book. Write the date."
- Say less: key words, plus **gesture or a visual**
- Give **thinking time**. Count to 7 in your head before rephrasing.
- **Check understanding** by asking them to show you, rather than "Do you understand?"
- Put instructions in writing or pictures as well (whiteboard, task card)
- **Pre-teach** new topic words, with pictures, and revisit them

These moves are low-cost and help the whole class, especially English language learners.`, sources:[S.radld, S.dldTes, S.dldRev]},

{id:'movement-breaks', title:'Movement breaks & exercise', type:'strategy', evidence:'good', tags:['adhd','autism','sensory'],
body:`Short, planned bursts of physical activity can help children **reset attention and regulate**.

## Evidence
- **Exercise and movement** is an NCAEP evidence-based practice for autism.
- For [[adhd]], experts recommend breaking up long tasks with movement. Research also suggests small fidgety movements can support attention for some children with ADHD (see [[fidget-toys]] for the tool side).

## How to do it well
- **Plan** breaks (e.g. every 15–20 minutes of desk work) rather than waiting for things to fall apart
- Use **purposeful jobs**: deliver a note, carry books, wipe the whiteboard, set up PE gear
- Whole-class brain breaks benefit everyone
- Standing or wobble options at a desk if it doesn't distract others
- **Never** remove morning tea/lunch play as a consequence for a child who needs movement`, sources:[S.ncaep, S.fidget3, S.altog]},

{id:'emotional-regulation', title:'Teaching emotional regulation', type:'strategy', evidence:'mixed', tags:['wellbeing','autism','adhd','anxiety'],
body:`Many neurodivergent children need **explicit teaching** to notice feelings, name them, and use a strategy, often more than peers do.

## What has evidence
- **CBT-based** approaches have strong evidence for childhood [[anxiety]], including in schools.
- **Cognitive behavioural/instructional strategies** appear in the NCAEP list for autism.
- Popular packaged curricula vary. See [[zones-of-regulation]], which has inconclusive evidence.

## Practical approach
- Teach feeling words with pictures (the Add Support feelings faces)
- Practise **calming strategies when calm**: breathing, counting, a movement break, the quiet space
- Make a **personal plan**: "When I feel ___, I can ___"
- After a hard moment, **reflect later** when calm, not in the middle of it
- Notice patterns (time of day, subject, noise). The Feelings feed on your hub helps you spot them.
- Respond warmly to check-ins. Telling you is itself a regulation skill.`, sources:[S.anxCBT, S.ncaep, S.zones1]},

{id:'aac', title:'Alternative ways to communicate (AAC)', type:'strategy', evidence:'strong', tags:['autism','dld'],
body:`**Augmentative and Alternative Communication (AAC)** covers any way of communicating besides speech: pictures, symbol boards, typing, apps, gestures or cards. It includes children who **can** talk but lose words when stressed.

## Evidence
**AAC** is one of the new evidence-based practice categories in the NCAEP 2020 review. Using AAC does **not** stop children developing speech.

## In a mainstream class
- **Help / break / finished cards** or buttons for moments when talking is hard
- Allow typed or written answers instead of speaking
- Respect "situational" non-speaking (some autistic children don't talk at school but do at home)
- Keep messaging channels open (the Add Support Messages and quick buttons)

The NZ autism guideline includes whānau describing teachers wrongly assuming a non-speaking child had an intellectual disability. **Presume competence.**`, sources:[S.ncaep, S.nzGuide]},

{id:'assistive-tech', title:'Assistive technology', type:'strategy', evidence:'good', tags:['dyslexia','dcd','adhd','tourette'],
body:`Technology can remove barriers so students can **show what they know**.

## Useful options on iPads
- **Text-to-speech** (Speak Screen / Speak Selection) for reading content
- **Dictation / speech-to-text** for writing, which helps with [[dyslexia]], [[dcd]] and [[tourette]] handwriting difficulties
- **Audiobooks** to access the same novels as peers
- Word prediction and spell-check apps
- Photo of the board instead of copying it
- Timers and checklists for [[adhd]]

## Evidence & tips
- The EEF lists **technology** as one of five approaches in high-quality teaching for pupils with SEND, but how it's used matters more than the device.
- **Teach** the tool explicitly and practise it. Don't just hand it over.
- Assess the **skill you're actually testing**. If it's ideas, let them dictate.`, sources:[S.eef, S.tkiDys]},

{id:'learner-profile', title:'Learner profile & student voice', type:'strategy', evidence:'good', tags:['planning'],
body:`Ask the student, and their whānau, **what helps and what makes things hard**. Then write it down so everyone (relief teachers, teacher aides) uses it.

## A one-page profile might include
- Strengths and interests
- How I like to learn and what helps
- Things that make learning hard (noise, writing, changes)
- What I do when I need help, and what it looks like when I'm getting overwhelmed
- What helps me calm down

## Why
- The EEF recommends building an ongoing, holistic understanding of each pupil's needs together with the pupil and family.
- The TKI ADHD guide suggests asking the student what will help and considering a learner profile.

Links: [[partner-whanau]] · [[strengths-based]]`, sources:[S.eef, S.tkiAdhd]},

{id:'partner-whanau', title:'Partnering with whānau', type:'strategy', evidence:'good', tags:['planning','nz'],
body:`Whānau are the experts on their child. Strong home–school partnership is a thread through every NZ inclusive education guide.

## Practical moves
- Meet early in the year. Ask about strengths, triggers, what works at home, and the child's hopes
- Agree **how and how often** you'll communicate (the Add Support end-of-day letter is one way)
- Share **good news**, not only problems
- Some whānau have had hard experiences with schools. Listen first.
- Be careful with **confidential information** (diagnoses, medication). Don't share with other students or parents without permission.
- Plan **transitions** (new year level, new teacher) together

Links: [[daily-report-card]] · [[learner-profile]] · [[nz-learning-support]]`, sources:[S.tkiDys, S.tkiAdhd, S.eef]},

{id:'strengths-based', title:'Strengths-based approach', type:'strategy', evidence:'info', tags:['wellbeing'],
body:`Neurodivergent students hear a lot about what they find hard. Deliberately noticing and using **strengths** protects self-esteem and builds motivation.

## Ideas
- Use **special interests** as hooks for reading, writing and maths
- Give roles that use strengths (tech helper, expert talk, artist, builder)
- Celebrate effort and progress against **their own** previous best
- Offer choice in how to show learning
- Share stories of successful neurodivergent people
- At a Christian school, the Manaaki value ("serve faithfully with our gifts and talents") fits naturally: every child has gifts to use

Links: [[twice-exceptional]] · [[learner-profile]]`, sources:[S.hubND, S.gifted2e]},

/* ---------------- MYTHS & CAUTIONS ---------------- */
{id:'weighted-vests', title:'Weighted vests', type:'caution', evidence:'against', tags:['sensory','autism'],
body:`Weighted vests are often used to "calm" autistic children or children with ADHD.

## What the research says
- Systematic reviews have found **insufficient evidence** to support weighted vests for autistic children. One review of eleven studies found strong evidence **against** their use for sensory processing difficulties.
- A blinded classroom study found weighted vests **did not reduce** stereotyped behaviour or arousal in autistic children.
- Teachers and aides often *believe* they work, even when objective measures show no change.

## So what?
If a vest is already in use, **measure** whether it actually changes anything (e.g. time on task with and without it), and talk with the OT. Put your time into strategies with stronger evidence: [[visual-supports]], [[movement-breaks]], [[transitions]], and adjusting the [[sensory]] environment.`, sources:[S.vests, S.vests2]},

{id:'coloured-overlays', title:'Coloured overlays & tinted lenses', type:'caution', evidence:'weak', tags:['dyslexia'],
body:`Coloured overlays are widely used for [[dyslexia]], but dyslexia is a **language-based, not a visual** difficulty.

## What the research says
- Most systematic reviews conclude there is **insufficient good-quality evidence** that coloured overlays or lenses improve reading for children with reading difficulties.
- Large studies found **no link** between "visual stress" and dyslexia.
- Some children may have a separate visual discomfort and like an overlay. If it helps them feel comfortable it does little harm, **but it must never replace** proper reading teaching.

## So what?
Put your energy into [[structured-literacy]], [[assistive-tech]] and accommodations. If a child complains of headaches or blurry text, suggest an **eye check** with an optometrist.`, sources:[S.overlay, S.overlay2]},

{id:'fidget-toys', title:'Fidget toys', type:'caution', evidence:'mixed', tags:['adhd','sensory'],
body:`Fidgets are sold as a universal focus tool. The research is more mixed.

## What the research says
- In a classroom study of young children with ADHD, **fidget spinners were linked to poorer attention**.
- A study using the Fidget Cube found **no improvement** for students with attention difficulties.
- On the other hand, **natural fidgeting** (small movements like foot tapping) has been linked with **better** attention in children with ADHD.

## So what?
- Prefer **quiet, low-attention** fidgets (stress ball, putty, a textured strip under the desk) over visual ones like spinners
- Teach "**tools, not toys**" rules and check whether work output actually improves
- Allow natural movement (standing, wiggle seat) and planned [[movement-breaks]]
- Fidgets may help some children with [[tourette]] or [[anxiety]]. Judge each child individually.`, sources:[S.fidget, S.fidget2, S.fidget3]},

{id:'zones-of-regulation', title:'Zones of Regulation', type:'caution', evidence:'mixed', tags:['wellbeing'],
body:`The Zones of Regulation is a very popular curriculum that uses four colours to help children identify feelings and choose strategies.

## What the research says
- Independent reviews (2021, 2024) found **limited, low-quality research**, and called the current evidence **inconclusive**.
- The publisher reports positive results, and more studies are underway.

## So what?
It can still be a **useful shared language**, but:
- Use it alongside approaches with stronger evidence (CBT-informed strategies, [[reinforcement]], [[visual-supports]]). See [[emotional-regulation]]
- **Monitor** whether it actually helps your student (e.g. fewer meltdowns, more check-ins)
- Avoid treating any zone (e.g. "red") as "bad". All feelings are OK; it's what we do with them that matters.
- Note: Add Support uses green/orange/red for **behaviour**, not feelings. Keep the two separate for your student.`, sources:[S.zones1, S.zones2]},

/* ---------------- NZ SUPPORT ---------------- */
{id:'nz-learning-support', title:'Getting help in NZ schools', type:'nz', evidence:'info', tags:['nz'],
body:`## Who to talk to (usually in this order)
1. **SENCO or Learning Support Coordinator (LSC)** in your school. Start here: they know the processes and funding.
2. **RTLB (Resource Teachers: Learning and Behaviour)**: specialist teachers who work alongside schools on learning, wellbeing and behaviour, for individuals, groups or whole classes. Requests usually go through your SENCO/LSC.
3. **Ministry of Education Learning Support**: specialists such as psychologists, speech-language therapists and behaviour support. They can help with funding applications such as **ORS** (Ongoing Resourcing Scheme) for high needs.
4. **Health**: GP or paediatrician for assessment/diagnosis (ADHD, autism, FASD); OT and physio through health services.

## Tips
- Keep **notes and examples** (the Add Support behaviour log and feelings feed help) to bring to meetings
- Involve whānau at every step. See [[partner-whanau]]
- You don't need a diagnosis to start supporting a child. See [[inclusive-teaching]]

Links: [[nz-organisations]] · [[tki-guides]]`, sources:[S.ls, S.rtlb, S.lsdm]},

{id:'nz-organisations', title:'NZ organisations & where to learn more', type:'nz', evidence:'info', tags:['nz','links'],
body:`## Autism
- **Autism New Zealand**: support, training, and the "Tilting the Seesaw" programme for school teams
- **Altogether Autism**: free information service and articles for educators
- **NZ Autism Guideline: He Waka Huia Takiwātanga Rau**: NZ's evidence-based "living" guideline (Whaikaha)
- **AFIRM**: free online modules on each autism evidence-based practice (international)

## ADHD
- **ADHD New Zealand**
- **SPELD NZ**: specific learning disabilities, including ADHD
- **The Education Hub**: free NZ research summaries for teachers

## Dyslexia & literacy
- **TKI Dyslexia and learning** guide
- **SPELD NZ**

## Language
- **RADLD**: free DLD awareness resources and videos

## FASD
- **FASD-CAN**: NZ support network with webinars and an educator course
- **TKI FASD and learning** guide

## Tics
- **Tourettes Action** (UK) and **Tourette Association of America** both have teacher guides

## Gifted / 2e
- **Gifted Learners (TKI)**: twice-exceptional learners

Links: [[tki-guides]] · [[nz-learning-support]]`, sources:[S.autismnz, S.altog, S.nzGuide, S.afirm, S.adhdnz, S.speld, S.hubAdhd, S.radld, S.fasdcan, S.tsAct, S.gifted2e]},

{id:'tki-guides', title:'TKI Inclusive Education guides', type:'nz', evidence:'info', tags:['nz','links'],
body:`The Ministry's **Inclusive Education** website has free, practical guides written for NZ teachers, with strategies, videos and printable PDFs.

## Most useful for you
- **Autism and learning**: updated guide for autistic learners / tāngata whaitakiwātanga
- **ADHD and learning**: includes learner profiles and classroom strategies
- **Dyslexia and learning**: structured literacy, phonics, multi-sensory approaches
- **Fetal alcohol spectrum disorder and learning**
- **Behaviour and learning**
- Plus guides on sensory, physical, health and other needs

Each guide has an "Organisations, programmes and resources" page with NZ contacts.

Links: [[autism]] · [[adhd]] · [[dyslexia]] · [[fasd]] · [[nz-organisations]]`, sources:[S.tkiAll, S.tkiAut, S.tkiAdhd, S.tkiDys, S.tkiFasd]}
];

/* ============================================================
   Brain UI — graph + note reader (used by index.html)
   ============================================================ */
const BR = { sel:'start', q:'', types:new Set(Object.keys(BRAIN_TYPES)), nodes:null, edges:null,
             hover:null, drag:null, raf:0, alpha:0, cv:null, hist:[] };
const brainById = Object.fromEntries(BRAIN_NOTES.map(n=>[n.id,n]));

function brainLinks(n){ const out=new Set(); (n.body.match(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g)||[]).forEach(m=>{ const id=m.slice(2).split(/[|\]]/)[0]; if(brainById[id]&&id!==n.id) out.add(id); }); return [...out]; }
function brainBacklinks(id){ return BRAIN_NOTES.filter(n=>n.id!==id && brainLinks(n).includes(id)); }
function brainMyNotes(){ return store.get('as_brain_notes',{}) || {}; }

function brainInline(s){
  s = esc(s);
  s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,id,txt)=>{ const n=brainById[id]; if(!n) return txt||id; return `<a class="wl" data-id="${id}">${txt||n.title.split(' — ')[0].split(' (')[0]}</a>`; });
  s = s.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>');
  return s;
}
function brainMD(md){
  const L = md.split('\n'); let h='', i=0;
  while(i<L.length){
    const l=L[i];
    if(/^## /.test(l)){ h+=`<h4>${brainInline(l.slice(3))}</h4>`; i++; continue; }
    if(/^> /.test(l)){ let b=[]; while(i<L.length&&/^> /.test(L[i])) b.push(L[i++].slice(2)); h+=`<blockquote>${brainInline(b.join(' '))}</blockquote>`; continue; }
    if(/^\|/.test(l)){ let rows=[]; while(i<L.length&&/^\|/.test(L[i])) rows.push(L[i++]); rows=rows.filter(r=>!/^\|[-| ]+\|$/.test(r));
      const cells=r=>r.replace(/^\||\|$/g,'').split('|').map(c=>brainInline(c.trim()));
      h+=`<table><tr>${cells(rows[0]).map(c=>`<th>${c}</th>`).join('')}</tr>${rows.slice(1).map(r=>`<tr>${cells(r).map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`; continue; }
    if(/^- /.test(l)){ let b=[]; while(i<L.length&&/^\s*- /.test(L[i])) b.push(L[i++].replace(/^\s*- /,'')); h+=`<ul>${b.map(x=>`<li>${brainInline(x)}</li>`).join('')}</ul>`; continue; }
    if(/^\d+\. /.test(l)){ let b=[]; while(i<L.length&&(/^\d+\. /.test(L[i])||/^\s+- /.test(L[i]))){ if(/^\s+- /.test(L[i])&&b.length) b[b.length-1]+='\n'+L[i].trim().slice(2); else b.push(L[i].replace(/^\d+\. /,'')); i++; }
      h+=`<ol>${b.map(x=>{ const [a,...sub]=x.split('\n'); return `<li>${brainInline(a)}${sub.length?`<ul>${sub.map(s=>`<li>${brainInline(s)}</li>`).join('')}</ul>`:''}</li>`; }).join('')}</ol>`; continue; }
    if(l.trim()===''){ i++; continue; }
    let p=[]; while(i<L.length&&L[i].trim()!==''&&!/^(## |> |\||- |\d+\. )/.test(L[i])) p.push(L[i++]);
    h+=`<p>${brainInline(p.join(' '))}</p>`;
  }
  return h;
}

function renderBrain(){
  const pane=$('p-brain');
  if(!pane.dataset.built){
    pane.dataset.built='1';
    pane.innerHTML = `
      <div class="card brbar">
        <input id="brQ" placeholder="🔍 Search notes (e.g. transitions, dyslexia, timers)…" oninput="BR.q=this.value;brainList();brainDrawSoon()">
        <div class="brchips" id="brChips"></div>
      </div>
      <div class="brgrid">
        <div class="card brgraphcard">
          <canvas id="brCv"></canvas>
          <div class="brhint">Drag dots to rearrange · click to open · bigger dot = more links</div>
          <div class="brlist" id="brList"></div>
        </div>
        <div class="card brnote" id="brNote"></div>
      </div>`;
    $('brNote').addEventListener('click',e=>{ const a=e.target.closest('.wl'); if(a){ e.preventDefault(); brainOpen(a.dataset.id); } });
    $('brList').addEventListener('click',e=>{ const a=e.target.closest('[data-id]'); if(a) brainOpen(a.dataset.id); });
    brainInitGraph();
  }
  brainChips(); brainList(); if(BR.shown!==BR.sel) brainShow(); brainResize();
}
function brainChips(){
  $('brChips').innerHTML = Object.entries(BRAIN_TYPES).map(([k,v])=>`<button class="brchip ${BR.types.has(k)?'on':''}" data-k="${k}" onclick="brainToggle('${k}')"><i style="background:${v.colour}"></i>${v.label}</button>`).join('')
    + `<span class="brkey">${['strong','good','mixed','against'].map(k=>`<span><i style="background:${BRAIN_EVIDENCE[k].colour}"></i>${BRAIN_EVIDENCE[k].label.replace(' evidence','').replace('Evidence does not support','Not supported')}</span>`).join('')}</span>`;
}
function brainToggle(k){ if(BR.types.has(k)&&BR.types.size>1) BR.types.delete(k); else BR.types.add(k); brainChips(); brainList(); brainDrawSoon(); }
function brainMatch(n){
  if(!BR.types.has(n.type)) return false;
  const q=BR.q.trim().toLowerCase(); if(!q) return true;
  return (n.title+' '+n.tags.join(' ')+' '+n.body).toLowerCase().includes(q);
}
function brainList(){
  const groups = Object.keys(BRAIN_TYPES).map(t=>({t,ns:BRAIN_NOTES.filter(n=>n.type===t&&brainMatch(n))})).filter(g=>g.ns.length);
  $('brList').innerHTML = groups.length ? groups.map(g=>`<div class="brg"><div class="brgh"><i style="background:${BRAIN_TYPES[g.t].colour}"></i>${BRAIN_TYPES[g.t].label}</div>${g.ns.map(n=>`<button data-id="${n.id}" class="${n.id===BR.sel?'on':''}">${esc(n.title)}</button>`).join('')}</div>`).join('') : '<p class="muted">No notes match.</p>';
}
function brainOpen(id){ if(!brainById[id]) return; if(BR.sel!==id) BR.hist.push(BR.sel); BR.sel=id; brainShow(); brainList(); brainDrawSoon(); $('brNote').scrollTop=0; }
function brainBack(){ const id=BR.hist.pop(); if(id){ BR.sel=id; brainShow(); brainList(); brainDrawSoon(); } }
function brainShow(){
  BR.shown=BR.sel; const n=brainById[BR.sel]; const ty=BRAIN_TYPES[n.type], ev=BRAIN_EVIDENCE[n.evidence];
  const back=brainBacklinks(n.id), my=brainMyNotes()[n.id]||'';
  $('brNote').innerHTML = `
    <div class="brtop">${BR.hist.length?`<button class="btn s" onclick="brainBack()">← Back</button>`:''}<span class="brtype" style="background:${ty.colour}">${ty.label}</span><span class="brev" style="border-color:${ev.colour};color:${ev.colour}"><i style="background:${ev.colour}"></i>${ev.label}</span></div>
    <h2>${esc(n.title)}</h2>
    <div class="brbody">${brainMD(n.body)}</div>
    ${back.length?`<h4 class="brsec">🔗 Linked from</h4><div class="brback">${back.map(b=>`<a class="wl" data-id="${b.id}">${esc(b.title)}</a>`).join('')}</div>`:''}
    ${n.sources.length?`<h4 class="brsec">📚 Sources & further reading</h4><ol class="brsrc">${n.sources.map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a></li>`).join('')}</ol>`:''}
    <h4 class="brsec">✏️ My notes <span class="muted" style="font-weight:400;font-size:12px">saved on this computer</span></h4>
    <textarea id="brMy" rows="3" placeholder="Your own observations about this for your student…" oninput="brainSaveMy(this.value)">${esc(my)}</textarea>
    <p class="muted brdisc">Teacher summary only, not medical advice. Updated December 2026.</p>`;
}
function brainSaveMy(v){ const m=brainMyNotes(); if(v.trim()) m[BR.sel]=v; else delete m[BR.sel]; store.set('as_brain_notes',m); }

/* ---------- force-directed graph ---------- */
function brainInitGraph(){
  const cv=$('brCv'); BR.cv=cv;
  BR.nodes = BRAIN_NOTES.map((n,i)=>{ const a=i/BRAIN_NOTES.length*Math.PI*2; return {id:n.id, n, x:Math.cos(a)*200, y:Math.sin(a)*200, vx:0, vy:0, deg:0}; });
  const idx=Object.fromEntries(BR.nodes.map((d,i)=>[d.id,i])); const seen=new Set(); BR.edges=[];
  BRAIN_NOTES.forEach(n=>brainLinks(n).forEach(t=>{ const k=[n.id,t].sort().join('~'); if(seen.has(k)) return; seen.add(k); BR.edges.push([idx[n.id],idx[t]]); BR.nodes[idx[n.id]].deg++; BR.nodes[idx[t]].deg++; }));
  BR.nodes.forEach(d=>d.r=5+Math.sqrt(d.deg)*2.2);
  for(let i=0;i<250;i++) brainTick(1-i/250);
  const pt=e=>{ const r=cv.getBoundingClientRect(); return brainToWorld(e.clientX-r.left,e.clientY-r.top); };
  const hit=p=>{ let best=null,bd=1e9; BR.nodes.forEach(d=>{ if(!brainVisible(d)) return; const dd=Math.hypot(d.x-p.x,d.y-p.y); if(dd<d.r/BR.k+8/BR.k&&dd<bd){bd=dd;best=d;} }); return best; };
  cv.addEventListener('pointerdown',e=>{ const d=hit(pt(e)); if(d){ BR.drag={d,moved:false}; cv.setPointerCapture(e.pointerId); } });
  cv.addEventListener('pointermove',e=>{ const p=pt(e);
    if(BR.drag){ BR.drag.d.x=p.x; BR.drag.d.y=p.y; BR.drag.d.vx=BR.drag.d.vy=0; BR.drag.moved=true; BR.alpha=Math.max(BR.alpha,.3); brainRun(); return; }
    const d=hit(p); if(d!==BR.hover){ BR.hover=d; cv.style.cursor=d?'pointer':'default'; brainDrawSoon(); } });
  cv.addEventListener('pointerup',e=>{ if(BR.drag){ const {d,moved}=BR.drag; BR.drag=null; if(!moved) brainOpen(d.id); } });
  cv.addEventListener('pointerleave',()=>{ if(BR.hover){ BR.hover=null; brainDrawSoon(); } });
  window.addEventListener('resize',brainResize);
}
function brainVisible(d){ return brainMatch(d.n); }
function brainTick(a){
  const N=BR.nodes;
  for(let i=0;i<N.length;i++) for(let j=i+1;j<N.length;j++){ const p=N[i],q=N[j]; let dx=q.x-p.x,dy=q.y-p.y,d2=dx*dx+dy*dy||1; const f=4200/d2*a; const d=Math.sqrt(d2); dx/=d; dy/=d; p.vx-=dx*f; p.vy-=dy*f; q.vx+=dx*f; q.vy+=dy*f; }
  BR.edges.forEach(([i,j])=>{ const p=N[i],q=N[j]; const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1; const f=(d-120)*0.02*a; p.vx+=dx/d*f; p.vy+=dy/d*f; q.vx-=dx/d*f; q.vy-=dy/d*f; });
  N.forEach(d=>{ d.vx-=d.x*0.004*a; d.vy-=d.y*0.004*a; if(BR.drag&&BR.drag.d===d) return; d.vx*=0.6; d.vy*=0.6; d.x+=d.vx; d.y+=d.vy; });
}
function brainRun(){ if(BR.raf) return; const step=()=>{ brainTick(BR.alpha); BR.alpha*=0.96; brainDraw(); if(BR.alpha>0.01||BR.drag) BR.raf=requestAnimationFrame(step); else BR.raf=0; }; BR.raf=requestAnimationFrame(step); }
function brainDrawSoon(){ if(!BR.raf) requestAnimationFrame(brainDraw); }
function brainResize(){
  const cv=BR.cv; if(!cv||!cv.offsetParent) return;
  const w=cv.clientWidth, h=cv.clientHeight, dpr=window.devicePixelRatio||1;
  cv.width=w*dpr; cv.height=h*dpr; BR.w=w; BR.h=h; BR.dpr=dpr; brainDraw();
}
function brainToWorld(x,y){ return {x:(x-BR.w/2)/BR.k+BR.cx, y:(y-BR.h/2)/BR.k+BR.cy}; }
function brainDraw(){
  const cv=BR.cv; if(!cv||!BR.w) return; const ctx=cv.getContext('2d');
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9; BR.nodes.forEach(d=>{ x0=Math.min(x0,d.x);x1=Math.max(x1,d.x);y0=Math.min(y0,d.y);y1=Math.max(y1,d.y); });
  if(!BR.drag){ BR.k=Math.min(BR.w/(x1-x0+140), BR.h/(y1-y0+70), 1.6); BR.cx=(x0+x1)/2; BR.cy=(y0+y1)/2; }
  ctx.setTransform(BR.dpr,0,0,BR.dpr,0,0); ctx.clearRect(0,0,BR.w,BR.h);
  ctx.translate(BR.w/2,BR.h/2); ctx.scale(BR.k,BR.k); ctx.translate(-BR.cx,-BR.cy);
  const focus=BR.hover||BR.nodes.find(d=>d.id===BR.sel); const nb=new Set([focus.id]);
  BR.edges.forEach(([i,j])=>{ const a=BR.nodes[i],b=BR.nodes[j]; if(a===focus) nb.add(b.id); if(b===focus) nb.add(a.id); });
  const searching = BR.q.trim()!=='';
  BR.edges.forEach(([i,j])=>{ const a=BR.nodes[i],b=BR.nodes[j]; if(!brainVisible(a)||!brainVisible(b)) return;
    const on=a===focus||b===focus; ctx.strokeStyle=on?'rgba(78,143,147,.85)':'rgba(35,49,63,.10)'; ctx.lineWidth=(on?2:1)/BR.k*1.2;
    ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); });
  BR.nodes.forEach(d=>{ if(!brainVisible(d)) return; const near=nb.has(d.id), sel=d.id===BR.sel;
    ctx.globalAlpha = (near||searching) ? 1 : .35;
    ctx.beginPath(); ctx.arc(d.x,d.y,d.r/BR.k*1.1,0,Math.PI*2); ctx.fillStyle=BRAIN_TYPES[d.n.type].colour; ctx.fill();
    if(sel){ ctx.lineWidth=3/BR.k; ctx.strokeStyle='#23313F'; ctx.stroke(); }
    const big = near || (searching && !BR.hover);
    if(big){ ctx.font=`${(sel?13:11.5)/BR.k}px Lexend, system-ui, sans-serif`; ctx.textAlign='center'; ctx.fillStyle='#23313F';
      const t=d.n.title.split(' — ')[0].split(' (')[0].replace(/ & .*/,m=>m.length>18?'':m); const ty=d.y+d.r/BR.k*1.1+13/BR.k; ctx.lineWidth=4/BR.k; ctx.strokeStyle='rgba(251,249,244,.92)'; ctx.lineJoin='round'; ctx.strokeText(t,d.x,ty); ctx.fillText(t, d.x, ty); }
  });
  ctx.globalAlpha=1;
}
