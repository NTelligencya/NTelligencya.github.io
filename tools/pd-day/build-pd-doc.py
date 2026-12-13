#!/usr/bin/env python3
"""Build the PD Day page at /cdu-ict-pd-day/: plain HTML, no scroll effects,
three themes on one page (competency conversations; the Cowork cabling workflow;
what students should be learning), every skill file and email shown in full. The copy lives here; the skill texts
live in ./skills/ (verbatim copies from SD's vault and the Codex skill). Run
from anywhere: python3 tools/pd-day/build-pd-doc.py. It overwrites index.html."""
import html, os

HERE = os.path.dirname(os.path.abspath(__file__))
SK = os.path.join(HERE, 'skills')
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'cdu-ict-pd-day', 'index.html'))

def skill(fname, path_label, note):
    txt = open(os.path.join(SK, fname)).read().rstrip('\n')
    # drop the Obsidian image embed line in the mapping skill; the screenshot is shown beside it
    txt = '\n'.join(l for l in txt.split('\n') if not l.startswith('![['))
    lines = txt.count('\n') + 1
    return f'''<div class="skillfile" data-skillfile>
  <div class="skillfile__bar">
    <span class="skillfile__path">{html.escape(path_label)}</span>
    <span class="skillfile__meta">{lines} lines</span>
    <button type="button" class="skillfile__btn" data-expand hidden>Show the whole file</button>
  </div>
  <pre class="skillfile__pre" tabindex="0"><code>{html.escape(txt)}</code></pre>
  <p class="skillfile__note">{note}</p>
</div>'''

TREE = '''Mapping workspace/                                   set up once; one place for every unit
├─ CLAUDE.md                                         the brief; Cowork reads it first, every run
├─ 1. TAFE How to map assessments/                   the four ASQA and TAE reference PDFs
├─ 2. TAFE Templates/                                CDU's Word templates: Matrix v7, AT v2.1, Assessor Guide v7,
│                                                    Student Unit Guide v6, Assessment Summary v5
├─ 3. TAFE Mapping Claude Skills and files/          the four Cowork skills, as documents
├─ 4. Example CTCBL322 Mapping/                      the finished model unit; read only
└─ 5. CURRENT MAPPING PROJECT- Open_cablers advanced skill set/   the live project
   ├─ Open Cablers About the skill set/              ICTSS00086 course structure and PDFs
   ├─ Open Cablers Business_case_contextualisation/  the business case every unit draws on
   ├─ Open Cablers Compliance and regulatory library/ the current regulatory set; superseded kept apart
   ├─ SME To Do - Open Cabler Advanced Skill Set.md   the handover list
   └─ Open Cablers Units/                            one folder per unit
      └─ ICTCBL303/                                  the only new folder per unit
         ├─ Unit download from the National Training Register/
         │  ├─ ICTCBL303_Complete_R2.pdf             the one input: the unit
         │  └─ ICTCBL303_AssessmentRequirements_R2.pdf   and its assessment requirements
         ├─ ICTCBL303_Research_and_NT_Context_20260823.md   written before any skill runs
         ├─ CLAUDE.md                                the unit-level brief and status
         ├─ Mapping outputs/                         phases 1 to 3 write here
         │  └─ Populated Word templates/             phase 4 writes here
         └─ Student workbook (Brambling)/            the workbook pages and diagram lists'''

UNIT_TREE = '''ICTCBL303/
├─ Unit download from the National Training Register/
│  ├─ ICTCBL303_Complete_R2.pdf
│  └─ ICTCBL303_AssessmentRequirements_R2.pdf
├─ ICTCBL303_Research_and_NT_Context_20260823.md              written before any skill runs
├─ ICTCBL303 - Unit overview.md
├─ CLAUDE.md                                                  the unit-level brief and status
├─ Mapping outputs/
│  ├─ ICTCBL303_AssessmentMappingMatrix_v1_20260823.md        phase 1
│  ├─ ICTCBL303_MappingBuildReport_v1_20260823.md             phase 1
│  ├─ ICTCBL303_AT1_Questioning_v1_20260823.md                phase 2
│  ├─ ICTCBL303_AT2_DirectObservation_v1_20260823.md          phase 2
│  ├─ ICTCBL303_AT3_Portfolio_v1_20260823.md                  phase 2
│  ├─ ICTCBL303_ToolBuildReport_v1_20260823.md                phase 2
│  ├─ ICTCBL303_PreValidation_Findings_20260823.md            phase 3
│  ├─ ICTCBL303_AssessmentMappingMatrix_v2_20260830.md        phase 1 again, once the workbook existed
│  └─ Populated Word templates/
│     ├─ ICTCBL303_AssessmentMappingMatrix_v1_20260823.docx   phase 4
│     ├─ ICTCBL303_StudentUnitGuide_v1_20260823.docx          phase 4
│     ├─ ICTCBL303_AssessorGuide_v1_20260823.docx             phase 4
│     ├─ ICTCBL303_AT1_Questioning_v1_20260823.docx           phase 4
│     ├─ ICTCBL303_AT2_DirectObservation_v1_20260823.docx     phase 4
│     ├─ ICTCBL303_AT3_Portfolio_v1_20260823.docx             phase 4
│     └─ ICTCBL303_AssessmentMappingMatrix_v2_20260830.docx   phase 4
└─ Student workbook (Brambling)/
   ├─ ICTCBL303_Workbook_00_Unit_Overview.md
   ├─ ICTCBL303_Workbook_Element1_PrepareToInstallAndTerminate.md
   ├─ ICTCBL303_Workbook_Element1_DiagramRecommendations.md   read by phase 5
   ├─ ICTCBL303_Workbook_Element2_InstallTerminateAndTest.md
   ├─ ICTCBL303_Workbook_Element2_DiagramRecommendations.md
   ├─ ICTCBL303_Workbook_Element3_RemoveTerminationWaste.md
   ├─ ICTCBL303_Workbook_Element3_DiagramRecommendations.md
   ├─ ICTCBL303_Workbook_Element4_DocumentInstallation.md
   └─ ICTCBL303_Workbook_Element4_DiagramRecommendations.md'''

CTREE = '''<ul class="ctree" aria-label="The mapping workspace and the ICTCBL303 unit folder">
<li><span class="d">Mapping workspace/</span></li>
<li><span class="b">├─ </span><span class="s">CLAUDE.md</span><span class="t">                                        the brief, read first every time</span></li>
<li><span class="b">├─ </span><span class="s">Business_case_Open_Cabler_FINAL.md</span><span class="t">               cohort and NT context</span></li>
<li><span class="b">├─ </span><span class="s">ASQA how-to-map reference docs/</span><span class="t">                  four PDFs</span></li>
<li><span class="b">├─ </span><span class="s">Skills/</span><span class="t">                                          the four Cowork skills</span></li>
<li><span class="b">└─ </span><span class="d">ICTCBL303/</span><span class="t">                                       Install and terminate coaxial cable</span></li>
<li><span class="b">   ├─ </span><span class="d">Unit download from the National Training Register/</span></li>
<li><span class="b">   │  ├─ </span><span class="i">ICTCBL303_Complete_R2.pdf</span></li>
<li><span class="b">   │  └─ </span><span class="i">ICTCBL303_AssessmentRequirements_R2.pdf</span></li>
<li><span class="b">   ├─ </span><span class="s">ICTCBL303_Research_and_NT_Context_20260823.md</span><span class="t">             read before any skill runs</span></li>
<li><span class="b">   ├─ </span><span class="s">CLAUDE.md</span><span class="t">                                     the unit-level brief and status</span></li>
<li><span class="b">   ├─ </span><span class="d">Mapping outputs/</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_AssessmentMappingMatrix_v1_20260823.md</span><span class="t">       phase 1</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_MappingBuildReport_v1_20260823.md</span><span class="t">            phase 1</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_AT1_Questioning_v1_20260823.md</span><span class="t">               phase 2</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_AT2_DirectObservation_v1_20260823.md</span><span class="t">         phase 2</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_AT3_Portfolio_v1_20260823.md</span><span class="t">                 phase 2</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_ToolBuildReport_v1_20260823.md</span><span class="t">               phase 2</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_PreValidation_Findings_20260823.md</span><span class="t">           phase 3</span></li>
<li><span class="b">   │  ├─ </span><span class="o">ICTCBL303_AssessmentMappingMatrix_v2_20260830.md</span><span class="t">       phase 1, reissued 30 Aug</span></li>
<li><span class="b">   │  └─ </span><span class="d">Populated Word templates/</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_AssessmentMappingMatrix_v1_20260823.docx</span><span class="t">  phase 4</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_StudentUnitGuide_v1_20260823.docx</span><span class="t">         phase 4</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_AssessorGuide_v1_20260823.docx</span><span class="t">            phase 4</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_AT1_Questioning_v1_20260823.docx</span><span class="t">          phase 4</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_AT2_DirectObservation_v1_20260823.docx</span><span class="t">    phase 4</span></li>
<li><span class="b">   │     ├─ </span><span class="o">ICTCBL303_AT3_Portfolio_v1_20260823.docx</span><span class="t">            phase 4</span></li>
<li><span class="b">   │     └─ </span><span class="o">ICTCBL303_AssessmentMappingMatrix_v2_20260830.docx</span><span class="t">  phase 4</span></li>
<li><span class="b">   └─ </span><span class="d">Student workbook (Brambling)/</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_00_Unit_Overview.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element1_PrepareToInstallAndTerminate.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element1_DiagramRecommendations.md</span><span class="t">  read by phase 5</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element2_InstallTerminateAndTest.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element2_DiagramRecommendations.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element3_RemoveTerminationWaste.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element3_DiagramRecommendations.md</span></li>
<li><span class="b">      ├─ </span><span class="o">ICTCBL303_Workbook_Element4_DocumentInstallation.md</span></li>
<li><span class="b">      └─ </span><span class="o">ICTCBL303_Workbook_Element4_DiagramRecommendations.md</span></li>
</ul>
<ul class="legend" aria-label="Key"><li class="s">Set up once</li><li class="i">The one input per unit</li><li class="o">Written by the pipeline</li></ul>'''

XML_ROW = open(os.path.join(HERE, 'elements-row.xml')).read().rstrip('\n')
MD_ROWS = """| **Mandatory Unit Requirements** | **Student Resource Reference** | **Assessment 1** **Knowledge Quiz** | **Assessment 2** **Direct Observation** | **Assessment 3** **Portfolio** |
|---|---|---|---|---|
| **Elements** | - | - | - | - |
| Element 1: Prepare for installation of optical fibre cable | Workbook Element 1 | - | AT2 Obs Item 1-8 | - |
| Performance Criteria **1.1** Access site according to enterprise procedures | Workbook Element 1, section 1.1 | - | AT2 Obs Item 1 | - |"""


# ---------------------------------------------------------------------------
# Themes one and three (added 30 November 2026). Theme two is the original
# Cowork procedure further down. These blocks are plain strings, not f-strings,
# so braces need no doubling. Email texts live in ./emails/ and are shown in full.
EM = os.path.join(HERE, 'emails')

def email(fname, label, note):
    # one copyable email: a bar with a Copy button, the text, and a note underneath
    txt = open(os.path.join(EM, fname)).read().rstrip('\n')
    return f'''<div class="skillfile emailfile" data-skillfile data-copyable>
  <div class="skillfile__bar">
    <span class="skillfile__path">{html.escape(label)}</span>
    <button type="button" class="skillfile__btn" data-copy>Copy the email</button>
    <button type="button" class="skillfile__btn" data-expand hidden>Show the whole file</button>
  </div>
  <pre class="skillfile__pre emailfile__pre" tabindex="0"><code>{html.escape(txt)}</code></pre>
  <p class="skillfile__note">{note}</p>
</div>'''

def video(vid, title):
    # privacy-enhanced YouTube embed, the same host the other course pages use
    return f'''<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/{vid}" title="{html.escape(title)}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>'''

TOC = '''<nav class="toc" id="contents" aria-label="Contents">
  <p class="toc__h">Contents</p>
  <p class="toc__theme"><a href="#theme-conversations">Students, AI and the competency conversation</a></p>
  <ol class="toc__list">
    <li><a href="#cc-video">Video: I'm an AI</a></li>
    <li><a href="#cc-position">Detection tools are not a teaching approach</a></li>
    <li><a href="#cc-evidence">What the submissions show</a></li>
    <li><a href="#cc-steps">The conversation, step by step</a></li>
    <li><a href="#cc-emails">Three emails to copy</a></li>
    <li><a href="#cc-more">Further material</a></li>
  </ol>
  <p class="toc__theme"><a href="#theme-cabling">The cabling course and agent skills</a></p>
  <ol class="toc__list">
    <li><a href="#before">Before you start</a></li>
    <li><a href="#markdown">Interlude: why Markdown first</a></li>
    <li><a href="#context">Directories and context</a></li>
    <li><a href="#phase-1">Phase 1: map the unit</a></li>
    <li><a href="#phase-2">Phase 2: build the tools</a></li>
    <li><a href="#phase-3">Phase 3: pre-validate</a></li>
    <li><a href="#phase-4">Phase 4: populate the templates</a></li>
    <li><a href="#phase-5">Phase 5: illustrate</a></li>
    <li><a href="#stepping-in">Where the person steered</a></li>
    <li><a href="#handover">What the SME still supplies</a></li>
    <li><a href="#next-unit">The next unit</a></li>
  </ol>
  <p class="toc__theme"><a href="#theme-learning">What students should be learning</a></p>
  <ol class="toc__list">
    <li><a href="#learn-skills">The AI skills that transfer</a></li>
    <li><a href="#learn-lock">Video: a lock-picking rig</a></li>
    <li><a href="#learn-3d">Case study: 3D model evaluation</a></li>
    <li><a href="#learn-bus">Applying it to the bus model</a></li>
    <li><a href="#learn-carousel">Carrying it to the carousel</a></li>
    <li><a href="#learn-students">Where students can start</a></li>
    <li><a href="#sources">Sources used</a></li>
  </ol>
</nav>'''

