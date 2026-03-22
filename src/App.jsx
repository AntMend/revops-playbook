import { useState, useEffect, useRef, useMemo } from "react";

const DIMENSIONS = [
  { id: "data", name: "Data Foundation & Quality", icon: "◆", color: "#6366f1" },
  { id: "pipeline", name: "Pipeline Management & Forecasting", icon: "◈", color: "#06b6d4" },
  { id: "lead", name: "Lead to Revenue Process", icon: "◇", color: "#10b981" },
  { id: "stack", name: "Tech Stack & Integration", icon: "⬡", color: "#f59e0b" },
  { id: "reporting", name: "Reporting & Analytics", icon: "◎", color: "#ef4444" },
  { id: "alignment", name: "Cross Functional Alignment", icon: "⬢", color: "#a855f7" },
];

const LEVELS = [
  { level: 1, name: "Reactive", tag: "Ad hoc" },
  { level: 2, name: "Defined", tag: "Foundational" },
  { level: 3, name: "Optimized", tag: "Scalable" },
  { level: 4, name: "Predictive", tag: "World class" },
];

const QUESTIONS = [
  { id: "q1", dimension: "data", text: "Where does your customer and deal information primarily live?", options: [
    { text: "In spreadsheets, emails, or individual reps' heads. Everyone has their own version", level: 1 },
    { text: "We have a CRM but not everyone uses it consistently, and data lives in other places too", level: 2, tooltip: "CRM: Central software for managing customers and sales, like Salesforce or HubSpot" },
    { text: "The CRM is our primary source and there are clear rules about what gets recorded and how", level: 3 },
    { text: "The CRM feeds a data warehouse and the entire org works from a single source of truth", level: 4, tooltip: "Data warehouse: A centralized database that unifies information from multiple systems" },
  ]},
  { id: "q2", dimension: "data", text: "How clean is your contact and company data?", options: [
    { text: "Honestly, there are lots of duplicates, empty fields, and outdated records. I couldn't tell you how many real contacts we have", level: 1 },
    { text: "We clean things up when someone flags a problem, but there's no regular process", level: 2 },
    { text: "We have validation rules and run periodic quality audits", level: 3, tooltip: "Validation rules: Automatic rules that prevent saving incomplete or badly formatted data" },
    { text: "We monitor data quality in real time with automatic alerts when something degrades", level: 4 },
  ]},
  { id: "q3", dimension: "data", text: "When someone asks \"How many active customers do we have?\" what happens?", options: [
    { text: "Everyone gives a different number depending on where they look", level: 1 },
    { text: "We can probably pull it from the CRM, but it takes a while and might not be 100% accurate", level: 2 },
    { text: "There's a dashboard where that's answered in seconds and everyone trusts that number", level: 3 },
    { text: "That and much more is available in real time, segmented by cohort, region, product, etc.", level: 4 },
  ]},
  { id: "q4", dimension: "data", text: "Who is responsible for maintaining data quality?", options: [
    { text: "Nobody specifically. It's everyone's responsibility (which in practice means nobody's)", level: 1 },
    { text: "An admin or manager handles it when they can, but it's not their primary role", level: 2 },
    { text: "There's a person or team with clear ownership of data quality and defined processes", level: 3 },
    { text: "We have a formal data governance program with ownership assigned for each data type", level: 4, tooltip: "Data governance: A set of policies, roles, and processes that ensure data is managed as a strategic asset" },
  ]},
  { id: "q5", dimension: "pipeline", text: "How are your sales stages defined?", options: [
    { text: "They're not clearly defined. Each rep manages deals their own way", level: 1 },
    { text: "We have stages in the CRM (prospecting, demo, proposal, etc.) but the criteria for moving deals between them are vague", level: 2 },
    { text: "Each stage has clear exit criteria that the team follows consistently", level: 3, tooltip: "Exit criteria: Specific conditions that must be met before advancing a deal to the next stage" },
    { text: "Criteria are validated with historical data and recalibrated periodically based on what best predicts close", level: 4 },
  ]},
  { id: "q6", dimension: "pipeline", text: "How do you predict how much you'll sell this quarter?", options: [
    { text: "The sales leader gives their best estimate based on gut feeling and experience", level: 1 },
    { text: "We sum deal values in pipeline multiplied by each stage's probability", level: 2, tooltip: "E.g., if a deal in demo stage has a 30% historical close rate, we count 30% of its value" },
    { text: "We use multiple methods (historical, bottom up, weighted) and compare them to triangulate", level: 3, tooltip: "Triangulate: Combining different prediction methods to arrive at a more reliable figure" },
    { text: "We have models that analyze signals from each deal (engagement, time in stage, buyer profile) to generate probabilistic forecasts", level: 4 },
  ]},
  { id: "q7", dimension: "pipeline", text: "How often do you review pipeline health as a team?", options: [
    { text: "Only when the VP/director asks or when quarter end is approaching", level: 1 },
    { text: "There's a weekly meeting but it's more of a deal by deal review than a pipeline metrics analysis", level: 2 },
    { text: "Weekly pipeline reviews with coverage, velocity, and stage conversion metrics", level: 3, tooltip: "Coverage: Ratio between total pipeline value and quota. E.g., 3x coverage means $3 in pipeline for every $1 of quota" },
    { text: "Reviews with automatic deal scoring, stalled deal alerts, and real time trend analysis", level: 4, tooltip: "Deal scoring: An algorithm assigned score predicting each deal's probability of closing based on multiple signals" },
  ]},
  { id: "q8", dimension: "pipeline", text: "How much does your sales forecast deviate from actual results?", options: [
    { text: "We don't measure it, or it deviates quite a bit, more than 30%", level: 1 },
    { text: "We're off by 20 to 30%, sometimes we nail it, sometimes we don't", level: 2 },
    { text: "We're generally within 10 to 20% and improving our accuracy over time", level: 3 },
    { text: "Consistently within 10% with a continuous improvement process for forecast accuracy", level: 4 },
  ]},
  { id: "q9", dimension: "lead", text: "How do you decide when a lead is ready for sales to contact?", options: [
    { text: "Marketing passes leads when it feels right, or sales hunts in the database directly. No clear criteria", level: 1 },
    { text: "We have a basic definition of when a lead is 'qualified' but it's not always followed or understood the same way", level: 2 },
    { text: "There's a lead scoring system that determines when leads go to sales, reviewed regularly", level: 3, tooltip: "Lead scoring: Automatic scoring based on demographics and behavior. E.g., visiting the pricing page adds points" },
    { text: "Predictive scoring that learns from closed deals, with continuous calibration and a feedback loop between marketing and sales", level: 4 },
  ]},
  { id: "q10", dimension: "lead", text: "What happens when marketing passes a lead to sales?", options: [
    { text: "Someone sends an email/Slack or the rep discovers it in the CRM. There's no formal process", level: 1 },
    { text: "There's a defined process but response time varies wildly and isn't measured", level: 2 },
    { text: "Automatic routing with response time SLAs measured on a live dashboard", level: 3, tooltip: "Routing: Automatic assignment of leads to the right rep based on territory, size, or industry. SLA: Maximum agreed response time, e.g. under 4 hours" },
    { text: "Intelligent routing by multiple criteria, SLAs with automatic breach alerts, and conversion metrics by source/rep/segment", level: 4 },
  ]},
  { id: "q11", dimension: "lead", text: "How is the relationship between marketing and sales regarding leads?", options: [
    { text: "Tense. Sales says leads are bad, marketing says sales doesn't work them", level: 1 },
    { text: "There's communication but each team still measures different things with no shared view", level: 2 },
    { text: "Regular calibration meetings, shared metrics, and a clear feedback process from sales on lead quality", level: 3 },
    { text: "Teams fully aligned with multi touch attribution, joint campaign optimization, and shared revenue goals", level: 4, tooltip: "Multi touch attribution: A model that distributes sales credit across all customer touchpoints, not just the first or last" },
  ]},
  { id: "q12", dimension: "lead", text: "Can you measure how much it costs to acquire a customer and how much they're worth over time?", options: [
    { text: "Not really. We know what we spend and how many leads come in, but connecting that to revenue is very difficult", level: 1 },
    { text: "We have a rough idea of CAC and LTV but don't fully trust the accuracy", level: 2, tooltip: "CAC: Customer Acquisition Cost, total cost to acquire a new customer. LTV: Lifetime Value, estimated total revenue a customer generates over their entire relationship" },
    { text: "CAC and LTV calculated by segment/channel with reliable data, updated monthly", level: 3 },
    { text: "Complete unit economics (CAC, LTV, payback period, LTV:CAC ratio) by cohort, segment, and channel, with trending and prediction", level: 4 },
  ]},
  { id: "q13", dimension: "stack", text: "How were your current tools chosen?", options: [
    { text: "Each team adopted their own tools as needed. There was no coordinated decision", level: 1 },
    { text: "There's a main stack but tools were added without evaluating overlap much", level: 2 },
    { text: "The stack was evaluated and rationalized. We know what tools we have, why, and who uses them", level: 3 },
    { text: "Continuous ROI evaluation per tool, formal approval process for new tools, and annual full stack review", level: 4 },
  ]},
  { id: "q14", dimension: "stack", text: "How do your systems communicate with each other?", options: [
    { text: "They basically don't. We export/import manually or copy paste between them", level: 1 },
    { text: "Some basic integrations (Zapier, native connectors) but there are gaps and things that break", level: 2 },
    { text: "Robust bidirectional integrations managed with an iPaaS or middleware", level: 3, tooltip: "Bidirectional: Data flows both ways. iPaaS: Integration platform like Workato, Tray.io, or Make that orchestrates data flows" },
    { text: "Event driven architecture where systems react in real time, with a data warehouse as the central hub", level: 4, tooltip: "Event driven: Systems automatically react to real time events, e.g. when a deal changes stage, actions fire in other systems" },
  ]},
  { id: "q15", dimension: "stack", text: "How many tools in your stack would you say are being used to their full potential?", options: [
    { text: "Very few. We have powerful tools but use 10 to 20% of their features", level: 1 },
    { text: "Some are used well, but many are underutilized or overlap with others", level: 2 },
    { text: "Most are well used, there are training programs and we track adoption rates", level: 3, tooltip: "Adoption rates: Percentage of users who actively and consistently use the tool" },
    { text: "Every tool has an owner, usage analytics, continuous training, and what doesn't show ROI gets eliminated", level: 4 },
  ]},
  { id: "q16", dimension: "stack", text: "How many repetitive manual processes does your team have that could be automated?", options: [
    { text: "A lot. Much of the day goes to repetitive manual tasks (data entry, generating reports, moving info between systems)", level: 1 },
    { text: "We've automated some obvious things but plenty of manual processes remain", level: 2 },
    { text: "Most repetitive processes are automated, only those requiring human judgment remain manual", level: 3 },
    { text: "Advanced automation with conditional workflows, error handling, and a prioritized automation roadmap", level: 4 },
  ]},
  { id: "q17", dimension: "reporting", text: "How are reports generated in your organization?", options: [
    { text: "Manually, in spreadsheets, when someone asks for them. Each report is a project in itself", level: 1 },
    { text: "We have basic dashboards in the CRM but for deeper analysis we export to Excel", level: 2 },
    { text: "Self serve dashboards for key metrics with an established reporting cadence", level: 3, tooltip: "Self serve dashboards: Dashboards anyone on the team can consult and filter without asking for help" },
    { text: "Complete analytics stack with automated dashboards, anomaly alerts, and drill down capability", level: 4, tooltip: "Drill down: Navigate from a general metric to the detail, e.g. from total revenue to revenue by product by region by rep" },
  ]},
  { id: "q18", dimension: "reporting", text: "What are the 3 to 5 metrics your entire leadership team looks at every week?", options: [
    { text: "There's no agreed upon set. Each leader looks at their own numbers", level: 1 },
    { text: "There are main metrics (revenue, pipeline, deals) but not everyone looks at the same ones or calculates them the same way", level: 2 },
    { text: "North Star metrics defined, calculated uniformly, and visible to everyone on the same cadence", level: 3, tooltip: "North Star metrics: The 3 to 5 most important metrics all teams use as the primary reference for measuring success" },
    { text: "North Star metrics plus predictive metrics and leading indicators with automatic deviation alerts", level: 4, tooltip: "Leading indicators: Metrics that predict future results, e.g. number of demos this week predicts revenue next month" },
  ]},
  { id: "q19", dimension: "reporting", text: "If the CEO asks \"Why did revenue drop this month?\" how long does it take to answer?", options: [
    { text: "Days. We need to gather data from multiple sources, cross reference it, and build an analysis", level: 1 },
    { text: "Hours. We can check dashboards but usually need additional investigation", level: 2 },
    { text: "Minutes. Dashboards allow drill down to find the root cause quickly", level: 3 },
    { text: "We'd already know before they ask. Automatic alerts would have flagged the anomaly and a preliminary analysis would be ready", level: 4 },
  ]},
  { id: "q20", dimension: "reporting", text: "Can you measure the impact of a marketing campaign on closed revenue?", options: [
    { text: "Not really. We know what we spent and how many leads came in, but connecting that to revenue is very difficult", level: 1 },
    { text: "We have basic attribution (first touch or last touch) but we know it's imprecise", level: 2, tooltip: "First touch: All credit to the customer's first interaction. Last touch: All credit to the last action before purchase" },
    { text: "A multi touch attribution model that distributes credit reasonably across channels", level: 3 },
    { text: "Sophisticated multi touch attribution with A/B testing of models and ability to measure incremental impact per campaign/channel", level: 4 },
  ]},
  { id: "q21", dimension: "alignment", text: "How often do Marketing, Sales, and Customer Success leaders meet to discuss revenue?", options: [
    { text: "Only when there's a problem or at the end of the quarter", level: 1 },
    { text: "There are periodic meetings but they tend to be one way updates rather than collaborative work", level: 2 },
    { text: "Regular revenue team meetings with a structured agenda, shared metrics, and action items", level: 3 },
    { text: "Continuous unified planning. All three teams co design the GTM strategy and adjust together", level: 4, tooltip: "GTM (Go To Market): The coordinated strategy for bringing the product to market, including marketing, sales, and customer success" },
  ]},
  { id: "q22", dimension: "alignment", text: "How are goals aligned across teams?", options: [
    { text: "Each team has its own disconnected KPIs. Marketing measures leads, sales measures revenue, CS measures churn separately", level: 1 },
    { text: "There's some shared high level goal but day to day each team optimizes for their own metrics", level: 2 },
    { text: "Shared OKRs with a clear cascade from revenue goals to each team's metrics", level: 3, tooltip: "OKRs: Objectives and Key Results, a goal framework where each objective has measurable key results" },
    { text: "Incentive model aligned to shared revenue, with variable compensation tied to cross functional objectives", level: 4 },
  ]},
  { id: "q23", dimension: "alignment", text: "What role does RevOps (or whoever fills that function) play in your organization?", options: [
    { text: "It doesn't exist as a function. A bit of everyone does it, or Sales Ops handles things reactively", level: 1 },
    { text: "There's someone or a small team, but their primary role is technical support (fixing the CRM, making reports when asked)", level: 2 },
    { text: "RevOps is a recognized function that facilitates processes, manages the stack, and has a voice in operational decisions", level: 3 },
    { text: "RevOps has a seat at the strategy table, participates in planning, and is seen as a growth enabler, not just support", level: 4 },
  ]},
  { id: "q24", dimension: "alignment", text: "When a new initiative launches (new product, new market, pricing change), how is it coordinated?", options: [
    { text: "Each team finds out their own way and adapts as they can. There's usually initial confusion", level: 1 },
    { text: "There's a kickoff but cross functional execution depends on goodwill and manual follow up", level: 2 },
    { text: "Launch playbooks with clear roles, timelines, and cross functional checkpoints", level: 3 },
    { text: "GTM launch framework with templates, automations, structured post mortems, and iterative improvement based on previous launches", level: 4 },
  ]},
];

const RECOMMENDATIONS = {
  "data-1": { hook: "You're flying blind and the terrain is mountainous.", body: "Your team makes decisions every day, but the data behind those decisions is unreliable or nonexistent. Each person works from their own version of reality. This isn't a technical problem. It's a business problem that bleeds into every decision, every forecast, every deal review.", actions: ["Designate ONE system as the source of truth (your CRM). Not tomorrow, this week. As long as spreadsheets compete with the CRM, the CRM loses.", "Define the 10 to 15 minimum required fields for contacts and deals. Not 50, not 30. The bare minimum to know who the customer is and where the deal stands.", "Run an initial purge: eliminate obvious duplicates and records with no activity in 12+ months.", "Assign a 'data champion', one person who is the go to for data issues, even if it's not their full time role."], metric: "% of required fields completed on open deals. If you can't measure it today, that's exactly the problem." },
  "data-2": { hook: "You have the foundation, but the house has leaks.", body: "The CRM exists and people use it, which already puts you ahead of many. But 'it's used' doesn't mean 'it's used well.' Data goes in, yes, but with inconsistencies that accumulate silently. Today it seems manageable. In 6 months, you'll discover the dataset is corrupted in ways you didn't expect.", actions: ["Implement validation rules in the CRM: phone formats, valid emails, required fields per deal stage. The system shouldn't let anyone save garbage.", "Schedule a light monthly audit: duplicates created, empty fields on closed deals, contacts with no activity. 30 minutes a month prevents hours of cleanup later.", "Document your conventions: how companies are named, what goes in each field, what each picklist value means.", "Start measuring data quality with a simple metric: % of 'complete' records by your criteria."], metric: "Rate of records that pass validation without manual correction. Target: >90% within 3 months." },
  "data-3": { hook: "Your database is solid. Now turn it into a strategic asset.", body: "You're in an enviable position: clean data, quality processes, clear ownership. Most companies never get here. But there's a difference between clean data and data that works for you proactively. The next leap is going from 'our data is reliable' to 'our data warns us before we even ask.'", actions: ["Implement real time quality monitoring: alerts when empty field rates spike, when duplicates are created, when a segment's quality degrades.", "Add automated data enrichment: tools like Clearbit, ZoomInfo, or Apollo that keep records current without manual intervention.", "Document data lineage: where each data point comes from, what transformations it goes through, where it's consumed.", "Establish an internal data quality SLA: '95% of records meet quality standards at all times.'"], metric: "Mean time to detect data issues. If it's currently days, the goal is hours." },
  "data-4": { hook: "You're the exception. Your challenge now is making it last without you.", body: "Less than 5% of organizations operate at this level of data maturity. Your risk is no longer quality, it's fragility. What happens if the person who designed the architecture leaves? If the team grows 3x? If another company is acquired with its own stack?", actions: ["Systematize everything in living documentation: runbooks, architecture diagrams, onboarding playbooks for new data team members.", "Design for scale: does your governance framework hold if the company doubles in size? Stress test your processes.", "Share the knowledge: evangelize internally how you got here. Best practices that aren't shared die when people rotate.", "Explore data monetization: are there insights in your data that provide value beyond operations?"], metric: "Time to onboard a new team member until they can operate autonomously. If it's more than 2 weeks, documentation is failing." },
  "pipeline-1": { hook: "You don't have a pipeline. You have a wish list.", body: "If your sales stages have no clear criteria and your forecast is someone's gut feeling, what you call a 'pipeline' is really a collection of opportunities in unknown states. You can't manage what you can't measure, and right now you're measuring hopes.", actions: ["Define 5 to 7 sales stages with concrete, observable exit criteria. Not 'the customer is interested' but 'the customer confirmed budget and timeline in writing.'", "Implement a weekly pipeline review. Simple format: each open deal, what stage it's in, next concrete step, when last contact was made.", "Start measuring the basics: number of deals per stage, total value, average age. Just seeing these numbers weekly will reveal patterns.", "Kill zombie deals: if a deal hasn't had activity in 30+ days with no clear next step, remove it from the pipeline."], metric: "% of deals in pipeline with a documented next step and date. Target: 100%. No exceptions." },
  "pipeline-2": { hook: "You have the skeleton of a pipeline. Now it needs muscle.", body: "The stages exist and the team uses them, but the criteria are soft and the forecast is still more art than science. The risk here is false confidence: 'we have a process' when in reality each rep interprets it differently.", actions: ["Harden exit criteria: for each stage, define 2 to 3 verifiable conditions. A deal doesn't advance until they're met.", "Implement pipeline coverage as a central metric. The general rule is 3x to be healthy, but calibrate with your data.", "Start tracking conversion rates between stages. Where do deals die? That's your bottleneck and your biggest opportunity.", "Add a second forecast method: compare weighted pipeline with each rep's bottom up forecast. The gap is valuable information."], metric: "Forecast variance vs. actual results. Track this quarter over quarter and you should see improvement." },
  "pipeline-3": { hook: "Your pipeline is predictable. Time to make it prescriptive.", body: "You know what's going to happen with reasonable accuracy. That's powerful. But predicting isn't the same as optimizing. The next leap is going from 'we know we'll close X' to 'we know what actions increase X.'", actions: ["Analyze what differentiates deals that close fast vs. those that drag. Is it the buyer profile? Number of stakeholders? Speed of first contact?", "Implement deal scoring based on those variables: each deal gets a visible health score to help prioritize rep time.", "Introduce scenario modeling in your forecast: best case, worst case, committed. This transforms board conversations.", "Start experimenting: what if you change a stage criterion? Treat the pipeline as an optimizable system."], metric: "Forecast accuracy <15% deviation AND the ability to explain why the deviation occurred." },
  "pipeline-4": { hook: "Your pipeline is a machine. Your risk is complacency.", body: "Forecast accuracy >85%, probabilistic models, intelligent deal scoring. You're operating at a level most companies aspire to reach in 3 to 5 years. The danger now is subtle: when everything works, people stop questioning.", actions: ["Schedule quarterly 'model decay reviews': are scoring variables still predictive? Has the sales cycle changed?", "Share your operational edge as a competitive differentiator: in board meetings, fundraising, recruiting.", "Explore adjacent applications: can your pipeline model inform product decisions? Hiring? Market expansion?", "Document the 'why' behind every model. Institutional knowledge in few heads is a single point of failure."], metric: "Stability of forecast accuracy over time. One good quarter is luck; four consecutive is a system." },
  "lead-1": { hook: "Marketing and Sales speak different languages. The customer pays for the translation.", body: "There's no shared definition of what a good lead is. Marketing celebrates volume, sales complains about quality, and meanwhile the good leads go cold waiting for someone to call. Every day without a defined handoff process is revenue evaporating.", actions: ["Sit marketing and sales at the same table and don't get up until you have a written definition of MQL and SQL that both sign off on.", "Define a response SLA: within how many hours must sales contact a qualified lead? Contact probability drops 80% after the first 5 hours.", "Create a simple feedback channel: let sales mark leads as 'good', 'bad', or 'wrong timing' so marketing learns what works.", "Measure one thing: average response time to qualified leads. Just making this metric visible will improve it."], metric: "Average time to first contact after qualification. If you can't measure it, that's the first problem to solve." },
  "lead-2": { hook: "The bridge exists, but it has holes.", body: "There's a process and there are definitions, which is more than many have. But 'it exists' doesn't mean 'it works consistently.' SLAs aren't measured, routing is semi manual, and the lead experience depends on which rep they get and what day of the week it is.", actions: ["Automate routing: lead comes in, gets automatically assigned by criteria. Remove the human factor from distribution.", "Build an SLA compliance dashboard: % of leads contacted within SLA, average response time, by rep and by source.", "Implement a basic lead scoring model: start with simple rules (firmographics + behavior). You don't need ML, you need clear logic.", "Schedule biweekly marketing sales calibration meetings: are the MQLs we're passing converting?"], metric: "Conversion rate MQL to SQL and SQL to Opportunity. These two metrics tell you if the handoff is working." },
  "lead-3": { hook: "The funnel flows. Now you need to see what's under the surface.", body: "Calibrated lead scoring, automatic routing, measured SLAs. Operationally you're strong. But can you say how much it costs to acquire a customer per channel? These questions separate operational execution from strategic intelligence.", actions: ["Implement multi touch attribution. It won't be perfect (it never is), but it's infinitely better than first or last touch.", "Calculate unit economics by segment: CAC, LTV, payback period, LTV:CAC ratio. These numbers belong in every quarterly review.", "Build a capacity model: given your conversion rate per stage and sales cycle, how many leads do you need to hit quota?", "Experiment with predictive scoring: use historical data to identify which early signals predict conversion better than your current rules."], metric: "LTV:CAC ratio by segment. If it's <3:1, you're subsidizing growth that isn't sustainable." },
  "lead-4": { hook: "Your funnel is a Swiss watch. Now export the blueprint.", body: "Predictive scoring, sophisticated attribution, complete unit economics. Your next frontier isn't improving the funnel. It's using funnel intelligence for broader strategic decisions: where to expand, what product to develop, how to position.", actions: ["Connect funnel intelligence with product: which features do the best converting leads ask for?", "Build internal benchmarks the board can use to evaluate new markets before investing.", "Explore experimentation frameworks: A/B test messages, cadences, channels at scale, with statistical rigor.", "Document everything as an exportable playbook: can you replicate your lead to revenue machine in a new market?"], metric: "Ability to predict revenue from a new segment before launch, based on data from analogous segments." },
  "stack-1": { hook: "You have a pile of tools. What you don't have is a system.", body: "Each team picked their own tools, nothing talks to each other, and the glue holding it together is you copy pasting. The real cost isn't the license fees. It's the invisible hours your team spends moving data manually and the decisions made on incomplete information.", actions: ["Do a brutal inventory: list every tool in use, who uses it, what it costs, and what problem it solves.", "Choose a hub: one central system (usually the CRM) where master data lives. Everything else connects to it or gets eliminated.", "Prioritize the 2 to 3 integrations that would eliminate the most manual work.", "Freeze new tool purchases until the current stack is rationalized."], metric: "Weekly hours the team spends manually moving data between systems. Put a number on it and obsess over reducing it." },
  "stack-2": { hook: "The pipes are connected, but they're leaking.", body: "There are integrations, there's a central CRM, there's some automation. But it's fragile: a Zap breaks and nobody notices until someone complains, fields don't sync properly, and adding a new tool is a project in itself.", actions: ["Audit integration reliability: how often do they fail per month? How long until failures are detected?", "Evaluate whether you need an iPaaS instead of point to point integrations. With 5+ integrations, the iPaaS pays for itself.", "Document data flows: what data leaves where, arrives where, and what transformation happens.", "Eliminate redundancies: if two tools do the same thing, kill one. RevOps must be ruthless with what doesn't deliver."], metric: "Number of integration incidents per month and mean time to resolution." },
  "stack-3": { hook: "Your stack works. Your challenge is making it work for everyone.", body: "Robust integrations, documented flows, well selected tools. You're more efficient than 80% of operations your size. But the stack is only as good as the person who understands it least. If only two people know how everything works, you have a bus factor of two.", actions: ["Implement adoption analytics: what % of the team actively uses each tool? Which features are underutilized?", "Create a 'stack playbook' for new hires: in their first week they should understand the full ecosystem.", "Evaluate each tool's ROI annually: total cost vs. value delivered. Be honest with the results.", "Start thinking about a data warehouse as the unifying layer if you don't have one yet."], metric: "Adoption rate per tool >80% and time to onboard new members to the stack." },
  "stack-4": { hook: "Your stack is your competitive advantage. Protect it like one.", body: "Event driven architecture, central data warehouse, tool governance, measured ROI. You operate your tech stack like a product in itself. The risk at this level is over engineering and dependence on complex architectures that few understand.", actions: ["Simplify where you can: the best architecture is the simplest that meets requirements.", "Build for resilience: what happens if the iPaaS goes down? Have contingency plans for critical points.", "Share your stack as a recruiting asset: the best RevOps professionals want to work with well built stacks.", "Evaluate emerging technologies with rigor: AI, reverse ETL, composable CDPs. Don't adopt for adoption's sake."], metric: "Critical integration uptime >99.5% and ratio of value generated vs. total stack cost." },
  "reporting-1": { hook: "If it takes a week to know how last month went, you're competing with one eye closed.", body: "Every report is a project. Every number is questionable. Leadership makes decisions based on the most recent anecdote instead of the most reliable data point. The effort of getting a reliable number is so high that most of the time, nobody bothers.", actions: ["Define the 5 metrics the business needs to see every week. Just 5. Not 20, not 50.", "Build them in ONE dashboard, in the CRM or a simple BI tool.", "Establish a cadence: every Monday at 9am, the team looks at the same dashboard. No excuses.", "Eliminate ad hoc reports: if someone asks for a number that should be on the dashboard, add it instead of creating another spreadsheet."], metric: "Time from 'I have a question' to 'I have the answer.' If it's more than 24 hours for basic questions, the system is failing." },
  "reporting-2": { hook: "You have dashboards. What you don't have is trust in them.", body: "Dashboards exist and get looked at, but when the numbers don't match someone's gut feeling, the reaction is to doubt the dashboard, not the gut feeling. That tells you the source of truth is still people, not data.", actions: ["Run a 'data trust building' session: show stakeholders where each metric comes from and what limitations it has.", "Standardize definitions: if 'win rate' is calculated differently in marketing vs. sales, you have a credibility problem.", "Add context to numbers: benchmarks, trends, comparison with the previous quarter.", "Document questions the dashboard can't answer and prioritize them for the next iteration."], metric: "Number of times per month someone requests a manual report the dashboard should cover. Declining trend = progress." },
  "reporting-3": { hook: "You know what happened and why. Can you know what will happen?", body: "Self serve dashboards, advanced metrics, solid reporting cadence. Your org is truly data driven. Now the leap is from descriptive analytics (what happened) to predictive (what will happen) and prescriptive (what should we do).", actions: ["Implement automatic alerts: don't wait for someone to look at the dashboard to detect anomalies.", "Build leading indicators: if demo count this week predicts revenue in 45 days, that belongs on Monday's dashboard.", "Experiment with cohort analysis: how do Q1 vs Q3 customers behave? Enterprise vs SMB?", "Invest in the team's analytical capability: training in SQL, BI tools, statistical thinking."], metric: "Number of strategic decisions per quarter directly informed by data analysis." },
  "reporting-4": { hook: "You see the future better than most. Make sure the future keeps seeing you.", body: "Predictive analytics, automatic alerts, board ready automated reporting. Your analytics function is a competitive weapon. But models degrade, markets shift, and what predicted well yesterday might be noise tomorrow.", actions: ["Implement model monitoring: every predictive model should have performance metrics reviewed periodically.", "Democratize without losing governance: more people should run analyses, but with guardrails ensuring consistency.", "Connect analytics to action: the most brilliant insight is useless if it doesn't translate to operational change.", "Publish internal benchmarks: how does each team/region/segment compare? Visibility drives healthy competition."], metric: "Measurable ROI of decisions based on predictive models vs. the counterfactual." },
  "alignment-1": { hook: "You have three revenue teams. What you don't have is a revenue team.", body: "Marketing, sales, and customer success operate like separate companies sharing an office. Each has its own goals, tools, and language. When things go well, each claims credit. When they go badly, each blames the other. The customer suffers a fragmented experience.", actions: ["Create a weekly 30 minute meeting between marketing, sales, and CS leaders. The goal is regular conversation.", "Identify ONE shared objective all three teams adopt alongside their individual metrics.", "Map the complete customer journey across all three teams: where are the handoffs? Where does information get lost?", "Start sharing data: let sales see which campaigns generated their leads, let marketing see which leads converted."], metric: "Can each team leader describe the other two teams' priorities this week? If not, alignment doesn't exist." },
  "alignment-2": { hook: "You're talking, but not listening to each other.", body: "Meetings exist. Some shared objectives exist. But coordination is superficial: updates are shared, not joint decisions made. When there's a choice between what's good for one team vs. total revenue, each team still prioritizes its own.", actions: ["Transform meetings from updates to working sessions: 'what decisions do we need to make together.'", "Create a shared revenue dashboard from leads generated to revenue closed to retention.", "Implement structured feedback: not 'leads are bad' but 'here are last month's leads, here was the conversion rate.'", "Define clear roles in handoffs: who is responsible for what in each transition. If it's not written, it doesn't exist."], metric: "Number of joint decisions made per month involving more than one team. If zero, the meetings are theater." },
  "alignment-3": { hook: "You operate as a revenue team. Now act like one.", body: "Shared OKRs, structured cadences, RevOps facilitating coordination. You're operating as few manage to. But there's a difference between operational alignment and strategic alignment. Does compensation reflect shared goals? Or is it process alignment without incentive alignment?", actions: ["Review the incentive structure: if marketing gets bonused on MQLs and sales on closed deals, incentives are misaligned.", "Implement integrated planning: next quarter's plan designed with input from all three teams simultaneously.", "Create a formal 'RevOps council': a cross functional group that meets monthly to prioritize improvement.", "Invest in async communication for alignment: Slack channels, shared docs, commentable dashboards."], metric: "% of each team's objectives directly tied to a shared revenue objective." },
  "alignment-4": { hook: "You are a revenue team. Now make it survive without you.", body: "Aligned compensation, unified planning, RevOps at the strategy table. You operate as theory says it should work, which is exceedingly rare. Your challenge: making this survive growth, turnover, and the temptation to fall back into silos.", actions: ["Codify the culture in processes: alignment shouldn't depend on current people but on systems.", "Export the model when the company scales: new regions and teams should be born aligned.", "Measure alignment health regularly: internal surveys, cross functional NPS, conflict resolution time.", "Share your story: at conferences, in blogs, in recruiting. True cross functional alignment is a talent differentiator."], metric: "Cross functional employee NPS and conflict resolution time. If both trend positive, the culture is alive." },
};