THEME1 = '''
<!-- ============================================================ theme: competency conversations -->
<section class="theme" id="theme-conversations" data-theme="Competency conversations">
  <p class="theme__k">Theme</p>
  <h2 class="theme__h">Students' use of AI and the competency conversation</h2>
  <p class="theme__sub">What students are doing with AI in their submissions, why detection software is not the answer, and how the competency conversation runs from the first reminder email to the record.</p>
</section>

<section class="sec sec--first" id="cc-video">
  <h2><span class="sec__n">Video</span>I'm an AI. I Got Your Kid an A. They Learned Nothing.</h2>
''' + video('TzT9lNPaVXI', "I'm an AI. I Got Your Kid an A. They Learned Nothing.") + '''
  <p class="cap">AI For Humans, YouTube, published 2 November 2026. 36 minutes 19 seconds. The video was made with AI and is labelled that way by YouTube.</p>

  <h3>What the video covers</h3>
  <p>An AI presenter follows a 13-year-old through one school year, after writing her essay for her. Both of them "get an A" and neither learns anything. The video then asks whether the technology itself is the problem, and concludes that it is not: where a chatbot handed over answers, students did worse once it was taken away; where it made students think, with a teacher running every session, they learned more.</p>

  <h3>Parts that apply to our students</h3>
  <div class="tblwrap"><table class="tbl">
    <thead><tr><th>Time</th><th>In the video</th><th>In our courses</th></tr></thead>
    <tbody>
      <tr><td>2:48</td><td>The chatbot does the homework and the student gets the mark, skipping the part where the learning happens.</td><td>A satisfactory written submission no longer shows that the student holds the knowledge.</td></tr>
      <tr><td>5:53</td><td>Detection software gives inconsistent results, flags honest second-language writers and is defeated by "humaniser" apps.</td><td>Many of our students write in a second or third language. A detector score is not evidence we can act on.</td></tr>
      <tr><td>7:42</td><td>A falsely flagged student clears her name with three weeks of version history.</td><td>Drafts, notes and version history are a student's own evidence of authorship.</td></tr>
      <tr><td>8:20</td><td>The teacher asks the student what her essay was about, in her own words, without notes. She cannot say.</td><td>This is a competency conversation.</td></tr>
      <tr><td>11:28</td><td>Chatbots are trained to be agreeable and will agree with whatever the student proposes.</td><td>"I checked it with ChatGPT" is not verification.</td></tr>
      <tr><td>17:26</td><td>The same technology helped when it gave hints, not answers, and a teacher ran every session.</td><td>The aim is declared, supervised use that makes the student think.</td></tr>
      <tr><td>32:39</td><td>"The dinner table test": explain it out loud with the laptop shut.</td><td>The same test in plain language, for students and for employers.</td></tr>
    </tbody>
  </table></div>
  <p>The figures quoted in the video are the video's own and have not been checked against the original studies for this page. The setting is a United States school; our students are adults in vocational training.</p>
</section>

<section class="sec" id="cc-position">
  <h2><span class="sec__n">Position</span>Detection tools are not a teaching approach</h2>
  <p>Committing to detection software as the way we respond to AI in assessment is not wise. A student who learns to use AI covertly, to avoid detection and to shortcut the learning, is building a skill that does not transfer to any workplace, in any industry.</p>
  <p>At the moment that is the only AI skill our Certificate IV ICT and cyber security cohorts are building. They are not good at hiding it.</p>

  <h3>What a detector score is</h3>
  <ul>
    <li>A detector score is a statistical judgement about writing style. It is not a record of how a piece of work was produced.</li>
    <li>It cannot be put to a student as evidence in the way a file's properties, a broken link or a conversation can.</li>
    <li>Under CDU policy the judgement stays with us: "VET competency judgements must be made by a qualified assessor" (Generative Artificial Intelligence Policy, clause 30a).</li>
  </ul>
  <p>How detectors and watermarks work, and where they fail, is covered in <a href="/cdu-teaching-staff/how-ai-detection-works.html">How Detection Technology Works</a>, <a href="/cdu-teaching-staff/detection-as-evidence.html">Detection as Evidence, Not Verdict</a> and the walkthrough <a href="/presentations/ai-watermarking-explained/">Can you tell if it's AI? Watermarking explained</a>.</p>

  <h3>What CDU's policy asks of us</h3>
  <dl class="inputs">
    <div><dt>Clause 5</dt><dd>Students, employees and graduates are to understand and be competent in the ethical and effective use of gen AI.</dd></div>
    <div><dt>Clause 17</dt><dd>Teachers guide student use: which activities and assessments, to what extent, how, when and how it must be referenced, and the risks and limitations.</dd></div>
    <div><dt>Clause 18</dt><dd>Students and employees must be transparent about gen AI use and disclose it.</dd></div>
    <div><dt>Clause 29</dt><dd>Learning is assured through robust assessment design and review, under the VET Assessment System Policy and Procedure.</dd></div>
  </dl>
  <p>Source: CDU Generative Artificial Intelligence Policy, the copy dated 20 March 2026, at <a href="https://policies.cdu.edu.au/view-current.php?id=243" target="_blank" rel="noopener">policies.cdu.edu.au</a>. The policy on this site: <a href="/cdu-teaching-staff/cdu-generative-ai-policy.html">The CDU Generative AI Policy</a>.</p>
</section>

<section class="sec" id="cc-evidence">
  <h2><span class="sec__n">Evidence</span>What the submissions show</h2>
  <p>Each of these has appeared in recent Certificate IV submissions. They are described in general terms; no student or submission is identifiable.</p>
  <div class="tblwrap"><table class="tbl tbl--prose">
    <thead><tr><th>What we see</th><th>What it shows</th><th>What the student has not understood</th></tr></thead>
    <tbody>
      <tr><td>Reference links ending in <code>?utm_source=chatgpt.com</code></td><td>The link was copied from a ChatGPT answer, which adds that tag to the links it gives.</td><td>That a URL carries information about where it came from. For a cyber security student this is tracking parameters, a topic in the course.</td></tr>
      <tr><td>Wrong references to the Federal Register of Legislation: section numbers or links that do not exist, or that lead to a different Act</td><td>The chatbot could not open the page and wrote a plausible reference in its place. The same invented legislation links come up in our NTG AI training.</td><td>That a chatbot cannot fetch every page, and that a reference has to be opened and read before it is cited.</td></tr>
      <tr><td>Posters made with an image generator, with misspelt or garbled wording</td><td>The image was generated and submitted without being read.</td><td>That an image model produces a picture of the words and can get them wrong, so every word has to be checked.</td></tr>
      <tr><td>Generic answers that ignore the scenario, the unit materials and the NT setting</td><td>The task was pasted in with nothing else.</td><td>Context engineering: the model was never given the scenario, the unit content or the audience.</td></tr>
      <tr><td>"I only used ChatGPT for grammar", beside text whose content and structure have changed</td><td>A language model changes and adds to what it is given. That is how it works.</td><td>That the result is no longer only the student's own work, and that the statement is therefore inaccurate.</td></tr>
      <tr><td>Word files whose author is <code>python-docx</code>, with a few minutes of editing time</td><td>The file was written by a program, not typed in Word. ChatGPT's file tool commonly uses that library. The author field alone does not name the tool.</td><td>That documents carry metadata, and that it can be read by whoever receives the file.</td></tr>
    </tbody>
  </table></div>
  <p>Every row is something we teach: URLs and tracking, checking sources, metadata, and how the tools work. The students are using AI without the AI literacy the qualification is meant to give them.</p>
</section>

<section class="sec" id="cc-steps">
  <h2><span class="sec__n">Procedure</span>The competency conversation, step by step</h2>
  <div class="rule">
    <p class="rule__k">What a competency conversation is</p>
    <p>In vocational training we need to be confident that the evidence a student submits is their own and that it shows the required knowledge and skills. When a submission does not make that clear, a conversation in which the student talks through their answers is a normal way to confirm it. It is part of assessment. It is not a penalty.</p>
  </div>
  <ol class="steps">
    <li><b>Before the due date, send the class the reminder.</b> It explains the AI use statement, what a competency conversation is and what responsible use looks like. The first email below.</li>
    <li><b>When a submission arrives, read the AI use statement against the work.</b> A statement has to be about this submission: which tasks AI was used for, what was asked, and what the student changed, kept or rejected.</li>
    <li><b>Where the statement mentions AI rewording or restructuring, send the short reply.</b> The second email below.</li>
    <li><b>Where the work and the statement do not match, write down the evidence.</b> Use the kinds of evidence in the table above: things that can be shown to the student.</li>
    <li><b>Notify the student that a competency conversation is needed.</b> Give the topics and the types of question, not the questions. Ask for the AI conversation history, the student's original wording before the AI revised it, and any missing AI use statements. The third email below.</li>
    <li><b>Hold the conversation.</b> On Teams, camera on, about an hour. Ask the student to explain the unit content, and how they reached their answers, in their own words. The questions are untethered from the wording of the submission, and each one is mapped to the unit's Performance Criteria, Performance Evidence and Knowledge Evidence.</li>
    <li><b>Record it.</b> The questions asked, the feedback given, Satisfactory or Unsatisfactory for each, the student's name, the date, the medium, whether the meeting was recorded and where the recording is stored, and overall notes. Amend the original results if needed.</li>
    <li><b>Continue marking, or refer.</b> If the conversation and the material resolve the concern, marking continues. If they do not, the matter goes to the TAFE Team Leader as a potential breach of academic integrity.</li>
  </ol>

  <h3>Who decides what</h3>
  <ul>
    <li>The lecturer assesses competency. The lecturer does not decide whether a breach of academic integrity occurred: staff with a direct interest are kept out of that determination (Student Academic Misconduct Procedure, clause 11c), and minor breaches go to the Team Leader (clause 14).</li>
    <li>The Team Leader reviews the evidence, advises the student in writing, gives them a copy of the evidence and invites a response (clause 17). The student has five working days (clause 18).</li>
    <li>Every outcome includes an educative step (clause 13).</li>
  </ul>
  <p>Source: CDU Student Academic Misconduct Procedure, effective 20 March 2026.</p>

  <h3>Building the questions</h3>
  <p>The Cowork skill <code>competency-conversation-guide</code> builds a fillable Word guide for a unit. It is made the same way as the mapping skills in the next theme.</p>
  <dl class="inputs">
    <div><dt>What goes in</dt><dd>The unit code, which the skill uses to work from the unit's document on the National Training Register (training.gov.au); the assessment task instruments; and the unit's mapping.</dd></div>
    <div><dt>What comes out</dt><dd>A competency conversation template in Word. It assesses the student on the unit's Performance Evidence without using the exact wording of the questions in the assessment task.</dd></div>
  </dl>
  <p>Each question in the guide maps to the Performance Evidence. The lecturer can test whether learning has happened without the student reading back the answer they gave to the question in the task. A coverage map at the end of the guide, for the assessor only, lists the unit requirements each question draws on and the related assessment items.</p>

  <h3>Sample guide</h3>
  <p>A sample run of the skill for VU23223 Apply cyber security legislation, privacy and ethical practices and BSBINS401 Analyse and present research information, covering AT1 Theory Questions and AT2 Practical Tasks.</p>
  <p><a class="dlbtn" href="assets/example-competency-conversation-guide-vu23223-bsbins401-at1-at2.docx" download>Download the sample guide<span class="dlbtn__meta">Word, 440 KB</span></a></p>
  <div class="rule">
    <p class="rule__k">Trial only</p>
    <p>This format is a trial. Feedback from the group is wanted: is a guide in this format useful?</p>
  </div>
</section>

<section class="sec" id="cc-emails">
  <h2><span class="sec__n">Emails</span>Three emails to copy and adapt</h2>
  <p>Replace the text in square brackets.</p>

  <h3>Before a due date: reminder about the AI use statement</h3>
  <p>Send to the class a week or so before an assessment is due.</p>
''' + email('reminder-before-due-date.txt', 'Reminder: assessments due, and your AI use statement', 'It explains the AI use statement requirement, what a competency conversation is, and what responsible AI use looks like.') + '''

  <h3>After a submission: reply when the AI use statement mentions AI rewording</h3>
  <p>Send to a student whose statement says they asked an AI tool to reword or restructure their work. Add the optional paragraph when the statement is generic and does not describe this submission.</p>
''' + email('reply-ai-rewording.txt', 'Reply: AI rewording or restructuring', "Rough wording that is clearly the student's own is more useful to an assessor than polished wording from a chatbot.") + '''

  <h3>Invitation to a competency conversation</h3>
  <p>Send when the work and the AI use statement do not match. The evidence and the questions about the statement are written for each case; the examples in square brackets show the kind of wording.</p>
''' + email('invitation-to-conversation.txt', 'Competency conversation: invitation', 'A template made from an invitation sent this year, with everything that could identify the student, the organisation or the task removed. No decision has been made at the point this email is sent, and the email says so.') + '''
</section>

<section class="sec" id="cc-more">
  <h2><span class="sec__n">Further material</span>From the AI Workshop for Teaching and Student-facing Support Staff</h2>
  <ul class="handover">
    <li><a href="/cdu-teaching-staff/what-students-are-actually-doing.html"><b>What Students Are Actually Doing</b></a></li>
    <li><a href="/cdu-teaching-staff/declarations-that-do-something.html"><b>Declarations That Do Something</b></a></li>
    <li><a href="/cdu-teaching-staff/cognitive-outsourcing.html"><b>Cognitive Outsourcing</b></a></li>
    <li><a href="/cdu-teaching-staff/assessment-redesign.html"><b>Assessment Redesign</b></a></li>
  </ul>
</section>
'''