const INSIGHTS = [
  { id: 1, hook: "You're building on sand.", trigger: (s) => s.data <= 2 && Object.entries(s).some(([k,v]) => k !== "data" && v >= 3), body: "Your analytics or forecasting is sophisticated, but the raw material is unreliable. It's like having a state of the art GPS fed with maps from the 1990s. Prioritize Data Foundation before investing more in the layers above.", severity: "critical" },
  { id: 2, hook: "You have a Ferrari on a dirt road.", trigger: (s) => s.stack >= 3 && s.reporting <= 2, body: "Powerful tools, underutilized. You're paying for capabilities you're not leveraging. Before buying more tools, learn to use the ones you have.", severity: "warning" },
  { id: 3, hook: "The problem isn't the process. It's the people.", trigger: (s) => s.alignment === 1, body: "You can have the best processes, tools, and data. If the teams don't work together, none of it matters. Alignment is the multiplier of everything else.", severity: "critical" },
  { id: 4, hook: "You're generating demand you can't convert.", trigger: (s) => s.lead <= 2 && s.pipeline >= 3, body: "Your sales machine is sophisticated but you're feeding it poorly qualified leads. You're wasting your sales team's capacity on leads going nowhere.", severity: "warning" },
  { id: 5, hook: "You convert well, but you don't know why.", trigger: (s) => s.lead >= 3 && s.reporting <= 2, body: "Results are good but you can't explain or replicate them. When something stops working (and it will), you won't know what changed.", severity: "warning" },
  { id: 6, hook: "You can predict the future, but you can't tell anyone about it.", trigger: (s) => s.pipeline >= 3 && s.reporting <= 2, body: "Your forecast models are solid but the reporting layer doesn't do them justice. Board decisions are based on ad hoc presentations, not the intelligence your team already has.", severity: "info" },
  { id: 7, hook: "You measure everything. You change nothing.", trigger: (s) => s.reporting >= 3 && s.alignment <= 2, body: "Dashboards are impeccable, but insights die in the meeting where they were presented. Without team alignment, data informs but doesn't transform.", severity: "warning" },
  { id: 8, hook: "Your stack is an investment with no clear return.", trigger: (s) => s.stack >= 3 && s.data <= 2, body: "Tools integrated and orchestrated, but the data flowing between them is inconsistent. You've automated the distribution of garbage at high speed.", severity: "critical" },
  { id: 9, hook: "You know exactly what a customer costs. Not if they'll stay.", trigger: (s) => s.lead >= 3 && s.alignment <= 2, body: "Acquisition machine running, but the handoff to CS is weak. You're filling a bucket with holes.", severity: "warning" },
  { id: 10, hook: "Everything works, but nobody knows how.", trigger: (s) => Object.values(s).filter(v => v >= 3).length >= 3, body: "Sophisticated operation, but dangerous bus factor. If two key people leave in the same month, how much is lost? Documentation isn't bureaucracy. It's operational life insurance.", severity: "info" },
  { id: 11, hook: "The operational glass ceiling.", trigger: (s) => Object.values(s).every(v => v === 2), body: "You're on the 'middle plateau.' Everything is functional but nothing is excellent. The jump from L2 to L3 requires deliberate investment and usually a dedicated RevOps person.", severity: "info" },
  { id: 12, hook: "Ready for the leap.", trigger: (s) => Object.values(s).filter(v => v >= 3).length >= 4, body: "Your operation is mature. The highest ROI now comes from connecting the pieces, not improving each one separately. Consider building a unified command center.", severity: "positive" },
];

const VERDICT_HOOKS = {
  1: "Your revenue operation is running on instinct. That works until it doesn't.",
  2: "The pieces are in place, but they're not talking to each other yet.",
  3: "You've built a real operation. Now it's time to turn it into a competitive weapon.",
  4: "You're in the top 5%. Your only enemy now is complacency.",
};

function calcScores(answers) {
  const scores = {};
  DIMENSIONS.forEach(d => {
    const qs = QUESTIONS.filter(q => q.dimension === d.id);
    const total = qs.reduce((sum, q) => sum + (answers[q.id] || 1), 0);
    scores[d.id] = Math.round((total / qs.length) * 10) / 10;
  });
  return scores;
}
function getLevel(score) { if (score >= 3.5) return 4; if (score >= 2.5) return 3; if (score >= 1.5) return 2; return 1; }
function overallScore(scores) { const v = Object.values(scores); return Math.round((v.reduce((a,b) => a+b, 0) / v.length) * 10) / 10; }
function getTriggeredInsights(scores) { const ls = {}; Object.entries(scores).forEach(([k,v]) => ls[k] = getLevel(v)); return INSIGHTS.filter(i => i.trigger(ls)); }

function RadarChart({ scores }) {
  const cx = 200, cy = 200, r = 150, dims = DIMENSIONS, n = dims.length;
  const getPoint = (i, val) => { const a = (Math.PI*2*i)/n - Math.PI/2; const d = (val/4)*r; return { x: cx+d*Math.cos(a), y: cy+d*Math.sin(a) }; };
  return (
    <svg viewBox="0 0 400 400" style={{ width: "100%", maxWidth: 420, margin: "0 auto", display: "block" }}>
      {[1,2,3,4].map(l => { const pts = dims.map((_,i) => getPoint(i,l)); return <polygon key={l} points={pts.map(p=>`${p.x},${p.y}`).join(" ")} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />; })}
      {dims.map((d,i) => { const e = getPoint(i,4), lb = getPoint(i,4.7); return <g key={d.id}><line x1={cx} y1={cy} x2={e.x} y2={e.y} stroke="rgba(255,255,255,0.1)" strokeWidth="1" /><text x={lb.x} y={lb.y} fill="rgba(255,255,255,0.5)" fontSize="10" textAnchor="middle" dominantBaseline="middle">{d.name.split(" ")[0]}</text></g>; })}
      {(() => { const pts = dims.map((d,i) => getPoint(i, scores[d.id]||1)); return <><polygon points={pts.map(p=>`${p.x},${p.y}`).join(" ")} fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="2.5" />{pts.map((p,i) => <circle key={i} cx={p.x} cy={p.y} r="5" fill={dims[i].color} stroke="#0f0f14" strokeWidth="2" />)}</>; })()}
    </svg>
  );
}