THEME2_HEAD = '''
<!-- ============================================================ theme: cabling course and agent skills -->
<section class="theme" id="theme-cabling" data-theme="Cabling course and agent skills">
  <p class="theme__k">Theme</p>
  <h2 class="theme__h">Using AI for the cabling course: an introduction to agent skills</h2>
  <p class="theme__sub">Mapping and assessment design in Claude Cowork. The Open Cabler workflow, phase by phase: how the seven units of the Advanced Cabler Registration Skill Set, ICTSS00086, were mapped, tooled, pre-validated, populated into CDU's Word templates and illustrated, and how to run the next unit the same way.</p>
  <p class="theme__sub theme__sub--soft">Each phase lists what goes in, what you do, the full skill file, what comes out and what you check. The skill files are shown exactly as saved; scroll inside each block, or open it in full.</p>
</section>
'''

THEME3 = '''
<!-- ============================================================ theme: what students should be learning -->
<section class="theme" id="theme-learning" data-theme="What students should be learning">
  <p class="theme__k">Theme</p>
  <h2 class="theme__h">What we are not getting the chance to teach: using AI in an advanced and responsible way</h2>
  <p class="theme__sub">What it looks like when someone makes skills, engineers context and learns the vocabulary of a field before asking a frontier model for help.</p>
</section>

<section class="sec sec--first" id="learn-skills">
  <h2><span class="sec__n">Argument</span>The AI skills that transfer to the workplace</h2>
  <p>The first theme showed students learning one thing with AI: how to use it without being noticed. In the same hours they could be learning to get remarkable results from a frontier model, openly.</p>
  <ul>
    <li><b>Making skills.</b> A written procedure the model follows the same way every time, as in the cabling workflow above.</li>
    <li><b>Engineering context.</b> Giving the model the role, the source material and the constraints, in place of a bare question.</li>
    <li><b>Learning the vocabulary of the field.</b> You cannot ask for a fault to be fixed until you can name it.</li>
    <li><b>Evaluating the output.</b> Checking what comes back against a standard before trusting it.</li>
    <li><b>Declaring the use.</b> Saying what the tool did and what the person did.</li>
  </ul>
  <p>This is AI literacy. It transfers to cyber security because the habits are the ones the work already asks for: name the fault precisely, check it against a standard, and keep a record of what was done and by whom.</p>

  <h3>Five techniques, from the Advanced Prompts and Project Gallery</h3>
  <dl class="inputs">
    <div><dt>Give the model a role</dt><dd>It sets the standard, the vocabulary and the register. "An assessor working to the regulator's structure."</dd></div>
    <div><dt>Give the model reference material</dt><dd>Your document, your data, an image, a named authoritative source. When the model works from your material it stops guessing.</dd></div>
    <div><dt>Plan, then build in stages</dt><dd>Agree the shape, check a small sample, then build, so mistakes surface while they are cheap.</dd></div>
    <div><dt>Insist on honesty</dt><dd>Confidence labels, dated sources, "say so rather than guessing", and limitations shown in the product itself.</dd></div>
    <div><dt>Build something durable or portable</dt><dd>A saved project with standing instructions, or a specification another tool can build from.</dd></div>
  </dl>
  <p>The foundations are in the <a href="/resources/basic-prompts-gallery.html">Basic Prompts Gallery</a> and <a href="/ai-literacy/just-ask-it.html">Just Ask It</a>.</p>
</section>

<section class="sec" id="learn-lock">
  <h2><span class="sec__n">Video</span>A lock-picking rig that asks a model what to do next</h2>
''' + video('o4AUKGdScNI', 'DIY AI Lockpicking Robot: ESP32 + Claude AI Opens Any Lock!') + '''
  <p class="cap">Dr.Kun Dániel, "DIY AI Lockpicking Robot: ESP32 + Claude AI Opens Any Lock!", YouTube, published 24 October 2026. 3 minutes 28 seconds.</p>

  <figure class="fig fig--wide">
    <img src="assets/lockpicking-robot-microcontroller.jpg" width="1280" height="719" loading="lazy" alt="A red and white 3D-printed rig clamped to a door lock cylinder. A stepper motor with a green gear drives a toothed rack; two blue servo motors sit beside it. On the panel below, a small microcontroller board with lit LEDs sits next to a colour screen reading '2nd PIN found', with five bars, one of them green.">
    <figcaption>55 seconds in. The microcontroller is the small board at the left of the panel, with its LEDs lit. The screen beside it reads "2nd PIN found": one bar per pin, turning green as each pin sets. Frame from the video above.</figcaption>
  </figure>

  <h3>What is in the video</h3>
  <ul>
    <li>A 3D-printed rig clamps onto the cylinder of a door lock. A stepper motor moves the pick in and out; two servo motors work the pick and the tension.</li>
    <li>The screen reports each stage: searching for a pin, a pin found, a pin height error, then "NYITVA!", Hungarian for "open", at 1 minute 39.5 seconds on the rig's own timer.</li>
    <li>The rig is taken off and the cylinder is turned with a screwdriver.</li>
  </ul>

  <h3>What the maker says about it</h3>
  <ul>
    <li>One stepper motor, two servo motors and two load cells for force feedback.</li>
    <li>An ESP32-C3 Mini handles local control and communicates with Claude over Wi-Fi. The model analyses the feel of the pins from the force readings and guides the picking.</li>
    <li>The frame and mechanics are 3D printed. More than 200 hours of work so far. The source code, print files and documentation are not yet published.</li>
  </ul>

  <h3>What the maker had to know</h3>
  <p>How a pin tumbler lock works. How to program a microcontroller, drive motors and read sensors. How to send those readings to a model and act on the reply. How to design and print the parts. The model is one component in a system the maker understood and built.</p>

  <h3>What the video does not show</h3>
  <ul>
    <li>"Opens any lock" is the title's claim. The video shows one lock opened once.</li>
    <li>How much of the decision-making is the model's and how much is the maker's code cannot be seen until the code is published.</li>
  </ul>
</section>

<section class="sec" id="learn-3d">
  <h2><span class="sec__n">Case study</span>Learning the vocabulary of 3D model evaluation</h2>
  <p>The task was a 3D model of a Darwin bus with a Raspberry Pi inside, built in Blender by an AI model working through the Blender MCP add-on. The first results looked wrong. "Make it look better" did not help, because the request did not name anything.</p>
  <p>The approach: before asking again, learn how researchers and the 3D industry judge an AI-generated model, and take their words for what is wrong.</p>

  <h3>Collect the sources</h3>
  <p>Six sources went into a Gemini notebook. The notebook produced an audio overview, a two-voice podcast of the material, to listen to before reading.</p>
  <dl class="inputs">
    <div><dt>T3Bench</dt><dd>A benchmark for text-to-3D generation with two automatic measures: quality, and alignment with the prompt.</dd></div>
    <div><dt>3D Arena</dt><dd>An open platform where people vote between pairs of generated models: 123,243 votes from 8,096 users across 19 models.</dd></div>
    <div><dt>MVGBench</dt><dd>A benchmark for multi-view generation, with ten measures covering 3D consistency in geometry and texture, image quality and semantics.</dd></div>
    <div><dt>Human-in-the-Loop</dt><dd>A study of 3D models generated by large language models, scored with geometric similarity measures and human review.</dd></div>
    <div><dt>Sloyd, seven metrics</dt><dd>An industry guide: Hausdorff distance, RMSE, MAE, surface coverage, reconstruction accuracy, mesh quality and topology, and texture resolution and mapping.</dd></div>
    <div><dt>Animal3D</dt><dd>A dataset of 3,379 images across 40 mammal species, showing how hard animal shape and pose remain for methods that work on humans.</dd></div>
  </dl>
  <p>Full references are under <a href="#sources">Sources used</a>.</p>

  <h3>The vocabulary</h3>
  <div class="tblwrap"><table class="tbl tbl--prose">
    <thead><tr><th>Term</th><th>Plain meaning</th><th>Why it helps when asking for a model</th></tr></thead>
    <tbody>
      <tr><td>Mesh</td><td>An object made of points (vertices), the edges between them and the faces they enclose.</td><td>A mesh has a definite surface, so it can be edited, lit, printed and laser cut.</td></tr>
      <tr><td>Topology</td><td>How the faces of a mesh are arranged and connected.</td><td>Two models can look the same and differ completely in whether they can be used.</td></tr>
      <tr><td>Non-manifold edge</td><td>An edge shared by more than two faces, which cannot exist in a real solid.</td><td>It breaks 3D printing and physics. "Check for non-manifold edges" is a request a model can act on.</td></tr>
      <tr><td>Gaussian splat</td><td>A cloud of soft coloured blobs that looks like the object from the camera, with no surface underneath.</td><td>It can look better than a mesh and be unusable for anything that needs a surface.</td></tr>
      <tr><td>Quality and alignment</td><td>How good the result looks, and how closely it matches what was asked for. T3Bench measures them separately.</td><td>A result can score well on one and fail the other. Say which one is wrong.</td></tr>
      <tr><td>View inconsistency (the "Janus problem")</td><td>An object that is right from one side and wrong from another, such as a face on both sides of a head.</td><td>Ask for a check from several camera angles, not one.</td></tr>
      <tr><td>Multi-view consistency</td><td>Whether views of the object from different angles agree with one 3D shape.</td><td>The measure behind the check above.</td></tr>
      <tr><td>Hausdorff distance, RMSE, MAE</td><td>Three ways of measuring how far a model's surface is from a reference: the worst point, and two kinds of average.</td><td>Where a reference exists, such as a cut sheet in millimetres, accuracy can be measured and not judged by eye.</td></tr>
      <tr><td>Surface coverage</td><td>How much of the object's surface is present.</td><td>Names the missing underside or the open back.</td></tr>
      <tr><td>Texture resolution and mapping</td><td>How detailed the surface image is, and how it is laid onto the mesh.</td><td>Separates "the shape is wrong" from "the surface is wrong".</td></tr>
    </tbody>
  </table></div>

  <h3>The finding that changes how you judge a result</h3>
  <p>On 3D Arena, models with textures held a 144.1 Elo advantage over models without them. People vote for the surface. A model that looks finished can be hollow, and a plain one can be sound. The vocabulary is what lets a person look past the surface and ask about the structure.</p>

  <h3>Getting a mixed-media project right across frontier models: the crocodile carousel</h3>
  <p>The same discipline applies across a whole mixed-media build. The Darwin Waterfront crocodile carousel spans a physical 3 mm MDF Trotec laser-cut model wired to a Raspberry Pi and stepper motor, an animated layered hero on the site home page, and a 3D Blender render. Asking one model to "build the carousel" in a single leap produces a toy version at every stage. Getting an optimal result means breaking the job by medium, getting the upstream design and geometry right first, and making the model inspect its own output before handing that geometry to the next tool.</p>

  <h3>Stage 1: lifting the fidelity of the wooden laser-cut design</h3>
  <p>The first laser-cut concept (<code>caurosel1.jpeg</code>) proved that a 140 mm turntable, eight finger-jointed plinth walls and four slotted crocodiles would fit on a 760 &times; 480 mm sheet of 3 mm MDF and turn cleanly on a 28BYJ-48 stepper shaft. Beside the gothic Darwin Waterfront artwork, though, the woodwork was sparse: open rafters, a pennant flag, alternating palm-harbour and blank cameo valances, and no ticket booth or balustrade.</p>
  <p>Before touching Blender, Gemini Spark was tasked with upgrading both the wooden reference pair and the kerf-compensated Trotec vector generator so the physical cut sheet matched the richer design.</p>

  <div class="two two--figs">
    <figure class="fig">
      <img src="assets/caurosel1.jpeg" width="1376" height="768" loading="lazy" alt="Unpainted and painted wooden laser-cut carousel models on round bases, with octagonal finger-jointed walls, four simple engraved crocodiles, palm-harbour and oval cameo valances, open rafters and a pennant flag on top.">
      <figcaption>Before (caurosel1.jpeg). First 3 mm MDF design for the 760 &times; 480 mm sheet: octagonal base, open rafters, pennant flag and simple crocodile profiles, with no ticket booth or picket fence.</figcaption>
    </figure>
    <figure class="fig">
      <img src="assets/carosel2.png" width="1024" height="571" loading="lazy" alt="Upgraded unpainted and painted wooden laser-cut crocodile carousel and Tickets booth on a shared oval base, with Baroque shell plinth panels, wrought-iron style MDF picket balustrade, twisted vine poles, detailed osteoderm-engraved crocodiles, NT crocodile cameo valances and glowing green and blue LEDs.">
      <figcaption>After (carosel2.png). Upgraded 3 mm MDF feature pair for the 792 &times; 492 mm sheet: shared oval base with integrated Tickets booth and concealed electronics bay, Baroque plinth panels, picket balustrade, twisted vine poles and backlit LEDs.</figcaption>
    </figure>
  </div>

  <ol class="steps">
    <li><b>Reconcile the richer design with mechanical clearances.</b> The model mapped the crocodile mounting radii against the turntable edge, moved the ride onto a shared oval base plate with an integrated <code>Tickets</code> booth and concealed electronics bay for the Arduino and Raspberry Pi, and checked stepper-shaft clearance.</li>
    <li><b>Upgrade the vector engraving detail.</b> Generic scale lines on the crocodiles were replaced with a tight curvilinear interlocking osteoderm mosaic, scute spikes, interlocking teeth, a raised tail, leather saddle lappets and a studded bridle. Open rafters were replaced with solid pitched canopy roof wedges with Baroque scroll moulding, scalloped <code>NT</code> crocodile valances, Gothic-Baroque centre column panels, Baroque plinth skirt walls and backlit LED mounts inside the booth.</li>
    <li><b>Render, zoom in and self-audit before delivery.</b> Rather than stopping once the Python script wrote valid XML, Gemini Spark ran Trotec pre-flight checks, rendered both the full 792 &times; 492 mm cut sheet (<code>waterfront-carousel-high-fidelity.svg</code>) and the wood-toned engraving preview (<code>preview-waterfront-carousel.svg</code>) to PNG, inspected zoomed crops to spot alignment and crocodile skin-pattern defects, regenerated the vectors, and noted the physical dry-fit check (whether the MDF stock measures 3.00 mm or 3.16 mm) before gluing the plinth over the electronics.</li>
  </ol>

  <h3>Stage 2: taking the optimised laser-cut pattern into Blender</h3>
  <p>With the 2D cut sheet verified in millimetres, the next step was a Blender scene built from that optimised pattern. The scene now exists: Claude built it through the Blender MCP add-on on 6 December 2026, after the bus work below, and the renders are under <a href="#learn-carousel">Carrying it to the carousel</a>. Getting the best Blender output comes back to the same evaluation vocabulary: the SVG settles the part shapes, while lighting, material separation, engraving relief and multi-angle checks determine whether the render reads as real laser-cut 3 mm MDF rather than flat computer graphics.</p>

  <div class="tblwrap"><table class="tbl tbl--prose">
    <thead><tr><th>What has to read cleanly</th><th>Vocabulary and Blender setting</th><th>Why the cut-sheet workflow helps</th></tr></thead>
    <tbody>
      <tr><td>Accurate 3 mm parts, finger joints and slot clearances</td><td>Reference alignment; extruding closed 2D SVG curves to exact 3.00 mm meshes</td><td>The model builds from verified millimetre profiles instead of guessing fairground proportions from text.</td></tr>
      <tr><td>Raw MDF faces beside dark laser-burnt cut edges</td><td>Multi-material slot assignment; procedural fibre noise and bump on faces, dark char shader on kerf walls</td><td>Laser-cut wood is defined by the contrast between pale MDF face grain and charred 3 mm tab edges.</td></tr>
      <tr><td>Crisp osteoderm scales, Baroque scrolls and Tickets type</td><td>Bump or displacement depth; avoiding coplanar decals that cause Z-fighting</td><td>Keeps fine vector engraving legible across turntable animation frames without shimmering.</td></tr>
      <tr><td>Catchlights along finger joints and picket posts</td><td>0.2 mm bevel modifier; smooth shading on turned shafts and LED domes only</td><td>Unbevelled 90-degree mesh corners lose the rim highlights that show separate wooden pieces.</td></tr>
      <tr><td>Dim green and blue LEDs on the plinth and inside the booth</td><td>AgX view transform; low-strength point lights and capped emission shaders</td><td>Stops saturated fairground LEDs clipping to flat white or washing out the warm wood tones.</td></tr>
      <tr><td>No floating panels or colliding crocodiles as the deck turns</td><td>Multi-view consistency check across front, three-quarter, booth close-up and cutaway cameras</td><td>Catches interpenetrating tabs or misaligned rafters from angles a single hero camera hides.</td></tr>
    </tbody>
  </table></div>
</section>

<section class="sec" id="learn-bus">
  <h2><span class="sec__n">Case study</span>Applying the vocabulary to the Darwin bus model</h2>
  <p>The starting file is a Blender scene built by Gemini on 27 November 2026: the bus from the laser-cut parts, with a Raspberry Pi Zero, an Arduino Nano, resistors and a power bank inside. It has 158 meshes and 48 materials. The work below was done by Claude through the Blender MCP add-on on 30 November 2026, in Blender 5.3.</p>

  <figure class="fig fig--wide">
    <img src="assets/bus-render-before.jpg" width="1280" height="720" loading="lazy" alt="Render of the model bus with its side panel lifted away, showing circuit boards inside. Every surface is a flat colour, the brake lights are pale pink, the sky is one flat blue and the shadow under the bus is speckled.">
    <figcaption>Before. The cutaway camera, frame 252, as the file was saved.</figcaption>
  </figure>

  <h3>Name what is wrong</h3>
  <div class="tblwrap"><table class="tbl tbl--prose">
    <thead><tr><th>What you see</th><th>The name for it</th><th>The cause in this file</th><th>The fix</th></tr></thead>
    <tbody>
      <tr><td>Everything looks like flat coloured paper; the MDF has no grain</td><td>Untextured materials</td><td>All 48 materials are one flat base colour</td><td>A procedural noise texture, with a bump, on the MDF and the ground</td></tr>
      <tr><td>The brake lights are pale pink, not red</td><td>Clipped emission</td><td>The view transform is Standard and emission strengths run up to 12</td><td>Set the view transform to AgX; lower the emission strengths</td></tr>
      <tr><td>Speckled shadow under the bus</td><td>Shadow noise from undersampling</td><td>8 render samples and 1 shadow ray</td><td>Raise both</td></tr>
      <tr><td>Thin engraved lines look broken</td><td>Aliasing</td><td>The same 8 samples</td><td>More samples</td></tr>
      <tr><td>The sky is one flat blue and the light is even</td><td>Flat world lighting</td><td>The world is a single background colour</td><td>A sky texture as the world</td></tr>
      <tr><td>Every edge is razor sharp; round parts are faceted</td><td>No bevels; flat shading</td><td>No bevel modifier on any mesh</td><td>A small bevel on the panels; smooth shading on round parts</td></tr>
      <tr><td>Nothing tells you it is a small model</td><td>No depth of field</td><td>Depth of field is off on all five cameras</td><td>Turn it on, focused on the Pi</td></tr>
    </tbody>
  </table></div>

  <h3>The prompt, without and with the vocabulary</h3>
  <div class="two">
    <div class="panel">
      <p class="panel__h">Without</p>
      <p>Make the bus look more realistic.</p>
    </div>
    <div class="panel panel--files">
      <p class="panel__h">With</p>
      <p>Open darwin-bus-microcontroller-sim.blend. Set the view transform to AgX. Raise the EEVEE render samples to 96 and the shadow rays to 4, and turn on ray tracing. Cap every emission strength at 3. Replace the flat world colour with a sky texture. Add a procedural noise texture with a bump to the MDF, asphalt, earth and grass materials. Shade the round parts smooth and put a 0.25 mm bevel on the panels. Turn on depth of field on the cutaway camera, focused on the Pi. Save as a new file and render the cutaway camera at frame 252.</p>
    </div>
  </div>

  <h3>What came back</h3>
  <div class="two two--figs">
    <figure class="fig">
      <img src="assets/bus-render-pass-1.jpg" width="1280" height="720" loading="lazy" alt="The same view after the first set of changes. The brake lights are now red and the shadow speckle is gone, but the whole scene has a blue cast, the MDF has turned pale grey and the shadow under the bus has almost disappeared.">
      <figcaption>First pass. Every change was made, and the picture has new faults.</figcaption>
    </figure>
    <figure class="fig">
      <img src="assets/bus-render-pass-3.jpg" width="1280" height="720" loading="lazy" alt="The same view after two follow-up prompts. The MDF is warm brown with a visible fibre texture, the brake lights are red, the shadow under the bus is clean, the road and ground have a rough surface and the sky is a graded blue.">
      <figcaption>After two follow-up prompts.</figcaption>
    </figure>
  </div>
  <p>The first pass did what was asked and went wrong in a new way: the sky texture was far brighter than the flat colour it replaced, so it flooded the scene with blue light, washed the MDF out to grey and filled in the shadow under the bus. Those faults have names too, which made the next prompt short:</p>
  <div class="prompt">
    <p class="prompt__k">Follow-up prompt</p>
    <p>The world light is too strong and is giving the scene a blue cast. Lower the world strength for lighting, and use a Light Path node so the camera still sees a brighter sky. Make the MDF grain larger so it reads at this distance. Raise the exposure by half a stop.</p>
  </div>

  <h3>What is still wrong</h3>
  <ul>
    <li>The depth of field has no visible effect at this camera distance.</li>
    <li>The wheels still pass through the side panel and the floor: interpenetrating meshes.</li>
    <li>The paint and engraving layers still sit exactly on the panel faces. In the animation that may flicker: Z-fighting.</li>
    <li>Only one still was rendered. The animation and the other four cameras have not been checked.</li>
  </ul>
  <p>The model made every change. The person chose what to ask for, and judged each result.</p>
</section>

<section class="sec" id="learn-carousel">
  <h2><span class="sec__n">Case study</span>Carrying the bus lessons to the crocodile carousel</h2>
  <p>The bus showed which faults to name and in what order to fix them. The carousel scene was built with that list from the start, so the first render did not have to fail in the same ways. The work was done by Claude through the Blender MCP add-on on 6 December 2026, in Blender 5.3.</p>
  <p>The request had three parts: show the carousel in a dark swamp world like the ntworldink.com home page, show the Raspberry Pi controlling the lights and the motor speed, and use the bus lessons. The geometry comes from the high-fidelity cut sheet in Stage 1, read by the same parser Gemini wrote for its fit check. The wiring follows the Waterfront Carousel station page: driver inputs IN1 to IN4 on GPIO 17, 18, 27 and 22, four lights on GPIO 5, 6, 13 and 19 through 220 ohm resistors, and an external 5 V supply for the motor.</p>

  <h3>The bus fixes, applied before the first render</h3>
  <div class="tblwrap"><table class="tbl tbl--prose">
    <thead><tr><th>Fault named on the bus</th><th>Setting in the carousel scene</th></tr></thead>
    <tbody>
      <tr><td>Clipped emission</td><td>AgX view transform, so the green and cyan lights keep their colour</td></tr>
      <tr><td>Shadow noise and aliasing</td><td>96 render samples for stills, 48 for the video; ray tracing on</td></tr>
      <tr><td>Untextured materials</td><td>Procedural grain and weathering on the painted MDF; separate materials for boards, wires and metal</td></tr>
      <tr><td>No bevels; flat shading</td><td>Small bevels on the panels; smooth shading on round parts</td></tr>
      <tr><td>Flat world lighting</td><td>A dark teal swamp world with mist and haze in place of a flat colour</td></tr>
      <tr><td>No depth of field</td><td>On, focused on the electronics in the close-up cameras</td></tr>
      <tr><td>Z-fighting</td><td>Engraving and paint layers lifted off the panel faces; no coplanar faces</td></tr>
      <tr><td>Only one camera checked</td><td>Five cameras rendered: hero, cutaway, electronics close-up, crocodile and the video camera</td></tr>
    </tbody>
  </table></div>

  <h3>What came back</h3>
  <figure class="fig fig--wide">
    <img src="assets/carousel-pi-v2-hero-swamp.jpg" width="1280" height="720" loading="lazy" alt="Render of the blue and gold laser-cut crocodile carousel at night in a misty swamp of dead trees and palms, with glowing teal lines across the ground. Two crocodiles stand on the deck, a green and a cyan light glow at its edge, and a red and yellow emergency stop button sits beside the striped Tickets booth.">
    <figcaption>Hero camera. The carousel, the Tickets booth and the emergency stop in the swamp world.</figcaption>
  </figure>
  <div class="two two--figs">
    <figure class="fig">
      <img src="assets/carousel-pi-v2-cutaway-electronics.jpg" width="1280" height="720" loading="lazy" alt="The carousel with its lower walls taken away. Under the deck sit the Raspberry Pi, the ULN2003 driver board with its four indicator lamps, rainbow ribbon wires, resistors on the light legs and the motor. The emergency stop box is on the right.">
      <figcaption>Cutaway. The Pi, the driver board and the motor under the deck.</figcaption>
    </figure>
    <figure class="fig">
      <img src="assets/carousel-pi-v2-electronics-macro.jpg" width="1280" height="720" loading="lazy" alt="Close-up of the ULN2003 driver board in front of the Raspberry Pi header. Coloured jumper wires run from the Pi pins to the board inputs, the motor plug sits in its white socket, four small resistors stand on the board and a larger resistor sits on a light leg above.">
      <figcaption>Electronics close-up, with depth of field on the driver board.</figcaption>
    </figure>
  </div>

  <h3>The video</h3>
  <figure class="fig fig--wide">
    <video controls preload="metadata" playsinline width="1280" height="720" poster="assets/carousel-pi-v2-video-poster.jpg">
      <source src="assets/carousel-pi-v2-speed-leds-estop.mp4" type="video/mp4">
    </video>
    <figcaption>12.5 seconds, no sound. The speed ramps from 3 to 12 rpm and eases back to 6, the four lights fade in and run a chase, and the walls slide away. A readout shows the speed, the IN1 to IN4 pattern (slowed down) and the light levels. At about 10 seconds the emergency stop is pressed: the motor stops, the driver lamps go dark, and the Pi and the lights keep running.</figcaption>
  </figure>

  <h3>The second pass: the emergency stop</h3>
  <p>The first render had no emergency stop, although the station page puts a normally closed stop in series on the external 5 V motor supply. The second pass added it: a mushroom button in a yellow box beside the Tickets booth, its two-core cable run to the motor supply, and a press near the end of the video. The first files were kept, and every second-pass output was saved as a new version.</p>
  <p>The video shows what the wiring means. The stop cuts power to the motor only. The Pi has its own supply, so it keeps running, and so do the lights it drives. This is the design on the station page, and it is easier to see in a video than to explain.</p>

  <h3>What the checks found</h3>
  <ul>
    <li><b>Interpenetrating parts.</b> The light holes in the top deck sit directly above the solid motor deck. A light's legs cannot reach the electronics bay. The cut sheet needs matching holes in the motor deck.</li>
    <li><b>Prompt alignment.</b> The cut sheet has eight light holes; the station page wires four lights. The render fits four.</li>
    <li><b>Quality against the reference.</b> The crocodiles render flat, because the cut sheet's crocodiles are flat laser-cut profiles. The reference images are sculpted AI renders. The scene matches their colour and setting, not their shape.</li>
  </ul>
  <p>None of these shows in a single hero render. They were found by checking the parts against each other and from several cameras, which is the multi-view check in the vocabulary.</p>
  <p>The same build is drawn as a step-by-step wiring figure for students: <a href="../cyber-city/waterfront-carousel/wiring/">how the Pi, the driver board and the motor are wired</a>.</p>
</section>

<section class="sec" id="learn-students">
  <h2><span class="sec__n">Students</span>Where students can start</h2>
  <ul>
    <li><b>Declare, every time.</b> An AI use statement about this submission: which tasks, what was asked, what was changed, kept or rejected.</li>
    <li><b>Keep the evidence of the work.</b> Drafts, notes, version history and the AI conversation.</li>
    <li><b>Read what comes back.</b> Open every link. Read every word on a generated image. Check a file's properties before sending it.</li>
    <li><b>Give the model the context.</b> The scenario, the unit material, the audience and the standard the answer has to meet.</li>
    <li><b>Learn the words first.</b> Before asking a model to fix something, find out what the field calls the fault.</li>
  </ul>
</section>

<section class="sec" id="sources">
  <h2><span class="sec__n">Sources</span>Sources used</h2>
  <ul class="sources">
    <li>AI For Humans. "I'm an AI. I Got Your Kid an A. They Learned Nothing." YouTube, 2 November 2026. <a href="https://youtu.be/TzT9lNPaVXI" target="_blank" rel="noopener">youtu.be/TzT9lNPaVXI</a></li>
    <li>Kun, Dániel. "DIY AI Lockpicking Robot: ESP32 + Claude AI Opens Any Lock!" YouTube, 24 October 2026. <a href="https://youtu.be/o4AUKGdScNI" target="_blank" rel="noopener">youtu.be/o4AUKGdScNI</a></li>
    <li>Charles Darwin University. Generative Artificial Intelligence Policy. Copy dated 20 March 2026. <a href="https://policies.cdu.edu.au/view-current.php?id=243" target="_blank" rel="noopener">policies.cdu.edu.au/view-current.php?id=243</a></li>
    <li>Charles Darwin University. Student Academic Misconduct Procedure. Effective 20 March 2026.</li>
    <li>He, Yuze, Yushi Bai, Matthieu Lin, Wang Zhao, Yubin Hu, Jenny Sheng, Ran Yi, Juanzi Li and Yong-Jin Liu. "T3Bench: Benchmarking Current Progress in Text-to-3D Generation." arXiv:2310.02977, submitted 4 October 2023, revised 17 April 2024. <a href="https://arxiv.org/abs/2310.02977" target="_blank" rel="noopener">arxiv.org/abs/2310.02977</a></li>
    <li>Ebert, Dylan. "3D Arena: An Open Platform for Generative 3D Evaluation." arXiv:2506.18787, 23 June 2025. <a href="https://arxiv.org/abs/2506.18787" target="_blank" rel="noopener">arxiv.org/abs/2506.18787</a></li>
    <li>Xie, Xianghui, Jan Eric Lenssen and Gerard Pons-Moll. "MVGBench: a Comprehensive Benchmark for Multi-view Generation Models." IEEE/CVF International Conference on Computer Vision (ICCV), 2025. Project page: <a href="https://virtualhumans.mpi-inf.mpg.de/MVGBench/" target="_blank" rel="noopener">virtualhumans.mpi-inf.mpg.de/MVGBench</a></li>
    <li>Sadik, Ahmed R. and Mariusz Bujny. "Human-in-the-Loop: Quantitative Evaluation of 3D Models Generation by Large Language Models." Proceedings of the 18th International Conference on Agents and Artificial Intelligence (ICAART 2026), Volume 5, pages 3966-3973. SciTePress, 2026. DOI: <a href="https://doi.org/10.5220/0014227000004052" target="_blank" rel="noopener">10.5220/0014227000004052</a></li>
    <li>Xu, Jiacong, Yi Zhang, Jiawei Peng, Wufei Ma, Artur Jesslen, Pengliang Ji, Qixin Hu, Jiehua Zhang, Qihao Liu, Jiahao Wang, Wei Ji, Chen Wang, Xiaoding Yuan, Prakhar Kaushik, Guofeng Zhang, Jie Liu, Yushan Xie, Yawen Cui, Alan Yuille and Adam Kortylewski. "Animal3D: A Comprehensive Dataset of 3D Animal Pose and Shape." IEEE/CVF International Conference on Computer Vision (ICCV), 2023. arXiv:2308.11737. <a href="https://arxiv.org/abs/2308.11737" target="_blank" rel="noopener">arxiv.org/abs/2308.11737</a></li>
    <li>Edesberg, Andreas. "How to Evaluate 3D Model Quality: 7 Key Metrics for Better Results." Sloyd, 4 March 2025. <a href="https://www.sloyd.ai/blog/top-7-metrics-for-evaluating-3d-model-quality" target="_blank" rel="noopener">sloyd.ai/blog/top-7-metrics-for-evaluating-3d-model-quality</a></li>
  </ul>
</section>
'''

page = f'''<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>ICT, CS and Digital PD Day · NTellWorldInk</title>
<meta name="description" content="A one-day PD session for the CDU TAFE ICT, Cyber Security and Digital team, in three themes: students' use of AI and the competency conversation; mapping and assessment design in Claude Cowork for the Open Cabler units; and using AI in an advanced and responsible way.">
<!-- social: generated by tools/add-meta.js; edit the script, not this -->
<link rel="canonical" href="https://ntworldink.com/cdu-ict-pd-day/">
<meta property="og:type" content="article">
<meta property="og:site_name" content="NT World Ink">
<meta property="og:locale" content="en_AU">
<meta property="og:title" content="ICT, CS and Digital PD Day">
<meta property="og:description" content="A one-day PD session for the CDU TAFE ICT, Cyber Security and Digital team, in three themes: students' use of AI and the competency conversation; mapping and assessment design in Claude Cowork for the Open Cabler units; and using AI in an advanced and responsible way.">
<meta property="og:url" content="https://ntworldink.com/cdu-ict-pd-day/">
<meta property="og:image" content="https://ntworldink.com/assets/brand/ntwi-social-card.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="ntworld.ink. Learning materials in cybersecurity, AI literacy, Microsoft Office and workplace digital skills.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="ICT, CS and Digital PD Day">
<meta name="twitter:description" content="A one-day PD session for the CDU TAFE ICT, Cyber Security and Digital team, in three themes: students' use of AI and the competency conversation; mapping and assessment design in Claude Cowork for the Open Cabler units; and using AI in an advanced and responsible way.">
<meta name="twitter:image" content="https://ntworldink.com/assets/brand/ntwi-social-card.png">
<meta name="twitter:image:alt" content="ntworld.ink. Learning materials in cybersecurity, AI literacy, Microsoft Office and workplace digital skills.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="theme-color" content="#0a0a0c">
<!-- /social -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500&amp;family=JetBrains+Mono:wght@400;500&amp;family=Manrope:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="doc.css">
</head>
<body>

<header class="bar">
  <a class="bar__mark" href="/"><span class="brand-mark" aria-hidden="true"></span><span>ntworld<span class="dot">.</span>ink</span> <small>Charles Darwin University · TAFE ICT, Cyber Security and Digital</small></a>
  <p class="bar__where" id="where" aria-live="off"><span class="bar__theme" id="where-theme"></span><span class="bar__sec" id="where-sec"></span><span class="bar__count" id="where-count"></span></p>
  <nav class="bar__nav" aria-label="Page">
    <a href="/client-access/">Course access</a>
    <a href="#contents">Contents</a>
  </nav>
  <div class="progress" id="progress" role="progressbar" aria-label="Progress through the page" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="progress__fill" id="progress-fill"></span></div>
</header>

<div class="layout">

{TOC}

<main class="doc" id="top">

<header class="title">
  <p class="eyebrow">ICT, Cyber Security and Digital PD Day</p>
  <h1>AI in our assessments, our course design and our teaching</h1>
  <p class="title__sub">Three themes: students' use of AI and the competency conversation; using AI for the cabling course, as an introduction to agent skills; and what we are not getting the chance to teach, using AI in an advanced and responsible way.</p>
</header>
{THEME1}
{THEME2_HEAD}

<!-- ============================================================ before you start -->
<section class="sec sec--first" id="before">
  <h2><span class="sec__n">0</span>Before you start</h2>

  <h3>Chat or Cowork: what changes</h3>
  <p>In a chat window you paste text in, read the answer and copy it out. The model never opens a file. Each step is done by hand, and each file is checked against the others by hand.</p>
  <p>Cowork works on a folder. Point it at the mapping workspace and it opens the files there, reads them, cross-checks them against each other, writes new files and saves them to disk in one run. It reads a written brief, CLAUDE.md, and follows saved procedures, the skills, rather than a one-off prompt.</p>
  <p>One unit produces about twenty files that have to agree with each other and with the register: a mapping matrix, three assessment tools, three assessor guides, a pre-validation report and one workbook page per Element. Cross-checking twenty files is the part a chat window does badly and Cowork does in one pass.</p>
  <div class="two">
    <div class="panel">
      <p class="panel__h">The same job in a chat window</p>
      <ol>
        <li>Paste the unit text from the register PDF.</li>
        <li>Copy the answer into the Word template.</li>
        <li>Paste the matrix back in to write the quiz.</li>
        <li>Paste the quiz back in to check its codes.</li>
        <li>Repeat for the checklist, the portfolio, three guides, the findings and eight workbook pages.</li>
        <li>Check the files against each other by hand.</li>
      </ol>
    </div>
    <div class="panel panel--files">
      <p class="panel__h">The same job in Cowork, one run: ICTCBL322 Mapping Outputs</p>
      <ul class="files">
        <li>ICTCBL322_AssessmentMappingMatrix_v2_20260815.md</li>
        <li>ICTCBL322_AT1_Questioning_v2_20260815.md</li>
        <li>ICTCBL322_AT2_DirectObservation_v2_20260815.md</li>
        <li>ICTCBL322_AT3_Portfolio_v2_20260815.md</li>
        <li>ICTCBL322_AssessorGuide_AT1_Questioning_v1_20260815.md</li>
        <li>ICTCBL322_AssessorGuide_AT2_DirectObservation_v1_20260815.md</li>
        <li>ICTCBL322_AssessorGuide_AT3_Portfolio_v1_20260815.md</li>
        <li>ICTCBL322_PreValidation_Findings_20260815.md</li>
        <li class="dir">Student Workbook (Brambling): 00 overview, Elements 1 to 8</li>
      </ul>
    </div>
  </div>

  <h3>What a skill is</h3>
  <div class="withfig">
    <div>
      <p>A skill is a folder Claude reads when a task matches its description. The file that matters is SKILL.md. It holds the skill's name, a description of when to use it, and the workflow, step by step. Beside it sit the files the workflow points at: references (the mapping standard, the notation rules, the NT context rules), scripts (checks that run the same way every time) and assets (the template).</p>
      <p>None of the four Cowork skills was written by hand. The pattern, used for every phase:</p>
      <ol class="steps">
        <li>Do the job with Claude for one unit, ICTCBL322. Give it the same guidance a TAE unit-design course gives: the ASQA Guide to developing assessment tools, the TAE Assessment Cluster training manual, the Users' guide to the Standards, and the CDU template the output has to fit.</li>
        <li>Read the output against that guidance. Correct it. Repeat until it is right.</li>
        <li>Run the skill creator: ask Claude to create a skill from what it has just done. It writes SKILL.md from the process it followed and packages the references, scripts and assets it used.</li>
        <li>Save the skill where Cowork loads it: your Claude account's skills, or the workspace folder.</li>
        <li>On the next unit, run the skill instead of repeating the conversation.</li>
      </ol>
    </div>
    <figure class="fig fig--small">
      <img src="assets/skill-files-mapping.png" width="233" height="315" alt="Cowork's file list for the cdu-assessment-mapping skill: SKILL.md, an assets folder with the Assessment Mapping Matrix template, a references folder with assessment-tool-notation, mapping-standard and nt-context-of-delivery, and a scripts folder with html_tables_to_pipe_tables.py">
      <figcaption>The cdu-assessment-mapping skill as Cowork lists it: seven files.</figcaption>
    </figure>
  </div>

  <h3>Set up the workspace once</h3>
  <p>Everything below sits in one folder. All of it is set up once and reused; the only new item per unit is the unit's own folder with its download from the National Training Register.</p>
  <pre class="tree"><code>{html.escape(TREE)}</code></pre>

  <h3>What Claude needs before the first run</h3>
  <p>All of it sits in the workspace before any skill runs. None of it is typed into a prompt.</p>
  <dl class="inputs">
    <div><dt>The unit code and its register download</dt><dd>Two PDFs per unit from training.gov.au: the unit of competency and its assessment requirements. Seven units in the skill set.</dd></div>
    <div><dt>The nominal hours</dt><dd>The NT allocated figures from the program area, 23 August 2026: 330 hours across the seven units. Recorded once in the brief and used in every mapping, Student Unit Guide and TAS reference.</dd></div>
    <div><dt>The business case</dt><dd>Business_case_Open_Cabler_FINAL.md: the three cohorts, the NT regulatory and market context and the WHS risks. It answers the questions the mapping skill would otherwise stop and ask.</dd></div>
    <div><dt>The CDU templates</dt><dd>Assessment Mapping Matrix v7, the AT templates v2.1, Assessor Guide v7, Student Unit Guide v6 and Assessment Summary v5, as issued by Academic Quality and Integrity. Phase 4 edits copies of these.</dd></div>
    <div><dt>The how-to-map references</dt><dd>The ASQA Guide to developing assessment tools, the Users' guide to the Standards, the TAE Assessment Cluster training manual and the CMS tip sheet on unit and pre-assessment validation. The first mapping was built to this guidance, and phase 3 checks against it.</dd></div>
    <div><dt>The brief and the skills</dt><dd>CLAUDE.md, read first on every run, and the four Cowork skills. The brief holds the unit table, the readiness bar set by ICTCBL322, the one numbering rule and the house style.</dd></div>
    <div><dt>The regulatory library</dt><dd>Cabling Provider Rules 2025, AS/CA S009:2020 and S008:2020, the Labelling Notice Instrument 2025, the NT Electrical Safety Act 2022 and Regulations 2024, and the NT confined spaces code of practice. Superseded instruments are kept in their own folder and never cited as current.</dd></div>
    <div><dt>The unit research file</dt><dd>One per unit, written before any skill runs: currency checks, regulatory anchors, NT contextualisation and known gaps. Every skill reads it first.</dd></div>
  </dl>

  <div class="rule">
    <p class="rule__k">The one rule that governs every phase</p>
    <p>Content and mapping are organised against the unit's own Elements and Performance Criteria, using the unit's own numbering, unchanged. Nothing is renumbered, regrouped, merged or paraphrased. An auditor must be able to trace any question, checklist item or paragraph straight back to the competency it covers.</p>
  </div>
</section>

<!-- ============================================================ interlude -->
<section class="sec" id="markdown">
  <h2><span class="sec__n">Interlude</span>Why the content is written in Markdown first</h2>
  <p class="produces"><b>The rule:</b> Markdown is the working format. Word documents come only from the template-populator skill, at phase 4, once the content is finished. Content decisions are never made inside a Word file.</p>
  <p>This is what keeps Claude's effort on the content: the unit's wording, the evidence codes, the traceability, the compliance. Not on navigating the structure of a legacy Word document. For anyone who has worked with XML, the reason is quick to show.</p>

  <h3>What a .docx actually is</h3>
  <p>A .docx is a zip archive of XML parts: document.xml for the body, then separate parts for headers, footers, styles, numbering, settings and a glossary, plus the relationship files that tie them together. The visible text sits inside runs, w:r elements, and Word splits a run wherever formatting, spell-check state or edit history changed, so one phrase can be three runs. Tables carry merged cells (w:gridSpan, w:vMerge). Content controls (w:sdt) wrap checkboxes, dropdowns and sometimes an entire cell, so a four-column row reports three cells. Bookmarks carry IDs that must stay unique across the file. The yellow "fill me" placeholder is character formatting on the run, not an overlay, so text typed in its place inherits it. None of that is content. All of it has to be preserved for the file to remain a valid CDU controlled document.</p>
  <p>The Assessment Mapping Matrix v7 template, unzipped: document.xml alone is 166 KB. It holds 352 paragraphs, 260 of them with no text at all (spacers and break carriers), 130 text runs, 6 tables, 3 content controls and 13 highlighted placeholder runs.</p>

  <h3>The same row, both ways</h3>
  <p>The Elements band row that opens Section 1 of the matrix. On the left, the ICTCBL322 matrix in Markdown: one line for that row, with the table header and the two rows that follow it for context. On the right, the same band row in the template's document.xml: 47 lines, three runs, one of them the highlighted instruction the model has to find and remove before the document is finished.</p>
  <div class="two two--code">
    <figure class="fig">
      <pre class="tree pre--cap"><code>{html.escape(MD_ROWS)}</code></pre>
      <figcaption>ICTCBL322_AssessmentMappingMatrix_v2_20260815.md, Section 1, first five lines of the table.</figcaption>
    </figure>
    <figure class="fig">
      <pre class="tree pre--cap"><code>{html.escape(XML_ROW)}</code></pre>
      <figcaption>Assessment Mapping Matrix v7.docx, word/document.xml, the same band row. Pretty-printed; the file stores it on one line.</figcaption>
    </figure>
  </div>

  <h3>Why that matters for the model</h3>
  <ul>
    <li><b>Effort goes to the content.</b> Every token spent on structure is a token not spent on the unit. In Markdown the structure is nearly free: a heading is a hash, a table row is pipes, bold is asterisks. The whole file is the content.</li>
    <li><b>The model can check what it wrote.</b> A Markdown file reads back the way it was written, so a completeness check is a read of the file. A phrase split across three w:r elements cannot be checked by reading; it needs a parser and a helper that knows the split is there.</li>
    <li><b>Versions diff.</b> v1 to v2 of a matrix is a readable line diff. Two .docx files do not diff in any useful way.</li>
    <li><b>Every viewer renders it.</b> Obsidian, GitHub, Word's Markdown import, a chat preview. The skills use pipe tables only, never raw HTML tables, for that reason.</li>
    <li><b>The template's machinery is untouched until the end.</b> Phase 4 copies the controlled document and edits the copy in place, through helpers that know its quirks, then runs four checks. Nothing about the content is decided there; it is a transfer.</li>
  </ul>

  <h3>The catalogue that came out of the rough start</h3>
  <p>Template population did not go smoothly at first. After the ICTCBL322 pack, Claude was asked to write out everything that is tricky about the templates' structure, so that later runs would not repeat the misalignments. That document became the populator skill's reference file. It reads as a list of reasons to keep content out of Word until the content is finished, and it is shown here in full.</p>
  {skill('template-quirks.md', 'cdu-unit-template-populator: references/template-quirks.md', "The catalogue Claude wrote after the ICTCBL322 population, now read by the populator skill before it touches any template. Saved in the vault as the skill's quirks catalogue.")}

  <h3>The interlude deck</h3>
  <p>The same template, narrated from the inside. <a href="/cdu-ict-pd-day/template-wars/">Template Wars: field notes from inside a Word document made by humans</a> is a twenty-one-slide browser deck run in the middle of the day. Every figure in it is measured from Assessment Mapping Matrix v7.docx: the 37 files inside the archive, the two-line body, the 36 namespaces declared before the first word, the phrase split across eight runs, the two cells swallowed whole by date pickers. Arrow keys or space step through it; the audience is asked to guess along the way.</p>
  <a class="deckbtn" href="/cdu-ict-pd-day/template-wars/" aria-label="Open the Template Wars deck">
    <img src="assets/template-wars-button.webp" width="1400" height="933" alt="A pixel-art red block character raises a hand beside a stack of old forms. Speech bubble: May I speak for a moment about your vintage templates?" loading="lazy">
    <span class="deckbtn__cap">Open the deck<span class="deckbtn__arrow" aria-hidden="true">→</span></span>
  </a>
</section>

<!-- ============================================================ context -->
<section class="sec" id="context">
  <h2><span class="sec__n">Interlude</span>Directories and context: what Claude is given, and where</h2>
  <p class="produces"><b>The claim:</b> the quality of what comes out is set before the first prompt is written. It is set by what is put in front of the model, how the folder is laid out, and what the files are called.</p>
  <p>Cowork finds files by name and by place. The brief refers to files by name. The skills refer to folders by name. A file that is in the wrong folder, or named so that its unit, version or date cannot be read from the name, is a file the model has to guess about. Every guess is a place an error gets in.</p>

  <h3>Rules for the folder</h3>
  <ul>
    <li><b>One workspace, one folder per unit, the same sub-folders in every unit.</b> The model learns the layout once and applies it to every unit that follows.</li>
    <li><b>The brief at the root, named CLAUDE.md exactly.</b> Cowork reads it on its own the moment the folder is connected. Move it or rename it and nothing reads it.</li>
    <li><b>Source of truth kept apart from outputs.</b> The register download folder holds the unit's two PDFs and nothing else. Outputs land in their own folder, so the model never mistakes its own draft for the register.</li>
    <li><b>Superseded material in its own folder, labelled as superseded.</b> The regulatory library keeps the 2014 Rules, S009:2013 and the 2023 Pathways guide in a folder called Superseded, historical reference only. Beside current material they would be cited as current.</li>
    <li><b>File names that carry the facts.</b> ICTCBL303_AssessmentMappingMatrix_v2_20260830.md tells the model the unit, the document, the version and the date without opening the file. The whole pipeline uses that pattern, and version lineage flows from the Markdown name to the Word name.</li>
    <li><b>Nothing the model does not need.</b> Every page it reads that it does not need is context spent, and a chance for something irrelevant to bleed into the output.</li>
  </ul>

  <h3>What would be done differently: the 80-page manual</h3>
  <p>The how-to-map folder included the TAE assessment design manual, about 80 pages. Read again later, about 40 of those pages were fluff as far as Claude's job was concerned: framing, pedagogy, worked narrative. Claude did not need them to know what to do. Run again, that manual would be slimmed to the pure instructions for compliant assessment design before it went into the folder. The point is not that the model cannot cope with 80 pages. It is that the 40 unneeded pages are read on every run that touches the reference set, and they carry assumptions of their own.</p>

  <h3>A harmless case of data poisoning: the SLR workbook</h3>
  <p>One of those assumptions got through. The reference material referred to the student learning resource as the SLR workbook. The acronym, and the assumption that the student-facing content was a workbook document, bled into the pipeline: the mapping skill still says "if the SLR isn't structured yet", and early outputs treated the student resource as a document to be written. It stayed that way until Claude was told, in the brief, that student-facing content goes onto a site called Brambling, CDU's online delivery shell, as pages.</p>
  <p>To anyone at CDU that is an obvious detail. To the model it was invisible, because nothing in the folder said it. It is the kind of detail that costs most at the end, when a later phase is asked for: the request to put all the text into plain HTML and embed the images would have been answered for the wrong destination. Write down the things that are obvious to you. They are exactly the things the model cannot know.</p>

  <h3>Choosing the model, and how long it took</h3>
  <div class="tblwrap"><table class="tbl">
    <thead><tr><th>Model</th><th>Used for</th><th>Note</th></tr></thead>
    <tbody>
      <tr><td>Haiku</td><td>Not used</td><td>Probably too light for the mapping and the compliance checks. Something stronger is needed where the coding and the traceability are decided.</td></tr>
      <tr><td>Opus 4.8, high effort</td><td>Nearly everything</td><td>The workhorse for the whole set. One known habit had to be controlled for in the instructions: a tendency to overly complex language, which other users had reported too.</td></tr>
      <tr><td>Fable 5</td><td>Not warranted</td><td>Perhaps at the mapping phase, but even that is not complicated for the model. There is a difference between complicated, difficult, and plain painful: onerous, busy knowledge work. Mapping is the third kind. It is tedious for a person, not hard for Claude.</td></tr>
    </tbody>
  </table></div>
  <div class="tblwrap"><table class="tbl">
    <thead><tr><th>Work</th><th>Time</th><th>What the time went on</th></tr></thead>
    <tbody>
      <tr><td>ICTCBL322, the first unit</td><td>about 4.5 hours</td><td>The original folder set-up; sourcing, engineering and cleaning the context files; the initial instructions; then the mapping and tools themselves. Most of this is done once.</td></tr>
      <tr><td>The six remaining units</td><td>about 8 hours all up</td><td>Mapped, tooled and pre-validated on 23 August 2026; Word sets, workbooks and v2 matrices on 30 August 2026. Set-up already existed; each unit added only its own folder.</td></tr>
      <tr class="tbl__total"><td>Seven units</td><td>about 12.5 hours in total</td><td>Set-up and the model unit took more than a third of it; the other six units averaged under an hour and a half each.</td></tr>
    </tbody>
  </table></div>

  <h3>Give it the goal, not just the step</h3>
  <p>With the newer models, a stated long-term goal in the prompt works as an optimiser. Even when the work is prompted one phase at a time, with a person checking each step, the model should be told where it is all headed and what the finished set looks like. The workspace brief opens with exactly that:</p>
  <div class="rule">
    <p class="rule__k">The goal, from the workspace CLAUDE.md</p>
    <p>CDU is having the ACMA Open Cabler units added to its scope of registration. To progress the change-of-scope application for the Advanced Cabler Registration Skill Set (ICTSS00086), every unit needs a full set of assessment resources at the quality standard already reached for ICTCBL322, whose finished outputs are the model for the set. For each unit that means, in order of production: an Assessment Mapping Matrix, the assessment tools with their Assessor Guide, a Student Unit Guide holding each assessment task, pre-validation findings, and a Student Workbook for the Brambling learning shell; produced first in Markdown, then populated into CDU's official Word templates.</p>
  </div>
  <p>Twelve months ago this would have been too much for a frontier model. Tasks had to be broken into staged sections and chained, with the person carrying the overall state between them. This time the phased breakdown was mostly for the person, a way to keep track of what was happening. Claude held the full length and breadth of the task: it stayed on top of every outstanding edit to every corresponding document, and it reminded, relentlessly, whenever something had been missed. The phases on this page are the human's map of the work, not the limit of what the model can hold.</p>
</section>

<!-- ============================================================ phase 1 -->
<section class="sec" id="phase-1">
  <h2><span class="sec__n">Phase 1</span>Map the unit <span class="sec__skill">cdu-assessment-mapping</span></h2>
  <p class="produces"><b>Produces</b> the Assessment Mapping Matrix for one unit, in the v7 structure, as a Markdown file in the unit's Mapping outputs folder, with a mapping build report beside it.</p>

  <h3>What goes in</h3>
  <ul>
    <li>The unit's two register PDFs.</li>
    <li>The unit research file.</li>
    <li>The business case, for cohort and contextualisation.</li>
    <li>The skill's own files: the Matrix v7 template as assets, in Markdown and Word, three reference files and one script.</li>
  </ul>

  <h3>What you do</h3>
  <ol class="steps">
    <li>Connect the workspace folder in Cowork. It reads CLAUDE.md at the root without being asked.</li>
    <li>Check the unit folder: the two PDFs in the register download folder, the research file beside them.</li>
    <li>Prompt, for example: <code>Map ICTCBL303 with cdu-assessment-mapping. Read ICTCBL303_Research_and_NT_Context_20260823.md first.</code></li>
    <li>Claude codes the Performance Evidence and Knowledge Evidence before it maps anything (step 2 of the skill) and shows you the coded list where a dot point could split two ways. Read it. These codes are used in every later file.</li>
    <li>If Claude pauses to ask how far to contextualise, or for which cohort, the answer is in the business case. Point it there.</li>
    <li>Open the matrix. Run down the completeness gate (step 8) and the closing notes (step 10): what could not be mapped, what needs program-area confirmation, what is provisional.</li>
  </ol>

  <h3>The skill file</h3>
  <p>How it was made: ICTCBL322 was mapped by hand with Claude, guided by the how-to-map references and the Matrix v7 template. Each draft was corrected until the matrix was right, v1 on 11 August 2026 and v2 on 15 August once the tools existed and the codes could be checked both ways. Then one create-skill command, and Claude wrote this file from the process it had just followed.</p>
  {skill('cdu-assessment-mapping.md', 'cdu-assessment-mapping', 'The skill as Cowork shows it, copied into the vault on 12 August 2026: the trigger, the description Claude matches a request against, the included files, then the SKILL.md workflow. The three reference files and the script it names sit in the skill folder beside it.')}

  <h3>What came out for ICTCBL322</h3>
  <ul>
    <li>8 Elements and 31 Performance Criteria, copied with the unit's own numbering.</li>
    <li>PE1 to PE9 and KE1 to KE11 coded from the register PDFs, with bundled dot points split into 8a and 8b.</li>
    <li>Every PC, PE and KE given a real reference: an AT1 question number, an AT2 observation item or an AT3 document reference. No ticks.</li>
    <li>Foundation Skills reduced to the unit's own six; Range of Conditions and Assessment Conditions contextualised for NT delivery.</li>
    <li>Closing notes listing what needs program-area confirmation: the lab, the equipment register, the standard editions, the assessor credentials.</li>
  </ul>
  <p>The six remaining units were mapped the same way on 23 August 2026, and every matrix reissued as v2 on 30 August once the workbooks existed and the Student Resource References could point at real pages.</p>

  <h3>What you check</h3>
  <ul>
    <li>The Elements and PCs read exactly as the register PDF does.</li>
    <li>Every PC, PE code, KE code and retained Foundation Skill appears with real notation somewhere in the matrix.</li>
    <li>No cell carries a tick. A hyphen marks a cell deliberately left unmapped.</li>
    <li>The closing notes are honest: anything the skill could not confirm is listed there, not written around.</li>
  </ul>
</section>

<!-- ============================================================ phase 2 -->
<section class="sec" id="phase-2">
  <h2><span class="sec__n">Phase 2</span>Build the tools <span class="sec__skill">cdu-assessment-tool-builder</span></h2>
  <p class="produces"><b>Produces</b> one Markdown file per assessment task, AT1, AT2 and AT3, with their Assessor Guides and a tool build report, in Mapping outputs.</p>

  <h3>What goes in</h3>
  <ul>
    <li>The completed matrix from phase 1.</li>
    <li>The unit text.</li>
    <li>The skill's at-tool-shapes reference, which gives the exact structure of each of CDU's six AT tool types, and its verification script.</li>
  </ul>

  <h3>What you do</h3>
  <ol class="steps">
    <li>Prompt, for example: <code>Build the AT1, AT2 and AT3 files for ICTCBL303 from its matrix with cdu-assessment-tool-builder.</code></li>
    <li>Claude reads the matrix's coded evidence list and its Section 1 and Section 4 tables. Every item number the matrix uses has to appear in the tool it names, with the same codes.</li>
    <li>It writes one file per task, to the shape in at-tool-shapes.md. Near the top of each file it states that the content is an original first draft, not a transcription of an approved instrument.</li>
    <li>It runs <code>verify_at_matches_matrix.py</code> against each file. Read the report. Every mismatch is fixed before the file counts as finished. If the matrix is what is wrong, Claude says so rather than patching the tool to match.</li>
    <li>Read each file yourself. The script catches drift between codes, not a weak question or a checklist item that only repeats the PC.</li>
    <li>Open the tool build report for the items left for the SME.</li>
  </ol>

  <h3>The skill file</h3>
  <p>Made the same way as the mapping skill: the ICTCBL322 tools were drafted with Claude, corrected, then the process was written down. The skill's second paragraph records why its verification step exists: the first attempt, drafted from the unit text and eyeballed, had six mismatches.</p>
  {skill('cdu-assessment-tool-builder.md', 'cdu-assessment-tool-builder', 'The SKILL.md text as saved in the vault. The vault copy is followed by the ICTCBL322 AT2 Direct Observation draft used to test the skill; that test document is not reproduced here.')}

  <h3>What each tool holds</h3>
  <div class="tblwrap"><table class="tbl">
    <thead><tr><th>Tool</th><th>CDU template</th><th>What the skill writes</th><th>ICTWHS204, for scale</th></tr></thead>
    <tbody>
      <tr><td>AT1 Quiz</td><td>Questioning v2.1</td><td>A genuine question for every Knowledge Evidence item the matrix gave a Q number, with a benchmark answer. Safety-critical knowledge gets one question by default and an optional second, marked optional, for the SME to keep or remove.</td><td>21 questions</td></tr>
      <tr><td>AT2 Observation</td><td>Direct Observation v2.1</td><td>One comprehensive observed job, repeated only where a Performance Criterion requires it. Each PC phrased as an observable action with the PE codes the matrix assigned, and a benchmark so two assessors judge the same performance the same way.</td><td>33 items</td></tr>
      <tr><td>AT3 Portfolio or Project</td><td>Portfolio v2.1 or Project v2.1</td><td>What each required document must contain, specific enough for a student to produce and an assessor to judge, tied to the PE and PC the matrix assigned. ICTCBL247's AT3 is a Project; ICTTEN208 is a two-task unit with no AT3.</td><td>4 documents</td></tr>
      <tr><td>Assessor Guides</td><td>Assessor Guide v7</td><td>Model answers, benchmarks and decision rules, one guide per task, then a standalone guide on the v7 template. By default each task is written once, inside the Student Unit Guide. An invigilated task keeps only its description there; its question paper ships as a separate instrument.</td><td></td></tr>
    </tbody>
  </table></div>

  <h3>What you check</h3>
  <ul>
    <li>The verification report shows no mismatches, in either direction.</li>
    <li>Every question tests the KE item the matrix assigned it, and every benchmark answer says what a satisfactory response covers rather than repeating the question.</li>
    <li>The draft disclosure sits near the top of each file, not in the closing notes.</li>
    <li>Do not build tools for a unit before its mapping exists.</li>
  </ul>
</section>

<!-- ============================================================ phase 3 -->
<section class="sec" id="phase-3">
  <h2><span class="sec__n">Phase 3</span>Pre-validate <span class="sec__skill">cdu-assessment-prevalidation</span></h2>
  <p class="produces"><b>Produces</b> a findings report, UNITCODE_PreValidation_Findings_DATE.md, structured to drop into the Pre-Assessment Validation Report section of CDU's VET Unit and Pre-Assessment Validation form.</p>

  <h3>What goes in</h3>
  <ul>
    <li>The unit text, the matrix and the tools.</li>
    <li>The learning resource where it exists, so the Student Resource References can be checked.</li>
    <li>The how-to-map references, and the skill's three reference files: the traceability checks, the Rules of Evidence checklist and the report template.</li>
  </ul>

  <h3>What you do</h3>
  <ol class="steps">
    <li>Prompt, for example: <code>Pre-validate ICTCBL303, its matrix and its tools, with cdu-assessment-prevalidation.</code></li>
    <li>Claude lists what is present against the resource suite CDU expects for a unit: Student Unit Guide, assessment tasks, Assessor Guide, Student Assessment Agreement, Assessment Summary, session plans, RPL kit, learning resources. It asks which missing items are out of scope for this review. Answer once.</li>
    <li>It re-codes the Performance Evidence and Knowledge Evidence from the unit text on its own, without trusting the matrix, and compares. A mismatch is a finding.</li>
    <li>It checks traceability both ways: every matrix reference resolves to a real item in the tool, and every tool item traces back to a mapped requirement.</li>
    <li>It applies the Principles of Assessment and the Rules of Evidence to each tool, and checks that each Assessment Condition is answered with a concrete statement, not a restatement.</li>
    <li>Read the report: the verdict, the findings register (a stable ID, the area, the Standard, a severity, the finding, a recommendation), the "Still to do" checklist, and the suggested fixes drafted as replacement text you can lift.</li>
    <li>Decide what is fixed now and what is the SME's. Template population is not held back for open findings; that was the readiness-bar decision of 23 August 2026.</li>
  </ol>

  <h3>The skill file</h3>
  <p>Made the same way: the ICTCBL322 pack was pre-validated with Claude against the ASQA references, corrected, then written down. This is the desk review that gets a unit ready for the independent Assessment Panel Review; it is not that review, and it never marks student work.</p>
  {skill('cdu-assessment-prevalidation.md', 'cdu-assessment-prevalidation', 'The SKILL.md text as saved in the vault, with its frontmatter. The three reference files it names sit in the skill folder beside it.')}

  <h3>What came out</h3>
  <ul>
    <li>Findings reports for all six remaining units on 23 August 2026, each re-coded independently from its register PDFs.</li>
    <li>For ICTWHS204 that meant 11 Elements, 36 Performance Criteria, 10 Performance Evidence items, 21 Knowledge Evidence items and 6 Foundation Skills, confirmed against the matrix both ways.</li>
    <li>ICTCBL247 was re-validated the same day for set parity; its v2 findings supersede v1 and add two low findings.</li>
  </ul>

  <h3>What you check</h3>
  <ul>
    <li>Severity reflects what blocks delivery. High blocks a defensible sign-off; Medium must be resolved but need not block early work; Low is a refinement or a confirmation.</li>
    <li>The "Still to do" list is complete enough to work from. It is the handover to the SME.</li>
    <li>Strengths listed are ones that bear on validation, not conformance to house style.</li>
  </ul>
</section>

<!-- ============================================================ phase 4 -->
<section class="sec sec--slide" id="phase-4">
  <div class="slide">
    <div class="slide__left">
      <h2 class="slide__title">Populate the templates</h2>
      <p class="slide__id"><b>Phase 4</b>cdu-unit-template-populator</p>
      <p class="slide__text">One folder per unit. The scaffolding is set up once. The only new input is the unit's own download from the National Training Register. Everything else in the folder was written by the phases above.</p>
      <p class="slide__text">Four checks, all of them, every time: schema validation against the original template; render every page to an image and actually look at it; a placeholder scan with zero hits; a completeness cross-check against the source Markdown, every Element, PC, PE, KE, question, checklist item and document reference present, none duplicated.</p>
    </div>
    <div class="slide__right">
{CTREE}
    </div>
  </div>
  <p class="produces"><b>Produces</b> the Word documents on CDU's own templates, in the unit's Populated Word templates folder: the Assessment Mapping Matrix, the Student Unit Guide, the standalone Assessor Guide and each assessment instrument.</p>

  <h3>What goes in</h3>
  <ul>
    <li>The completed Markdown from phases 1 to 3.</li>
    <li>The CDU templates in the TAFE Templates folder.</li>
    <li>The skill's helper script, docx_template_tools.py, and its catalogue of what each template hides.</li>
  </ul>

  <h3>What you do</h3>
  <ol class="steps">
    <li>Settle the open choices once, before the build: team names, whether optional sections are drafted or left blank, and the readiness bar. Anything an SME must supply is left blank or marked TBC. No prose caveats go into the documents.</li>
    <li>Prompt, for example: <code>Populate the CDU templates for ICTCBL303 from its Mapping outputs with cdu-unit-template-populator.</code></li>
    <li>Claude copies the template to a working folder and inspects the copy before planning: the body element sequence, every table's merged cells, the checkbox, dropdown and date-picker controls, the highlighted fill-me runs, the headers, footers and anchored logos.</li>
    <li>It builds with a script through the skill's helpers. It never types into the document by hand, and never regenerates a lookalike from scratch.</li>
    <li>Four checks, every file: schema validation against the original template; every page rendered to an image and looked at; a placeholder scan with zero hits; a completeness cross-check against the source Markdown, every Element, PC, PE, KE, question, checklist item and document reference present, none duplicated.</li>
    <li>Open the rendered pages yourself. The file is named UNITCODE_DocumentName_vN_YYYYMMDD.docx, saved to the unit's populated-templates folder, and the chat summary says what was filled, what was left blank on purpose and what still needs confirmation.</li>
  </ol>

  <h3>The skill file</h3>
  <p>The ICTCBL322 documents were populated first, and the traps found on the way were written into the skill's quirks catalogue. ICTCBL303 was then built end to end as the pattern on 30 August 2026, and the other five units followed it the same day.</p>
  {skill('cdu-unit-template-populator.md', 'cdu-unit-template-populator', 'The SKILL.md text as saved in the vault, with its frontmatter.')}
  <p>The catalogue of template quirks the skill reads first is shown in full in <a href="#markdown">the interlude on Markdown</a>.</p>

  <h3>The seven units</h3>
  <div class="tblwrap"><table class="tbl">
    <thead><tr><th>Unit</th><th>Title</th><th>NT nominal hours</th><th>Note</th></tr></thead>
    <tbody>
      <tr><td>ICTCBL322</td><td>Install, test and terminate optical fibre cable on customer premises</td><td>40</td><td>Built first, by hand with Claude; the model for the set</td></tr>
      <tr><td>ICTCBL247</td><td>Install, maintain and modify customer premises communications cabling: ACMA Open Rule</td><td>100</td><td>AT3 is a Project</td></tr>
      <tr><td>ICTCBL301</td><td>Install, terminate and certify structured cabling installation</td><td>50</td><td></td></tr>
      <tr><td>ICTCBL303</td><td>Install and terminate coaxial cable</td><td>20</td><td>Pattern unit for phase 4; 24 files written by the pipeline</td></tr>
      <tr><td>ICTCBL323</td><td>Test cables and systems on customer premises</td><td>40</td><td></td></tr>
      <tr><td>ICTTEN208</td><td>Use electrical skills when working with telecommunications networks</td><td>40</td><td>Two-task unit</td></tr>
      <tr><td>ICTWHS204</td><td>Follow work health and safety and environmental policy and procedures</td><td>40</td><td></td></tr>
      <tr class="tbl__total"><td></td><td>Seven units</td><td>330</td><td>Mapped, tooled and pre-validated 23 August 2026; Word sets, workbooks and v2 matrices 30 August 2026</td></tr>
    </tbody>
  </table></div>
</section>

<!-- ============================================================ phase 5 -->
<section class="sec" id="phase-5">
  <h2><span class="sec__n">Phase 5</span>Illustrate <span class="sec__skill">brambling-technical-illustrations, in ChatGPT Codex</span></h2>
  <p class="produces"><b>Produces</b> the technical diagrams the student workbooks name, as PNG files with an image register and a proof sheet per batch, one working folder per unit; and the audit of the licensed ICTTEN202 workbook's images.</p>

  <h3>Setting up Codex: a mini folder and a brief</h3>
  <p>Codex knew nothing about the project, so the first job was context engineering: give it just the amount of information it needed and no more. That was a small folder holding two things, the student workbook pages for the unit and the diagram recommendations Claude had written for each Element, plus a short set of directives on what to optimise for: accuracy; technical accuracy; clear labelling; wires going to and from the right holes, which image generation gets wrong easily. The skill was then created from that set-up the same way the Cowork skills were: run the job, correct it, have the agent write down the method.</p>

  <h3>What goes in</h3>
  <ul>
    <li>The student workbook pages for the unit.</li>
    <li>The DiagramRecommendations file each workbook Element carries, written by Claude alongside the workbook pages, describing every diagram that Element needs.</li>
    <li>The directives: accuracy, technical accuracy, clear labelling, wires to and from the right holes.</li>
    <li>The master list, SME Diagrams and Illustrations to source.md: 214 recommendations across the seven units, 113 of them Essential.</li>
    <li>For ICTTEN202, the licensed workbook itself: 174 embedded images, 130 of them under 400 pixels wide.</li>
    <li>Manufacturer documentation and equipment references where recognition matters.</li>
  </ul>

  <h3>What you do</h3>
  <ol class="steps">
    <li>In ChatGPT Codex with the skill installed, attach the unit's mini folder: workbook pages and the recommendations file.</li>
    <li>Prompt with one of the skill's own typical requests, for example: <code>Create the 14 ICTCBL322 Element 1 draft illustrations from the attached project.</code> or <code>Audit ICTTEN202 TRCP32 learning images and propose replacements, without drawing yet.</code></li>
    <li>Codex reads the recommendation and the whole surrounding workbook section, then prepares a short brief per image: the teaching point, the visual method and why, the recognition features, the exact labels, the references.</li>
    <li>It chooses the method by teaching purpose: clear text graphics for comparisons and flows; photographs or reference-based realistic illustration for equipment and worksites, where a student has to recognise the real thing; precise schematics for hidden mechanisms, connections and geometry.</li>
    <li>It keeps variable values symbolic unless verified, and marks anything it cannot establish as needs-clarification rather than drawing it.</li>
    <li>Round one lands the drafts in the unit's drafts folder and writes the proof sheet: a draft image review gallery with one card per image carrying its PC, whether it is Essential or Supporting, its caption, and its alternative text and production notes.</li>
    <li>Round two: ask the model to verify and audit every draft for accuracy and technical clarity. In this build about half of the round-one drafts failed the model's own check and were redrawn.</li>
    <li>Go through every image on the proof sheet yourself, before any SME sees it, with two yes-or-no questions: can I see what is going on here; are the labels actually pointing at things in the picture. On a no, order the model to <code>verify for clarity</code> or <code>audit for labelling</code>. Either command makes the Codex model (Sol 5.6, at the time of the build) open the illustration itself and check it against the directives for technical accuracy. Then check where every wire runs and what it connects to. Most of the illustration time went here, iterating over small visual fixes.</li>
    <li>SME review before anything is approved. The model's verification pass is not approval. When the batch is confirmed usable, the approved images go to the unit's Brambling Images folder as PNG, with no status tag in the artwork: vector masters exported at 2000 pixels wide, photographic originals kept at their own resolution.</li>
  </ol>

  <h3>What went wrong, and what the second pass is for</h3>
  <ul>
    <li><b>Vector by default.</b> The model kept choosing a vector diagram where a photograph would teach better, even for equipment and handling a student has to recognise on a bench. The ICTCBL247 draft below is the example: cable bend radius and dragging a cable over an edge are things a student needs to see, not a symbol for. That is why every image gets a second, verifying pass, and why the skill's rule reads "photographs or reference-based realistic illustration for equipment and worksites".</li>
    <li><b>Labels placed arbitrarily.</b> A label would sit near, not on, the part it named. Every image was sent back with the instruction to verify the placement of each label.</li>
    <li><b>Wires heading the wrong way.</b> Where a wire runs, and whether it connects or does not connect, was the other common error. Check every connection against the reference before it goes near a student.</li>
    <li><b>The proof sheet is the workflow.</b> Iterating over the gallery, image by image, took most of the illustration time. Budget for it.</li>
  </ul>

  <figure class="fig fig--wide">
    <img src="assets/draft-ictcbl247-pc4-1.png" width="1600" height="1076" alt="A draft illustration open in the review viewer: Protect cable geometry while installing, ICTCBL247 PC 4.1, a two-panel vector diagram contrasting compliant handling with a sweeping curve against damaging handling with a too-tight bend dragged over an edge; the footer reads R is symbolic, not to scale; a filmstrip of other drafts runs down the left">
    <figcaption>A round-one draft in the review viewer, ICTCBL247 PC 4.1. A completely inappropriate use of a vector diagram: the model's default choice, with the bend radius marked symbolic, not to scale. This one needs to be a photograph.</figcaption>
  </figure>
  <div class="two two--figs">
    <figure class="fig">
      <img src="assets/proof-sheet-ictcbl323-1.png" width="828" height="1172" alt="Draft image review gallery for ICTCBL323, page one: a header stating 27 approved concepts, 21 essential and 6 supporting, with filter chips for All, Essential, Supporting and Elements 1 to 4, then nine image cards, each with its PC number, Essential or Supporting, a title, a caption and a collapsed alternative text and production notes row">
      <figcaption>The proof sheet for ICTCBL323, page one: 27 concepts, 21 Essential and 6 Supporting, with the review instruction at the top. All 27 were confirmed usable on 5 September 2026.</figcaption>
    </figure>
    <figure class="fig">
      <img src="assets/proof-sheet-ictcbl323-2.png" width="802" height="1192" alt="The same review gallery, images 10 to 21: environmental controls, OTDR principle against loss test, OTDR trace features, single-mode and multimode fibre, bidirectional testing, copper test boundaries, wiremap faults, PoE power chain, certification result screen, dB against dBm, marginal results, and measuring optical loss">
      <figcaption>The same proof sheet, images 10 to 21. Each card is checked for equipment recognition, connection accuracy, legibility, and whether the image teaches its caption without the alternative text.</figcaption>
    </figure>
  </div>

  <h3>The skill file</h3>
  <p>Built in ChatGPT Codex the same way the Cowork skills were: run the job, correct it, then have the agent write down the method. Its first version drew everything as vector art. After trial and error the rule that stayed is that the visual method follows the teaching purpose, and that a convincing appearance is not evidence of accuracy.</p>
  {skill('brambling-technical-illustrations.md', 'brambling-technical-illustrations', 'The SKILL.md text as exported from ChatGPT Codex. Its three reference files and three scripts sit in the skill folder beside it.')}

  <h3>What you check</h3>
  <ul>
    <li>Can a non-SME see what is going on in the image, yes or no. If no, it goes back.</li>
    <li>The visual method fits the teaching purpose: a photograph or realistic illustration where a student must recognise the real thing, a diagram where a diagram teaches.</li>
    <li>Every label points clearly at the thing it names.</li>
    <li>Every wire runs where it should and connects, or does not connect, as the reference says.</li>
    <li>Equipment is drawn with the features that tell one tool from another; no generic box-and-circle icons.</li>
    <li>No DRAFT, FINAL or review tag appears in the image itself. Filenames, folders and the register carry status.</li>
    <li>The register records the source edition and page for every verified detail, and a separate needs-clarification list.</li>
    <li>An SME has reviewed the batch before it is confirmed usable.</li>
  </ul>
</section>

<!-- ============================================================ stepping in -->
<section class="sec" id="stepping-in">
  <h2><span class="sec__n">Notes</span>Where the person steered</h2>
  <p>Three times the person overruled the machine. Each one became a rule in the brief.</p>

  <div class="story">
    <div>
      <h3>Scope creep, the cautious kind.</h3>
      <p>Halfway through the pipeline, Claude began logging the missing RPL position and the unsighted assessor credentials as severe blockers, run after run. Those items were already known and belong to the program area.</p>
      <p>The fix was one paragraph in CLAUDE.md. Build to the ICTCBL322 bar and no further. Where a value is missing, leave it blank or write TBC. The known open items are noted once and are not re-documented as running caveats.</p>
    </div>
    <figure class="fig"><img src="assets/cowork-task-list.png" width="280" height="557" alt="Cowork's progress panel for the ICTCBL247 build: two tasks struck through, six queued, ending with aligning the unit brief with the readiness-bar wording"><figcaption>Cowork, 24 August 2026: the task list after the scope note.</figcaption></figure>
  </div>

  <div class="story">
    <div>
      <h3>Literal instructions.</h3>
      <p class="q">"Where is the Word doc for the AT1 Questioning?"</p>
      <p>It had never been asked for. The model unit had three populated documents, so the agent treated a fourth as outside the precedent, and said so rather than guessing. The answer became a standing rule. By default, every task is written once inside the Student Unit Guide. An invigilated task keeps only its description there, and its question paper becomes a separate instrument, because students must not preview the questions.</p>
    </div>
    <figure class="fig"><img src="assets/cowork-at1-instrument.png" width="656" height="1039" alt="Cowork conversation: Claude explains that the AT1 Questioning instrument was not part of the ICTCBL322 precedent and asks whether to build it; the reply sets the rule for invigilated tasks"><figcaption>Cowork, 24 August 2026: the AT1 instrument exchange.</figcaption></figure>
  </div>

  <div class="story">
    <div>
      <h3>Read the plan before the build.</h3>
      <p>Before a large run, ask for the plan in plan mode and read it. The plan for the standards research and the instrument build named two research agents with a cross-check, a build order with ICTCBL303 first as the pattern for review, and the verification for every step. Reading the plan is where the scope gets set, and it is also where you catch the machine being helpful in the wrong direction.</p>
    </div>
    <figure class="fig"><img src="assets/cowork-progress-ictcbl247.png" width="625" height="461" alt="Cowork narrating its own progress: loading the populator skill, reading the pre-validation findings that specify the missing pieces, inspecting the ICTCBL322 worked example before building ICTCBL247"><figcaption>Cowork: the run narrating what it reads before it writes.</figcaption></figure>
  </div>
</section>

<!-- ============================================================ handover -->
<section class="sec" id="handover">
  <h2><span class="sec__n">Notes</span>What the SME and program area still supply</h2>
  <p>Every output is a draft written to a standard and labelled where it is uncertain. A person reviews it and signs it off.</p>
  <ul class="handover">
    <li><b>Resourcing facts.</b> The lab name, room and fitout; the equipment register for each unit; the named assessor's credentials. These populate the Assessment Conditions and only the program area can supply them.</li>
    <li><b>Standard editions.</b> The current editions are named and cited in the SME To Do: AS/NZS 3000:2018 with amendments, AS/NZS 11801.1:2019, AS 1367:2023, IEC 61280-4-1 and 4-2. What remains is to confirm CDU adopts them, and to set the two field-tester limit sets for ICTCBL301 and ICTCBL323.</li>
    <li><b>Judgement calls, per unit.</b> Sign off the drafted AT3 scenario and building plans for ICTCBL247; decide whether the OTDR event types are enumerated in ICTCBL323; keep or remove the optional second safety question in each quiz.</li>
    <li><b>Review of every draft.</b> The pack awaits curriculum SME review, then Team Leader approval and the Assessment Panel. The pipeline produces the draft pack; approval stays with people.</li>
  </ul>
</section>

<!-- ============================================================ next unit -->
<section class="sec" id="next-unit">
  <h2><span class="sec__n">Notes</span>The next unit</h2>
  <ol class="steps">
    <li>Copy a finished unit folder as the template and empty its output folders.</li>
    <li>Download the unit's two PDFs from training.gov.au into the register download folder.</li>
    <li>Rename the folder to the unit code.</li>
    <li>Write the unit's research file, or ask Claude to, before any skill runs.</li>
    <li>Point Cowork at the workspace and give it the first prompt.</li>
    <li>Run phases 1 to 5 in order. Do not start a phase before the one before it has been read.</li>
  </ol>
  <div class="prompt">
    <p class="prompt__k">First prompt</p>
    <p>Read CLAUDE.md and the skills file, then tell me what is already complete for this unit and what is still outstanding.</p>
  </div>

  <footer class="foot">
    <p><span class="mark">NTellWorldInk</span><br>Course materials © Charles Darwin University. TAFE ICT, Cyber Security and Digital. RTO Provider No: 0373.</p>
    <p>Last updated 6 December 2026.<br><a href="/client-access/">Course access</a> · <a href="#top">Back to the top</a></p>
  </footer>
</section>
{THEME3}
</main>
</div>

<script src="doc.js"></script>
</body>
</html>
'''

open(OUT, 'w').write(page)
print('wrote', OUT, len(page), 'bytes')