function Tip({ text }) {
  const [open, setOpen] = useState(false);
  return (
    <span style={{ position: "relative", display: "inline-block", marginLeft: 6 }}>
      <span onClick={(e) => { e.stopPropagation(); setOpen(!open); }} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", fontSize: 11, fontWeight: 700, background: "rgba(99,102,241,0.25)", color: "#818cf8", cursor: "pointer", border: "1px solid rgba(99,102,241,0.3)", userSelect: "none" }}>?</span>
      {open && <span style={{ position: "absolute", bottom: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)", background: "#1e1e2e", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "10px 14px", fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,0.8)", width: 280, zIndex: 100, boxShadow: "0 8px 32px rgba(0,0,0,0.5)" }}>{text}</span>}
    </span>
  );
}

function SectionTracker({ currentQ, answers }) {
  return (
    <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginBottom: 28 }}>
      {DIMENSIONS.map((d, di) => {
        const startIdx = di * 4;
        const qsForDim = [0,1,2,3].map(i => QUESTIONS[startIdx + i]);
        const allAnswered = qsForDim.every(q => answers[q.id] !== undefined);
        const isCurrent = currentQ >= startIdx && currentQ < startIdx + 4;
        const currentWithinDim = isCurrent ? currentQ - startIdx : -1;
        return (
          <div key={d.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, padding: "8px 8px 6px", borderRadius: 12, minWidth: 72, background: isCurrent ? `${d.color}12` : "rgba(255,255,255,0.015)", border: `1px solid ${isCurrent ? `${d.color}40` : "rgba(255,255,255,0.04)"}`, transition: "all 0.3s ease" }}>
            <span style={{ fontSize: 15, color: allAnswered ? d.color : isCurrent ? d.color : "rgba(255,255,255,0.2)", transition: "color 0.3s" }}>{allAnswered ? "✓" : d.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase", color: isCurrent ? d.color : allAnswered ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.2)", textAlign: "center", lineHeight: 1.2 }}>{d.name.split(" ")[0]}</span>
            <div style={{ display: "flex", gap: 3 }}>
              {[0,1,2,3].map(qi => { const isAns = answers[qsForDim[qi].id] !== undefined; const isAct = isCurrent && qi === currentWithinDim; return <div key={qi} style={{ width: isAct ? 12 : 6, height: 5, borderRadius: 3, background: isAns ? d.color : isAct ? d.color : "rgba(255,255,255,0.08)", opacity: isAns ? 1 : isAct ? 0.6 : 0.3, transition: "all 0.3s ease" }} />; })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PHASES = { LANDING: 0, ASSESSMENT: 1, RESULTS: 2 };

export default function App() {
  const [phase, setPhase] = useState(PHASES.LANDING);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [expandedDim, setExpandedDim] = useState(null);
  const [animIn, setAnimIn] = useState(true);
  const topRef = useRef(null);
  const question = QUESTIONS[currentQ];
  const dimOfQ = DIMENSIONS.find(d => d.id === question?.dimension);
  const scores = useMemo(() => calcScores(answers), [answers]);
  const overall = useMemo(() => overallScore(scores), [scores]);
  const insights = useMemo(() => getTriggeredInsights(scores), [scores]);
  const transition = (fn) => { setAnimIn(false); setTimeout(() => { fn(); setAnimIn(true); }, 250); };
  const selectOption = (level) => { const na = { ...answers, [question.id]: level }; setAnswers(na); if (currentQ < QUESTIONS.length - 1) transition(() => setCurrentQ(currentQ + 1)); else transition(() => setPhase(PHASES.RESULTS)); };
  const goBack = () => { if (currentQ > 0) transition(() => setCurrentQ(currentQ - 1)); };
  const restart = () => { setAnswers({}); setCurrentQ(0); setPhase(PHASES.LANDING); setExpandedDim(null); };
  useEffect(() => { topRef.current?.scrollIntoView({ behavior: "smooth" }); }, [phase, currentQ]);

  const S = {
    app: { minHeight: "100vh", background: "#0a0a10", fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", color: "rgba(255,255,255,0.9)", overflowX: "hidden" },
    box: { maxWidth: 760, margin: "0 auto", padding: "40px 20px" },
    fade: { opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(12px)", transition: "all 0.3s ease" },
    card: { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "28px 24px", marginBottom: 16 },
    opt: (sel) => ({ display: "block", width: "100%", textAlign: "left", background: sel ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.02)", border: sel ? "1px solid rgba(99,102,241,0.4)" : "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: "16px 20px", marginBottom: 10, color: "rgba(255,255,255,0.85)", fontSize: 15, lineHeight: 1.55, cursor: "pointer", transition: "all 0.2s ease" }),
    pri: { background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", border: "none", borderRadius: 12, padding: "16px 40px", fontSize: 16, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 24px rgba(99,102,241,0.3)", transition: "all 0.2s ease" },
    ghost: { background: "none", color: "rgba(255,255,255,0.4)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "10px 20px", fontSize: 13, cursor: "pointer" },
    badge: (c) => ({ display: "inline-block", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: 0.5, background: `${c}20`, color: c, border: `1px solid ${c}40` }),
    sev: { critical: { bg: "rgba(239,68,68,0.08)", border: "rgba(239,68,68,0.25)", icon: "⚠", color: "#ef4444" }, warning: { bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.25)", icon: "◈", color: "#f59e0b" }, info: { bg: "rgba(99,102,241,0.08)", border: "rgba(99,102,241,0.25)", icon: "◎", color: "#818cf8" }, positive: { bg: "rgba(16,185,129,0.08)", border: "rgba(16,185,129,0.25)", icon: "✦", color: "#10b981" } },
  };
  const fonts = <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600;1,700&display=swap" rel="stylesheet" />;

  if (phase === PHASES.LANDING) return (
    <div style={S.app}>{fonts}<div ref={topRef}/><div style={{...S.box, textAlign:"center", paddingTop:80}}>
      <div style={{fontSize:13,letterSpacing:3,textTransform:"uppercase",color:"#6366f1",fontWeight:600,marginBottom:24}}>RevOps Maturity Assessment</div>
      <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(34px,5vw,56px)",fontWeight:700,lineHeight:1.15,marginBottom:20,background:"linear-gradient(135deg,#fff 30%,rgba(255,255,255,0.6))",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>How mature is your<br/>revenue operation?</h1>
      <p style={{fontSize:18,color:"rgba(255,255,255,0.5)",maxWidth:480,margin:"0 auto 48px",lineHeight:1.7}}>24 questions. 6 dimensions. A personalized diagnostic with actionable recommendations to level up your RevOps.</p>
      <button style={S.pri} onClick={()=>{setPhase(PHASES.ASSESSMENT);setAnimIn(true)}} onMouseEnter={e=>e.target.style.transform="translateY(-2px)"} onMouseLeave={e=>e.target.style.transform="translateY(0)"}>Start Assessment →</button>
      <div style={{display:"flex",justifyContent:"center",gap:28,marginTop:56,flexWrap:"wrap"}}>{DIMENSIONS.map(d=><div key={d.id} style={{display:"flex",alignItems:"center",gap:8,fontSize:13,color:"rgba(255,255,255,0.35)"}}><span style={{color:d.color,fontSize:16}}>{d.icon}</span>{d.name.split(" ")[0]}</div>)}</div>
      <div style={{marginTop:72,padding:"32px 28px",background:"rgba(255,255,255,0.02)",borderRadius:16,border:"1px solid rgba(255,255,255,0.05)",textAlign:"left",maxWidth:540,marginLeft:"auto",marginRight:"auto"}}>
        <div style={{fontSize:15,fontWeight:600,marginBottom:12,color:"rgba(255,255,255,0.7)"}}>What you'll get:</div>
        <div style={{fontSize:14.5,color:"rgba(255,255,255,0.45)",lineHeight:1.8}}>◆ A maturity score across 6 RevOps dimensions<br/>◆ Specific, actionable recommendations per dimension<br/>◆ Cross dimensional insights that reveal hidden patterns<br/>◆ Key metrics to track your improvement</div>
      </div>
    </div></div>
  );

  if (phase === PHASES.ASSESSMENT) {
    const remaining = QUESTIONS.length - currentQ - 1;
    return (
      <div style={S.app}>{fonts}<div ref={topRef}/><div style={S.box}>
        <SectionTracker currentQ={currentQ} answers={answers} />
        <div style={{marginBottom:32}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,fontSize:13,color:"rgba(255,255,255,0.4)"}}>
            <span style={{color:dimOfQ?.color,fontWeight:600}}>{dimOfQ?.icon} {dimOfQ?.name}</span>
            <span>{remaining === 0 ? "Final question!" : `${remaining} remaining`}</span>
          </div>
          <div style={{height:4,background:"rgba(255,255,255,0.06)",borderRadius:4,overflow:"hidden"}}><div style={{height:"100%",width:`${((currentQ+1)/QUESTIONS.length)*100}%`,background:`linear-gradient(90deg,${dimOfQ?.color},#6366f1)`,borderRadius:4,transition:"width 0.4s ease"}} /></div>
        </div>
        <div style={S.fade}>
          <h2 style={{fontSize:"clamp(20px,3.5vw,26px)",fontWeight:600,lineHeight:1.4,marginBottom:28,color:"rgba(255,255,255,0.95)"}}>{question.text}</h2>
          {question.options.map((opt,idx) => (
            <button key={idx} style={S.opt(answers[question.id]===opt.level)} onClick={()=>selectOption(opt.level)}
              onMouseEnter={e=>{e.target.style.borderColor="rgba(99,102,241,0.3)";e.target.style.background="rgba(99,102,241,0.06)"}}
              onMouseLeave={e=>{if(answers[question.id]!==opt.level){e.target.style.borderColor="rgba(255,255,255,0.06)";e.target.style.background="rgba(255,255,255,0.02)"}}}>
              <span style={{display:"inline-flex",alignItems:"center",justifyContent:"center",width:26,height:26,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.15)",marginRight:14,fontSize:12,color:"rgba(255,255,255,0.4)",flexShrink:0}}>{String.fromCharCode(65+idx)}</span>
              {opt.text}{opt.tooltip && <Tip text={opt.tooltip} />}
            </button>
          ))}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:28}}>
          <button style={S.ghost} onClick={goBack} disabled={currentQ===0}>← Back</button>
          <button style={S.ghost} onClick={restart}>Restart</button>
        </div>
      </div></div>
    );
  }

  const oLv = getLevel(overall), oMeta = LEVELS[oLv-1], verdict = VERDICT_HOOKS[oLv];
  return (
    <div style={S.app}>{fonts}<div ref={topRef}/><div style={S.box}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontSize:13,letterSpacing:3,textTransform:"uppercase",color:"#6366f1",fontWeight:600,marginBottom:16}}>Your RevOps Diagnostic</div>
        <div style={{fontSize:72,fontWeight:700,fontFamily:"'Playfair Display',serif",background:"linear-gradient(135deg,#6366f1,#06b6d4)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:8,lineHeight:1}}>{overall.toFixed(1)}</div>
        <div style={{...S.badge("#6366f1"),fontSize:14,padding:"6px 18px",marginBottom:20}}>Level {oLv}: {oMeta.name} ({oMeta.tag})</div>
      </div>
      {/* Verdict */}
      <div style={{textAlign:"center",padding:"28px 24px",marginBottom:16,background:"linear-gradient(135deg,rgba(99,102,241,0.06),rgba(6,182,212,0.04))",border:"1px solid rgba(99,102,241,0.15)",borderRadius:16}}>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(20px,3.5vw,28px)",fontWeight:700,lineHeight:1.35,background:"linear-gradient(135deg,#e0e7ff,#818cf8)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",fontStyle:"italic"}}>"{verdict}"</div>
      </div>
      <div style={{...S.card,padding:"20px 20px 8px"}}><RadarChart scores={scores} /></div>
      {/* Dimensions */}
      <div style={{marginTop:32,marginBottom:32}}>
        <h3 style={{fontSize:20,fontWeight:600,marginBottom:8,color:"rgba(255,255,255,0.8)"}}>Dimension Breakdown</h3>
        <p style={{fontSize:14,color:"rgba(255,255,255,0.35)",marginBottom:24}}>Tap any dimension to reveal your personalized diagnostic and action plan</p>
        {DIMENSIONS.map(d => {
          const sc=scores[d.id], lv=getLevel(sc), lvM=LEVELS[lv-1], rec=RECOMMENDATIONS[`${d.id}-${lv}`], isEx=expandedDim===d.id;
          return (
            <div key={d.id} style={{...S.card,cursor:"pointer",borderColor:isEx?`${d.color}40`:"rgba(255,255,255,0.07)",background:isEx?`${d.color}06`:"rgba(255,255,255,0.03)",transition:"all 0.25s ease"}} onClick={()=>setExpandedDim(isEx?null:d.id)}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div style={{display:"flex",alignItems:"center",gap:12,flex:1,minWidth:0}}>
                  <span style={{color:d.color,fontSize:22}}>{d.icon}</span>
                  <div style={{minWidth:0}}><div style={{fontSize:16,fontWeight:600}}>{d.name}</div><div style={{fontSize:13,color:"rgba(255,255,255,0.4)",marginTop:2}}>Level {lv}: {lvM.name}</div></div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:12,flexShrink:0}}>
                  <div style={{width:80,height:6,background:"rgba(255,255,255,0.06)",borderRadius:3}}><div style={{height:"100%",width:`${(sc/4)*100}%`,background:d.color,borderRadius:3,transition:"width 0.5s ease"}} /></div>
                  <span style={{fontSize:20,fontWeight:700,color:d.color,minWidth:32,textAlign:"right"}}>{sc.toFixed(1)}</span>
                  <span style={{fontSize:20,color:"rgba(255,255,255,0.3)",transform:isEx?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s"}}>▾</span>
                </div>
              </div>
              {!isEx && rec && (
                <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid rgba(255,255,255,0.04)",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:14.5,color:`${d.color}bb`,fontStyle:"italic",fontFamily:"'Playfair Display',serif",flex:1}}>"{rec.hook}"</span>
                  <span style={{fontSize:11,color:"rgba(255,255,255,0.25)",flexShrink:0,fontWeight:600,textTransform:"uppercase",letterSpacing:1}}>Read more →</span>
                </div>
              )}
              {isEx && rec && (
                <div style={{marginTop:24,paddingTop:20,borderTop:"1px solid rgba(255,255,255,0.06)"}}>
                  <div style={{fontSize:"clamp(20px,3vw,24px)",fontWeight:700,fontFamily:"'Playfair Display',serif",color:d.color,marginBottom:14,lineHeight:1.3}}>"{rec.hook}"</div>
                  <p style={{fontSize:15,color:"rgba(255,255,255,0.6)",lineHeight:1.75,marginBottom:22}}>{rec.body}</p>
                  <div style={{fontSize:13,fontWeight:600,color:"rgba(255,255,255,0.5)",textTransform:"uppercase",letterSpacing:1.5,marginBottom:14}}>What to do now</div>
                  {rec.actions.map((a,i) => <div key={i} style={{display:"flex",gap:12,marginBottom:14,fontSize:14.5,color:"rgba(255,255,255,0.65)",lineHeight:1.65}}><span style={{color:d.color,fontWeight:700,flexShrink:0,fontSize:15}}>{i+1}.</span><span>{a}</span></div>)}
                  <div style={{marginTop:22,padding:"16px 20px",background:"rgba(255,255,255,0.02)",borderRadius:12,border:`1px solid ${d.color}20`}}>
                    <div style={{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:1.5,color:d.color,marginBottom:6,opacity:0.7}}>Key Metric</div>
                    <div style={{fontSize:14,color:"rgba(255,255,255,0.6)",lineHeight:1.6}}>{rec.metric}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {insights.length > 0 && (
        <div style={{marginTop:16,marginBottom:32}}>
          <h3 style={{fontSize:20,fontWeight:600,marginBottom:8,color:"rgba(255,255,255,0.8)"}}>Cross Dimensional Insights</h3>
          <p style={{fontSize:14,color:"rgba(255,255,255,0.35)",marginBottom:24}}>Patterns detected across your dimensions</p>
          {insights.map(ins => { const sv=S.sev[ins.severity]; return (
            <div key={ins.id} style={{...S.card,background:sv.bg,borderColor:sv.border}}>
              <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
                <span style={{fontSize:24,color:sv.color,flexShrink:0,marginTop:2}}>{sv.icon}</span>
                <div>
                  <div style={{fontSize:19,fontWeight:700,fontFamily:"'Playfair Display',serif",color:sv.color,marginBottom:10,lineHeight:1.3}}>"{ins.hook}"</div>
                  <p style={{fontSize:14.5,color:"rgba(255,255,255,0.6)",lineHeight:1.7,margin:0}}>{ins.body}</p>
                </div>
              </div>
            </div>
          ); })}
        </div>
      )}
      <div style={{display:"flex",justifyContent:"center",gap:16,marginTop:40,paddingBottom:32}}>
        <button style={S.pri} onClick={restart} onMouseEnter={e=>e.target.style.transform="translateY(-2px)"} onMouseLeave={e=>e.target.style.transform="translateY(0)"}>Retake Assessment</button>
      </div>
      <div style={{borderTop:"1px solid rgba(255,255,255,0.06)",marginTop:16,padding:"20px 0 40px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
        <div style={{fontSize:12,color:"rgba(255,255,255,0.3)"}}>Built by <span style={{color:"#6366f1",fontWeight:600}}>Antonio Mendoza</span> · RevOps Portfolio</div>
        <a href="https://github.com/AntMend" target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",gap:6,color:"rgba(255,255,255,0.3)",textDecoration:"none",fontSize:12,fontWeight:500}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
          github.com/AntMend
        </a>
      </div>
    </div></div>
  );
}
