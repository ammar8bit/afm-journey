/* AFM journey data. Claude updates this file after every marking session. Schema notes at the bottom of CLAUDE.md. */
window.AFM_DATA = {
 "meta": {
  "candidate": "AFM candidate",
  "start": "2026-11-19",
  "exam": "2026-12-11",
  "updated": "2026-12-07",
  "planRule": "Every calculation method in the syllabus learned and attempted before Mock 1 on 4 Dec. New topic: learn it first, attempt that question, then a second one unseen. Mar/Jun 2026 and Sep/Dec 2025 papers kept unseen for the mocks.",
  "mock1": "2026-12-04"
 },
 "topicFrequency": {
  "FX hedging": 5,
  "Interest rate hedging & netting": 5,
  "Investment appraisal (NPV / international)": 5,
  "Real options / Black-Scholes": 1,
  "Cost of capital & APV": 3,
  "Bonds, yield curve & credit spreads": 1,
  "M&A & valuation": 7,
  "Reconstruction & unbundling": 4,
  "Dividend capacity & policy": 1,
  "Performance / ratio analysis": 3,
  "Capital rationing": 0
 },
 "days": [
  {
   "day": 1,
   "phase": "1 Foundations",
   "hours": 3,
   "focus": "M&A valuation (done)",
   "tasks": "Watched the Vogel, Makonis and Oxwick videos. Attempted Oxwick after its video: 20/25. Lessons are in the mistake ledger.",
   "status": "Done",
   "actualHours": 3
  },
  {
   "day": 2,
   "phase": "1 Foundations",
   "hours": 3,
   "focus": "FX hedging",
   "tasks": "Watched the 2023 webinar with the Gogarth solution and a lock-in rate lecture (about 4 hours), then attempted Gogarth after reading the model answer: 21.5/25 (seen). Calculations not yet secure without help, so day 3 starts with a blank-sheet redo.",
   "status": "Done",
   "actualHours": 5
  },
  {
   "day": 3,
   "phase": "1 Foundations",
   "hours": 3,
   "focus": "FX hedging + unseen M&A",
   "tasks": "Passmore unseen: 20.5/25 (marked by Claude, confirmed by Gemini). Gogarth blank-sheet redo and Garnod were skipped; Garnod moved to day 14.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 4,
   "phase": "1 Foundations",
   "hours": 4,
   "focus": "Interest rate hedging",
   "tasks": "Abertafol: 17/25 raw (21.2 logged; part (b) left blank). Sohbet: 16/25.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 5,
   "phase": "1 Foundations",
   "hours": 4,
   "focus": "Investment appraisal + BSOP",
   "tasks": "Littlebredy: 21/25. Blackbosca skipped; moved to day 18.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 6,
   "phase": "1 Foundations",
   "hours": 4,
   "focus": "International NPV (50-marker)",
   "tasks": "McKeever: 22/50 raw (34 logged). Every calculation right, no report written at all.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 7,
   "phase": "2 Build speed",
   "hours": 5,
   "focus": "Dividend capacity + IPO valuation",
   "tasks": "Skipped. Cadnam moved to day 13, Zulla to day 14.",
   "status": null,
   "actualHours": null
  },
  {
   "day": 8,
   "phase": "2 Build speed",
   "hours": 5,
   "focus": "M&A 50-marker",
   "tasks": "Joshua: 23/50 raw (33.8 logged), all calcs right, narrative blank. Mortexa: 23/25.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 9,
   "phase": "2 Build speed",
   "hours": 5,
   "focus": "Reconstruction + ratio analysis",
   "tasks": "Skipped. Newimber moved to day 14, GCR to day 15. NPP handout dropped (Newimber covers demergers).",
   "status": null,
   "actualHours": null
  },
  {
   "day": 10,
   "phase": "2 Build speed",
   "hours": 5,
   "focus": "Hedging 50-marker",
   "tasks": "Mahoney: 36/50 raw (40.8 logged); final 8-mark discussion left as placeholders. Redo of weak hedging not done.",
   "status": "Done",
   "actualHours": null
  },
  {
   "day": 11,
   "phase": "2 Build speed",
   "hours": 6,
   "focus": "APV 50-marker + bonds",
   "tasks": "Joshua reattempt: 22/50 raw (34 logged), same blank narrative parts. Zhichi and Pault skipped; Pault moved to day 12.",
   "status": null,
   "actualHours": null
  },
  {
   "status": null,
   "actualHours": null,
   "day": 12,
   "phase": "2 Plug the gaps",
   "hours": 3.5,
   "focus": "Swaps and collars: learn them on OpenTuition, then Lurgshall and Daikon",
   "tasks": "Watch OpenTuition's swap and collar lectures. Attempt Lurgshall's swap and options. Do Daikon's collar. Fitzharis moves to day 15 as the unseen test.",
   "steps": [
    {
     "t": "1.5 h",
     "do": "LEARN. OpenTuition chapter 21, section 3 (interest rate swaps): watch the lecture and work both examples (comparative advantage, splitting the gain). Then chapter 20, sections 7 and 8 (options and collars): watch and work the Agne example."
    },
    {
     "t": "45 min",
     "do": "Lurgshall Co (a): the swap and the options. Same swap calculation as Fitzharis. Notes allowed, answer closed.",
     "q": "Q61"
    },
    {
     "t": "20 min",
     "do": "Check against the model answer line by line (swap table, gain split, bank fee, net rates), then mark in Gemini and log it here."
    },
    {
     "t": "35 min",
     "do": "Daikon Co: the collar calculation only (buy put, sell call, premiums, exercise or not, net cost). Then check the answer. Skip its under/over-hedge lines: the current examiner ignores them.",
     "q": "Q45"
    },
    {
     "t": "15 min",
     "do": "Watch the ACCA video on numerical and narrative questions: it targets your blank-discussion habit."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "Swap: net cost = your own borrowing + swap leg you pay - swap leg you receive. Fitzharis asks for the rates paid between counterparties, so show every leg.",
    "Collar on a LOAN: buy a put (cap) and sell a call (floor) on IR futures. Collar on a DEPOSIT: buy a call, sell a put. Net premium = paid - received.",
    "Options on IR futures: a put pays off when the futures price falls (rates rise). Exercise only if it is in the money at the expected closing futures price.",
    "Swap with comparative advantage: total gain = difference in fixed differentials minus difference in floating differentials, less the bank fee, then split as the question says."
   ],
   "media": [
    {
     "kind": "video",
     "title": "OpenTuition AFM ch. 21: Interest rate risk management (2), swaps",
     "url": "https://opentuition.com/acca/afm/notes/afm-21-interest-rate-risk-management-2/",
     "why": "Section 3: plain vanilla swaps, comparative advantage, splitting the gain. Free lecture + two worked examples."
    },
    {
     "kind": "video",
     "title": "OpenTuition AFM ch. 20: Interest rate risk management (1), options and collars",
     "url": "https://opentuition.com/acca/afm/notes/afm-20-interest-rate-risk-management-1/",
     "why": "Sections 7 and 8: options on IR futures and the collar (bought put + sold call). Free lectures + worked examples."
    },
    {
     "kind": "video",
     "title": "Dealing with numerical and narrative questions in AFM",
     "url": "https://youtu.be/kG30S_v432U",
     "why": "Your scripts lose 20+ marks a time on blank narrative."
    }
   ],
   "reality": "No Fitzharis video? Fine. OpenTuition teaches the exact same two calculations for free, and Lurgshall and Daikon have full worked answers. Excuse gone. Learn it tonight; Fitzharis on Thursday is your unseen test."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 13,
   "phase": "2 Plug the gaps",
   "hours": 8,
   "focus": "Learn APV and bonds: Amberle, Levante with the tutor, then Kingtim unseen",
   "tasks": "Learn APV, then attempt Amberle. Watch the tutor solve Levante (bonds), then do it yourself. Kingtim (b)(i)-(iii) unseen. Pault if time is left.",
   "steps": [
    {
     "t": "2 h",
     "do": "LEARN APV. Watch the ACCA APV explainer, then work through Amberle's tutor notes and model answer line by line: ungeared Ke, base-case NPV, issue costs, tax shield, subsidy. Write the APV template in your own words.",
     "q": "Q31"
    },
    {
     "t": "45 min",
     "do": "Attempt Amberle yourself from a blank sheet (your template only, no answer open)."
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "1.5 h",
     "do": "WATCH the tutor solve Levante Co (Dec 2011 Q3): VIFHE > Course Content > June 2023 past paper > 'Live session(02-Sep-2023) Super details about yield curve, question practice for bonds, mergers and acquisitions (D11Q3 and J23Q1)'. Watch only the Levante part. Pause and copy his layout: yield curve + spread, discount each cash flow, bond value.",
     "q": "Q51"
    },
    {
     "t": "25 min",
     "do": "Close the video and do Levante (a) and (b) yourself from a blank sheet: value of the existing bond at AA and at A, the % fall, then the issue price at a 5% coupon and the coupon that gives a $100 price. Check against the model answer (P4 bundle answers, page 105)."
    },
    {
     "t": "40 min",
     "do": "UNSEEN: Kingtim (b)(i)-(iii). Same method as Levante: Kd from the yield curve + credit spread, bond value, yield to maturity, revised Ke and WACC. Check line by line, then mark it in Gemini.",
     "q": "Q60"
    },
    {
     "t": "30 min",
     "do": "If time is left: Pault (a)(i) and (b) unseen (forward rates from the spot yield curve and the swap value). Otherwise move it to tomorrow morning.",
     "q": "Q19"
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "APV = base-case NPV at the UNGEARED cost of equity (asset beta into CAPM) - issue costs + PV of the tax shield + PV of any subsidy.",
    "Issue costs: amount raised = funds needed / (1 - cost %). Check whether they are tax-deductible.",
    "Tax shield = interest x tax rate, discounted at the pre-tax cost of debt (or the risk-free rate if told to).",
    "Subsidised loan = (normal rate - subsidised rate) x loan x (1 - tax), discounted at the normal cost of debt.",
    "Bond value = each flow discounted at the spot yield curve rate + the credit spread for its rating. YTM = the IRR of price against those flows.",
    "Forward rate from spot rates: (1+s2)^2/(1+s1) - 1. Fair swap rate makes PV(fixed) = PV(floating at forwards)."
   ],
   "media": [
    {
     "kind": "video",
     "title": "Topic explainer: Adjusted Present Value",
     "url": "https://youtu.be/U7Wk4DeVilQ",
     "why": "Start of the APV learn block."
    },
    {
     "kind": "article",
     "title": "Bond valuation and bond yields",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/bond-valuation-yields.html",
     "why": "Start of the bonds learn block: bond price, YTM, spot yield curve."
    },
    {
     "kind": "article",
     "title": "Determining interest rate forwards and their application to swap valuation",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/interest-rate-swap-valuation.html",
     "why": "Read before Pault: it is the exact method."
    },
    {
     "kind": "video",
     "title": "How to use the AFM Modigliani and Miller formula",
     "url": "https://www.youtube.com/watch?v=ePQ3fnW6Y3M",
     "why": "When the rearranged M&M formula applies (formula sheet since Sep 2024)."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Cost of capital",
     "url": "https://youtu.be/ZF0vSvGap68",
     "why": "If re-gearing still feels shaky after Joshua."
    }
   ],
   "reality": "APV was in 3 of the last 8 sittings and you've done zero. Bonds and credit spreads sit inside nearly every cost of capital working. Today you learn them properly, so by tonight they are methods you own, not hopes."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 14,
   "phase": "2 Plug the gaps",
   "hours": 8,
   "focus": "Learn valuations and demergers: Zulla, then Garnod unseen, then Newimber",
   "tasks": "Learn IPO valuation (DVM, FCFF) and reverse takeovers, then attempt Zulla. Garnod unseen. Learn demergers, then attempt Newimber.",
   "steps": [
    {
     "t": "2 h",
     "do": "LEARN valuations. Watch the ACCA valuations explainer, read the reverse takeovers article, then work through Zulla's model answer line by line: dividend model with changing growth, historical growth rate, FCFF from profit. VIFHE: Recent Game changer and Grand revisions > 'AFM | Day 2 | Dec'24 Q#2 & 3 - Mergers and Acquisitions, Dividend Valuation Model' (132 min) solves Zulla.",
     "q": "Q11"
    },
    {
     "t": "45 min",
     "do": "Close the answer and attempt Zulla yourself."
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "45 min",
     "do": "UNSEEN: Garnod. FCFE is the same family as the FCF valuations you have done, so this is your second exposure.",
     "q": "Q02"
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "1.5 h",
     "do": "LEARN demergers. Watch the ACCA corporate restructuring explainer, then work through Newimber's tutor notes and model answer: how the WACC changes when a division leaves, then the FCF value of the new company. VIFHE: Past Paper Bank > 'AFM LIVE CLASS 2 - JANUARY-2026 - JUNE 2019 Q3 NEWIMBER' (189 min) solves Newimber.",
     "q": "Q14"
    },
    {
     "t": "45 min",
     "do": "Close the answer and attempt Newimber yourself."
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "DVM with changing growth: PV of the low dividends (years 1-3) + [D4 / (Ke - g)] discounted 3 years.",
    "Historical growth = (latest / earliest)^(1/years) - 1. Zulla: revenue 358 to 603 over 5 years.",
    "FCFF from profit: profit after tax + TAD + interest x (1 - t) - cash investment. Firm value = FCFF(1+g)/(WACC - g); equity = firm - debt.",
    "FCFE value = FCFE(1+g)/(Ke - g). Gains = combined value - (acquirer + target). Price = target value + its share of the gains.",
    "Demerger: the remaining company's asset beta changes once the division's weight leaves. Re-gear for the new Ke and WACC.",
    "Reverse takeover: faster and cheaper, raises no new money directly, inherits the shell's history; regulators may still demand IPO-level disclosure."
   ],
   "media": [
    {
     "kind": "video",
     "title": "Topic explainer: Valuations",
     "url": "https://www.youtube.com/watch?v=895nNnHbsmA",
     "why": "Start of the valuations learn block."
    },
    {
     "kind": "article",
     "title": "Reverse takeovers",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/reverse-takeovers.html",
     "why": "Zulla (c) is answered by this article."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Defence strategies against hostile M&A",
     "url": "https://youtu.be/4GKssXlcv5k",
     "why": "Before Garnod (c); you also left Joshua (b)(v) blank twice."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Corporate restructuring",
     "url": "https://youtu.be/md3E_woKB4g",
     "why": "Start of the demerger learn block."
    }
   ],
   "reality": "M&A and valuation was in 7 of the last 8 sittings. Today is the biggest learning day before the mock: dividend valuation, FCFE and demergers go from zero to done. Learn properly, then do them yourself, no shortcuts."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 15,
   "phase": "2 Plug the gaps",
   "hours": 7.5,
   "focus": "Unseen tests: Northney and Fitzharis; learn ratios, then GCR",
   "tasks": "Northney unseen as a full Section A report. Fitzharis unseen. Learn ratio analysis from the High K Co answer, then attempt GCR. Learn the money market hedge, then redo it. Mock set-up and an early night.",
   "steps": [
    {
     "t": "90 min",
     "do": "UNSEEN: Northney, full Section A under exam conditions (second collar exposure after Fitzharis; netting and futures you already know). Stop Excel at 45 minutes and write the report.",
     "q": "Q20"
    },
    {
     "t": "30 min",
     "do": "Mark it in Gemini; log the report and professional marks separately."
    },
    {
     "t": "45 min",
     "do": "UNSEEN: Fitzharis, timed (swap v collar on a loan). This is your test of day 12's learning. After marking, VIFHE has the solution: Live sessions - Sept. 2023 > 'Live session (03- Sep- 2023) - D20Q3 fitzharis - swap and interest rate hedging' (95 min).",
     "q": "Q21"
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "30 min",
     "do": "LEARN ratio analysis: read the High K Co answer in papers/Dec 2017 - Answers.pdf (Q3) for structure: which ratios, how they are grouped, how omissions are written up."
    },
    {
     "t": "45 min",
     "do": "Attempt GCR: 10 marks of ratios and trends, 10 of discussion including omissions.",
     "q": "Q16"
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "30 min",
     "do": "LEARN the money market hedge from Adverane's model answer (a), then close it and redo the money market lines from a blank sheet. VIFHE: June 2018 Past paper > 'Adverane Company (June 2018 Q4 ACCA) - Multinetting, Hedging Part 1' (36 min) and Part 2 (6 min).",
     "q": "Q47"
    },
    {
     "t": "30 min",
     "do": "Mock set-up: spreadsheet layout, report skeleton, one pass over the formula sheet. In bed by 11."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "Multilateral netting: a who-owes-whom table, convert at spot, net per company, single payment each way.",
    "Collar for a DEPOSIT = buy a call (floor) + sell a put (cap).",
    "Money market hedge, foreign receipt: borrow the foreign PV now (rate x months/12), convert at spot, deposit at home. Payment: the reverse.",
    "Ratios: ROCE, margin, asset turnover, gearing, interest cover, liquidity, EPS, P/E, dividend cover, per-unit KPIs. Compare level and trend with the competitor. Name the omissions."
   ],
   "media": [
    {
     "kind": "article",
     "title": "How to answer a foreign exchange risk management question",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/foreign-exchange-risk-mgt.html",
     "why": "Before Northney."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Basis risk",
     "url": "https://youtu.be/bwVFL1le9E8",
     "why": "One clean sentence on basis risk for every futures recommendation."
    }
   ],
   "reality": "Today you prove the last three days stuck: unseen questions on methods you learned this week. Then you stop, set up, sleep. Tired brains leave requirements blank, and you already have that habit."
  },
  {
   "status": "Done",
   "actualHours": null,
   "day": 16,
   "phase": "3 Mocks and repair",
   "hours": 7,
   "focus": "MOCK 1: unseen past paper, 3h15, exam conditions",
   "tasks": "Sit the Mar/Jun 2026 past exam on the ACCA Practice Platform in 3h15. Mark each question in its own Gemini chat. Log every lost mark and pick the three worst requirements for tomorrow.",
   "steps": [
    {
     "t": "Before",
     "do": "Phone in another room. Water, calculator, nothing else. Open the ACCA Practice Platform."
    },
    {
     "t": "3h15",
     "do": "Sit the Mar/Jun 2026 past exam (if it is not on the Platform, use ACCA's Sep/Dec 2026 mock exam). Q1 90 min, Q2 45, Q3 45. Hard stops."
    },
    {
     "t": "60 min",
     "do": "Mark each question in its own Gemini chat (afm-examiner) and send the marks here."
    },
    {
     "t": "60 min",
     "do": "Log every lost mark here; pick the three worst requirements for day 17."
    }
   ],
   "notes": [
    "Read all the requirements before the scenario. Write the report headings first.",
    "When the time for a question is up, move on. A rough answer to every requirement beats a perfect answer to half of them.",
    "Every number gets a sentence: so what, for whom, and what you recommend."
   ],
   "media": [],
   "reality": "This is where you find out whether you're ready or just FEEL ready. No pausing, no peeking at the formula sheet you haven't learned, no 'quick break'. The exam won't give you one, so you don't get one either."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 17,
   "phase": "3 Mocks and repair",
   "hours": 7,
   "focus": "Repair Mock 1, learn dividend capacity, Kampai unseen",
   "tasks": "Redo the three worst Mock 1 requirements. Learn dividend capacity, then attempt Cadnam. Kampai unseen as an all-report Section A.",
   "steps": [
    {
     "t": "60 min",
     "do": "Redo the three worst requirements from Mock 1 on a blank sheet."
    },
    {
     "t": "1.5 h",
     "do": "LEARN dividend capacity: watch the ACCA dividend policy explainer, then work through Cadnam's tutor notes and model answer line by line. VIFHE: Chapter # 7 - Corporate dividend policy (24 min), then Practice Yourself #4 and #5 > 'D10Q4 Lamri and D19Q2 Cadnam - dividend policy' (141 min).",
     "q": "Q10"
    },
    {
     "t": "45 min",
     "do": "Close the answer and attempt Cadnam yourself."
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "90 min",
     "do": "UNSEEN: Kampai, all-report Section A (P/E and FCF valuation you now know).",
     "q": "Q22"
    },
    {
     "t": "30 min",
     "do": "Mark it in Gemini and log it here."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "Dividend capacity = free cash flow to equity: operating cash after tax and interest, less reinvestment (capex, working capital), plus or minus debt flows.",
    "All-report Section A: half the marks are words. One heading per requirement."
   ],
   "media": [
    {
     "kind": "video",
     "title": "Topic explainer: Dividend theory & dividend policy",
     "url": "https://youtu.be/pKqbOef2XeA",
     "why": "Start of the dividend learn block."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Synergies post-merger",
     "url": "https://youtu.be/8Fy9Z3CCrAc",
     "why": "Before Kampai."
    }
   ],
   "reality": "Whatever Mock 1 said is data, not a verdict. Under 50? Now you know exactly where the leaks are. Over 50? One mock is luck, three is evidence."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 18,
   "phase": "3 Mocks and repair",
   "hours": 7,
   "focus": "International NPV unseen, expected NPV and duration, APV again",
   "tasks": "Blackbosca unseen. Learn expected NPV, then Hathaway. Learn project duration, then Fernhurst. Zhichi's APV part unseen. Discussion bank.",
   "steps": [
    {
     "t": "45 min",
     "do": "UNSEEN: Blackbosca (second international NPV after McKeever).",
     "q": "Q07"
    },
    {
     "t": "20 min",
     "do": "Mark it in Gemini and log it here."
    },
    {
     "t": "20 min",
     "do": "LEARN: read Hathaway's model answer for (a)(i)-(iii): expected NPV and the decision tree. VIFHE: March 2020 past paper > 'March 2020 Question # 3 - Hathway company' (86 min)."
    },
    {
     "t": "30 min",
     "do": "Close it and do Hathaway (a)(i)-(iii) yourself.",
     "q": "Q28"
    },
    {
     "t": "20 min",
     "do": "LEARN: read Fernhurst's model answer for duration and the selling-price sensitivity. VIFHE: Weekly Assignment > Assignment - 01 > 'Fernhurst Co' (96 min)."
    },
    {
     "t": "30 min",
     "do": "Close it and do Fernhurst (a) and (b) yourself.",
     "q": "Q42"
    },
    {
     "t": "30 min",
     "do": "UNSEEN: Eview (a) calculation only (second restructuring exposure after Newimber), then read the model answer for (b).",
     "q": "Q25"
    },
    {
     "t": "45 min",
     "do": "UNSEEN: Zhichi, the APV appendix only (second APV exposure after Amberle). Check against the model answer. After checking, VIFHE: December 2021 past paper > 'Live session 5 ... zhichi company - adjusted present value' (126 min).",
     "q": "Q18"
    },
    {
     "t": "60 min",
     "do": "Discussion bank: 6 points each for hedging, treasury, dividend policy, IPO v RTO, defences, demerger/MBO, ESG, valuation assumptions."
    },
    {
     "t": "20 min",
     "do": "Read securitisation and Islamic finance: three bullets each."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "Expected NPV = sum of probability x NPV. Decision trees: work backwards from the end.",
    "Project duration = sum of (year x PV of that year's flow) / total PV.",
    "Sensitivity = NPV / PV of the flows affected."
   ],
   "media": [
    {
     "kind": "article",
     "title": "Securitisation and tranching",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/toxic-assets.html",
     "why": "Zhichi has a securitisation part: senior, mezzanine, equity tranches."
    },
    {
     "kind": "article",
     "title": "Aspects of Islamic finance",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/aspects-of-islamic-finance.html",
     "why": "One line each on murabaha, ijara, mudaraba, musharaka, sukuk."
    },
    {
     "kind": "article",
     "title": "International project appraisal - part 2",
     "url": "https://www.accaglobal.com/gb/en/student/exam-support-resources/professional-exams-study-resources/p4/technical-articles/international-project-appraisal---part-2.html",
     "why": "How the examiner wants a 50-mark international NPV laid out."
    }
   ],
   "reality": "Your calculations are pass standard; your words are not. The discussion bank today means you're never staring at a blank word processor again."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 19,
   "phase": "3 Mocks and repair",
   "hours": 7,
   "focus": "MOCK 2: ACCA Practice Platform mock, 3h15",
   "tasks": "Sit ACCA's Sep/Dec 2026 mock exam on the Practice Platform in 3h15. Mark each question in Gemini. Log the mistakes and pick the three worst requirements.",
   "steps": [
    {
     "t": "3h15",
     "do": "Sit ACCA's Sep/Dec 2026 mock exam on the Practice Platform (or Mar/Jun 2026 if you used the mock on day 16)."
    },
    {
     "t": "60 min",
     "do": "Mark each question in its own Gemini chat."
    },
    {
     "t": "60 min",
     "do": "Log the mistakes here; pick the three worst requirements for day 20."
    }
   ],
   "notes": [
    "Same rules as Mock 1. Compare the professional marks: are you writing more?"
   ],
   "media": [],
   "reality": "Second full paper. If the same mistake shows up twice, that's not bad luck, that's a habit, and habits fail exams."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 20,
   "phase": "3 Mocks and repair",
   "hours": 6,
   "focus": "Repair Mock 2, learn real options to abandon",
   "tasks": "Redo the three worst Mock 2 requirements. Learn real options to abandon or delay, then do Talam (b)(ii). Re-read the ledger.",
   "steps": [
    {
     "t": "90 min",
     "do": "Redo the three worst requirements from Mock 2 on a blank sheet."
    },
    {
     "t": "1 h",
     "do": "LEARN: watch the ACCA explainer on option pricing in investment decisions, then work through Talam's tutor notes and model answer for (b)(ii). VIFHE: Chapter # 14 - BSOP (parts 1 and 2, 23 + 50 min) and Recent Game changer > 'Grand Revision March 23 - June 2019 Question # 1 - Talam co' (91 min).",
     "q": "Q59"
    },
    {
     "t": "30 min",
     "do": "Close it and redo Talam (b)(ii): option type, five inputs, value, expanded NPV."
    },
    {
     "t": "30 min",
     "do": "Re-read the mistake ledger."
    }
   ],
   "notes": [
    "New topic = LEARN first (tutor material + model answer, worked through line by line), then attempt that question yourself, then a SECOND question unseen. Never meet a method for the first time unseen.",
    "Real options: expand or follow-on = call, abandon or sell = put, delay = call. Pe = PV of the flows, Pa = exercise price, t = years to the decision."
   ],
   "media": [
    {
     "kind": "video",
     "title": "Topic explainer: Application of option pricing theory in investment decisions",
     "url": "https://youtu.be/m05vR7k9MOY",
     "why": "Start of the learn block."
    },
    {
     "kind": "video",
     "title": "Topic explainer: Black-Scholes Options Pricing (BSOP) model",
     "url": "https://youtu.be/OqhvlYH_ftc",
     "why": "You lost a mark on Littlebredy for not stating the value."
    }
   ],
   "reality": "Two days to your last mock. Fix the things you keep getting wrong, nothing fancier."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 21,
   "phase": "3 Mocks and repair",
   "hours": 7,
   "focus": "MOCK 3: Sep/Dec 2025 paper at exam time",
   "tasks": "Sit the Sep/Dec 2025 paper (Drimpton, Halstock, Passmore) at your real exam time of day. Mark each question in Gemini. Do a final pass on the ledger.",
   "steps": [
    {
     "t": "3h15",
     "do": "Sit Drimpton + Halstock + Passmore at your real exam time of day. You've seen Passmore, so give it exactly 45 minutes and treat it as a speed test."
    },
    {
     "t": "60 min",
     "do": "Mark each question in Gemini and log it here."
    },
    {
     "t": "30 min",
     "do": "Final pass over the mistake ledger."
    }
   ],
   "notes": [
    "Same timing as the real exam. Practise the 15-minute start: read the requirements, plan the headings."
   ],
   "media": [],
   "reality": "Last dress rehearsal. Run it like the real one: same time, same snacks, same rules."
  },
  {
   "status": null,
   "actualHours": null,
   "day": 22,
   "phase": "4 Exam prep",
   "hours": 3,
   "focus": "Light day: no new questions",
   "tasks": "Read the mistake ledger, the hedging checklist, the report template and the formula sheet. Check exam logistics. Sleep early.",
   "steps": [
    {
     "t": "60 min",
     "do": "Read the mistake ledger and your hedging checklist."
    },
    {
     "t": "30 min",
     "do": "Report template and formula sheet: know where everything is."
    },
    {
     "t": "30 min",
     "do": "Logistics: centre, ID, arrival time, food. Then stop."
    }
   ],
   "notes": [
    "Nothing new today. Rest is part of the plan."
   ],
   "media": [],
   "reality": "You've done the work. Tonight you sleep. Cramming at 1am is how people forget which side of a collar they buy."
  }
 ],
 "questions": [
  {
   "id": "Q01",
   "tier": 1,
   "name": "Oxwick Co",
   "sitting": "Jun 2023 Q2",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": 1,
   "where": "Drive: Past papers and relevant material > march june 2023",
   "links": {
    "q": "https://drive.google.com/file/d/1aqZ_KAuRuvn3zHifESd0NHlqQMGaZjGy/view",
    "a": "https://drive.google.com/file/d/1_3F9lStuSx0ccAl_CIwOwq8pZc7egISY/view",
    "paperFolder": "https://drive.google.com/drive/folders/172iQtg-7CgyDyNYQ9WjFkfFvI2DXLyd4",
    "notes": "https://drive.google.com/file/d/1yiTHRIwNFo3vo2RdczA8BiYUb6T4azDo/view",
    "folder": "https://drive.google.com/drive/folders/1iQ8pYVPamSZrKSwSMPzTU8C58qVESGIk",
    "local": {
     "q": "papers/Jun 2023 - Question paper.pdf",
     "a": "papers/Jun 2023 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-20",
     "marks": 20,
     "by": "Claude",
     "notes": "Re-attempt after watching tutor videos (not unseen). (a) 4/5, (b) 8/10, (c) 5/5, prof 3/5. Method right; lost marks on FCF row SUM bug, no 15% conclusion, directors vs shareholders diversification."
    }
   ],
   "vifhe": [
    {
     "id": "2436830",
     "title": "Grand Revision September 23 - June 2023 Question # 3 - Blackbosca and June 2023 Question # 2 - Oxwick",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 163
    }
   ]
  },
  {
   "id": "Q02",
   "tier": 1,
   "name": "Garnod Co",
   "sitting": "Jun 2024 Q3",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "FCFE growth valuation, minimum price, price for 60% of gains, defence strategies. No calc needed in (a).",
   "why": null,
   "day": 14,
   "where": "Drive: Past papers and relevant material > March/June 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1OuGtlRhiI5NdwrLfC0Bgn3xC4eQk0RhZ/view",
    "a": "https://drive.google.com/file/d/1dVmmg3OUd1CHOt0IUUw0lYR7nxF1Gaft/view",
    "paperFolder": "https://drive.google.com/drive/folders/17kD5IVxm-DvswKoZno0QS3XsGzT6AZgP",
    "notes": "https://drive.google.com/file/d/1mNye_zoTa6vjDrJ3F05NjKyvVgI9-hY0/view",
    "xlsx": "https://drive.google.com/file/d/1eI3Bn-ti-nKps3VGglGo51yBjyBbSWqt/view",
    "local": {
     "q": "papers/Jun 2024 - Question paper.pdf",
     "a": "papers/Jun 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-02",
     "marks": 13.5,
     "by": "Claude",
     "notes": "First attempt, unseen, time not recorded. Today's format: technical 10.75/20 + professional 2.75/5 = 13.5/25. (a) 4.5/6: culture and turnover point strong; missed Richard and Katy's 80% (easy control), unlisted valuation and founder loyalty, and that soft skills are hard to put online. (b) 2.5/9: asset beta 1.2 used (Ke 13.4% not 15%), growth formula divided by (1+Ke) again, $9m synergies valued as a 5%-growing perpetuity instead of (60+70+9) x 8.4 = 1,167.6m; target price and % of gains never computed (590.8m, 44.6%). Minimum price 615.6m right. (c) 3.75/5: white knight and counter-bid sound; feasibility of finding a bidder and staff resistance missed. Claude 13, Gemini afm-examiner (Hydrogen High) 14. Marking script: notes/marking/Garnod-Co-Jun2024-Q3-Marking.pdf. Same day: (b) redone from a blank sheet in under 10 minutes, all figures right (Ke 15%, Pilsur 526.3, combined 1,167.6, gain 161.3, minimum 615.6, target 590.8, 44.6%); per-share prices not shown."
    }
   ],
   "vifhe": [
    {
     "id": "2436837",
     "title": "ACCA AFM Day 1 | Past Paper Question Jun'24 Q# 2 & Q# 3 | SEP\"24 - littlebrid and garnod",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 163
    }
   ]
  },
  {
   "id": "Q03",
   "tier": 1,
   "name": "Gogarth Co",
   "sitting": "Jun 2021 Q3",
   "marks": 25,
   "topic": "FX hedging",
   "note": "",
   "why": "Kept on purpose: you have already started its video. Examiner report in the project.",
   "day": 2,
   "where": "Drive: Past papers and relevant material > Jun 2021 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1miRSYfqZ7r2mvb5XMPGcZ5PYpKTw3J1X/view",
    "a": "https://drive.google.com/file/d/1bGcW1vXQq5267FKbqtXpbeUmFUKpFUaB/view",
    "paperFolder": "https://drive.google.com/drive/folders/1wCaXItbOdy_19k1YwolEC_2wg-OUWLil",
    "notes": "https://drive.google.com/file/d/1S30XL5fjuRROlTtJarqcCT19kttp70Nl/view",
    "xlsx": "https://drive.google.com/file/d/1Zc37UaWOeXjzD3da5RssywVEMMhzwVpa/view",
    "folder": "https://drive.google.com/drive/folders/15A7osKshiU00klc3pJXOhn8z6rC1OBvX",
    "local": {
     "q": "papers/Jun 2021 - Question paper.pdf",
     "a": "papers/Jun 2021 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-20",
     "marks": 21.5,
     "by": "Claude",
     "notes": "Seen attempt: after the 2023 webinar, a lock-in rate lecture and reading the model answer. (a) 14/15, (b) 4.5/5, (c) 3/5. Calculations match the ACCA answer; lost marks on the set-up line, options discussion, option styles and the economic risk definition."
    }
   ],
   "vifhe": [
    {
     "id": "2436826",
     "title": "June 2023 webinar day 2 - june 2021 question 3 - gogarth company - currency hedgingWebinar Day 2",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 113
    }
   ]
  },
  {
   "id": "Q04",
   "tier": 1,
   "name": "Passmore Co",
   "sitting": "Dec 2025 Q3",
   "marks": 25,
   "topic": "FX hedging",
   "note": "Forward, futures and options on a rupee receipt + treasury's contribution. Also in Mock 4.",
   "why": null,
   "day": 3,
   "where": "Drive: Past papers and relevant material > September December 2025 past paper",
   "links": {
    "q": "https://drive.google.com/file/d/1UlZLuQkLcLKrlp4PR5le69TKdKEZXAzQ/view",
    "a": "https://drive.google.com/file/d/1UimKd767R6bfTX8xV7Xd2uNeoVoA68qE/view",
    "paperFolder": "https://drive.google.com/drive/folders/19FKtKvnf3-cM3Mpp8JvMGTNteJXMkMBq"
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-22",
     "marks": 20.5,
     "by": "Claude",
     "notes": "First attempt (no Passmore solution seen). (a) 11.5/12, (b) 5.5/8, prof 3.5/5. All hedge figures correct; lost marks on the missing set-up line again, undeveloped treasury points (no tax), and scepticism. Gemini second opinion (afm-examiner skill): also 20.5/25."
    }
   ],
   "vifhe": [
    {
     "id": "2526824",
     "title": "Game Changer Webinar Series Day 1 - Dec 25 Past Paper, Investment Appraisal and Risk Management| March'26 Attempt",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 182,
     "note": "Covers a paper you keep for a mock: watch only after sitting it."
    }
   ]
  },
  {
   "id": "Q05",
   "tier": 1,
   "name": "Abertafol Co",
   "sitting": "Dec 2023 Q3",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "Futures for a loan, options for a deposit. Examiner report in the project.",
   "why": null,
   "day": 4,
   "where": "Drive: Past papers and relevant material > December 2023 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1Szcv--10lZ_gBRUQyYXfX4N4Fifd1HQK/view",
    "a": "https://drive.google.com/file/d/1asE4j3qkJ0lWC_Nug4UfzBXCS9wt-QwD/view",
    "paperFolder": "https://drive.google.com/drive/folders/1Sk9smfCduAVxcjaGGvY3a0pRvgHrD8pv",
    "notes": "https://drive.google.com/file/d/1njpR8Ke4Ayn3cvOWfq8C7_HpL65LTNy_/view",
    "xlsx": "https://drive.google.com/file/d/1HLzHS8ZjFIHY9G6G5HxoDpPTn6b2ecxT/view",
    "local": {
     "q": "papers/Dec 2023 - Question paper.pdf",
     "a": "papers/Dec 2023 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 21.2,
     "by": "Gemini",
     "notes": "Gemini afm-examiner: 17/25 raw. (a) 13/13 (calcs 9/9, discussion 3/4: no clear investment recommendation, missed FRA counterparty risk). (b) directors' queries left blank: credited at 60% (4.2/7) by your rule. Prof 4/5. Total 21.2 = 17 + 4.2."
    }
   ],
   "vifhe": [
    {
     "id": "2436833",
     "title": "March 24 Day 2 - December 23 Question 3 - Abertafol co. - hedging",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 113
    }
   ]
  },
  {
   "id": "Q06",
   "tier": 1,
   "name": "Sohbet Co",
   "sitting": "Jun 2025 Q2",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "IR futures + options on futures for a deposit. Also in Mock 3.",
   "why": null,
   "day": 4,
   "where": "Drive: Past papers and relevant material > June 2025 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1-nDU2qeq_gTI_iQYnZ6ish0EV__12eyA/view",
    "a": "https://drive.google.com/file/d/1xOQ_38AcY60C05ha01rRrBDZuslq8kyN/view",
    "paperFolder": "https://drive.google.com/drive/folders/17M9tdGWHYuocvS470L-WNZfjxwKyHEK3",
    "notes": "https://drive.google.com/file/d/1IV5gHcuTI_BUQQdfHcggK6_qCqAlcaNZ/view",
    "xlsx": "https://drive.google.com/file/d/1Kr5knuInbFqnIZJmguYPZl_Iqg8m5tRB/view",
    "local": {
     "q": "papers/Jun 2025 - Question paper.pdf",
     "a": "papers/Jun 2025 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 16,
     "by": "Gemini",
     "notes": "Marked by Gemini in the AFM Script Marking Report chat (date logged, not sat). Breakdown not recorded."
    }
   ],
   "vifhe": [
    {
     "id": "2536537",
     "title": "September 2025 game changer day # 1 - June 2025 past paper - mergers and acquisitions I interest rate hedging I ratios",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 253,
     "note": "Jun 2025 past paper walk-through; Sohbet is the interest rate hedging part."
    }
   ]
  },
  {
   "id": "Q07",
   "tier": 2,
   "name": "Blackbosca Co",
   "sitting": "Jun 2023 Q3",
   "marks": 25,
   "topic": "Investment appraisal (NPV / international)",
   "note": "",
   "why": null,
   "day": 18,
   "where": "Drive: Past papers and relevant material > march june 2023",
   "links": {
    "q": "https://drive.google.com/file/d/1aqZ_KAuRuvn3zHifESd0NHlqQMGaZjGy/view",
    "a": "https://drive.google.com/file/d/1_3F9lStuSx0ccAl_CIwOwq8pZc7egISY/view",
    "paperFolder": "https://drive.google.com/drive/folders/172iQtg-7CgyDyNYQ9WjFkfFvI2DXLyd4",
    "notes": "https://drive.google.com/file/d/1RCWYGZkXapylNUgY6Blvr_5G2i8m9UQb/view",
    "xlsx": "https://drive.google.com/file/d/1wm4FJ6ydGUuaVUTEYVH12Qv1DwCmW31J/view",
    "folder": "https://drive.google.com/drive/folders/1hXm0jrF5Z7UqJLOcbAitXV8ZpaFYXvds",
    "local": {
     "q": "papers/Jun 2023 - Question paper.pdf",
     "a": "papers/Jun 2023 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436830",
     "title": "Grand Revision September 23 - June 2023 Question # 3 - Blackbosca and June 2023 Question # 2 - Oxwick",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 163
    }
   ]
  },
  {
   "id": "Q08",
   "tier": 1,
   "name": "Littlebredy Co",
   "sitting": "Jun 2024 Q2",
   "marks": 25,
   "topic": "Real options / Black-Scholes",
   "note": "NPV + Black-Scholes real option (calculator supplied). Also in Mock 1.",
   "why": null,
   "day": 5,
   "where": "Drive: Past papers and relevant material > March/June 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1OuGtlRhiI5NdwrLfC0Bgn3xC4eQk0RhZ/view",
    "a": "https://drive.google.com/file/d/1dVmmg3OUd1CHOt0IUUw0lYR7nxF1Gaft/view",
    "paperFolder": "https://drive.google.com/drive/folders/17kD5IVxm-DvswKoZno0QS3XsGzT6AZgP",
    "notes": "https://drive.google.com/file/d/16ENcBW48eQ5vLbOYM56GwiDhKFLLgDhY/view",
    "xlsx": "https://drive.google.com/file/d/1Ucds7a03mmnT9mzgK8QYK3CwBQ0sxzmN/view",
    "local": {
     "q": "papers/Jun 2024 - Question paper.pdf",
     "a": "papers/Jun 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 21,
     "by": "Gemini",
     "notes": "Gemini afm-examiner: 21/25. (a)(i) 7/7 NPV exact; (a)(ii) 3/4, BSOP call value (35.42m) and combined NPV (+22.92m) never stated; (b) 5/5; (c) 2/4, missed transparency vs commercial sensitivity and integrated reporting, avoid publishing forecasts. Prof 4/5. Nothing left blank."
    }
   ],
   "vifhe": [
    {
     "id": "2436837",
     "title": "ACCA AFM Day 1 | Past Paper Question Jun'24 Q# 2 & Q# 3 | SEP\"24 - littlebrid and garnod",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 163
    }
   ]
  },
  {
   "id": "Q09",
   "tier": 1,
   "name": "McKeever Co",
   "sitting": "Dec 2023 Q1",
   "marks": 50,
   "topic": "Investment appraisal (NPV / international)",
   "note": "International NPV report. Examiner report in the project.",
   "why": null,
   "day": 6,
   "where": "Drive: Past papers and relevant material > December 2023 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1Szcv--10lZ_gBRUQyYXfX4N4Fifd1HQK/view",
    "a": "https://drive.google.com/file/d/1asE4j3qkJ0lWC_Nug4UfzBXCS9wt-QwD/view",
    "paperFolder": "https://drive.google.com/drive/folders/1Sk9smfCduAVxcjaGGvY3a0pRvgHrD8pv",
    "notes": "https://drive.google.com/file/d/1l7c17tI1az9_BwEcKfZoiUYjnbrLXIQE/view",
    "xlsx": "https://drive.google.com/file/d/1AX4bcdHGyQXPJyymkDXvSSLvNhJDoVgA/view",
    "local": {
     "q": "papers/Dec 2023 - Question paper.pdf",
     "a": "papers/Dec 2023 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 34,
     "by": "Gemini",
     "notes": "Gemini afm-examiner: 22/50 raw. Calcs 20/20 ((i) 8/8, (ii) 9/9 NPV $1.08m, (iii) calcs 3/3 NPV -$0.51m). Left blank: (iii) evaluation 3, (iv) 8, (v) 5, (vi) 4 = 20 marks, credited at 60% (12) by your rule. Prof 2/10. Total 34 = 22 + 12."
    }
   ],
   "vifhe": [
    {
     "id": "2436832",
     "title": "March 24 Day 1 - December 23 Question 1 - Mckeever co. - International investment appraisal",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 116
    }
   ]
  },
  {
   "id": "Q10",
   "tier": 1,
   "name": "Cadnam Co",
   "sitting": "Dec 2019 Q2",
   "marks": 25,
   "topic": "Dividend capacity & policy",
   "note": "Dividend capacity (FCFE) and the cost of keeping a dividend policy; governance of pay v dividends.",
   "why": "Dividend capacity was last examined in Jun 2026 Q1, which stays unseen for Mock 6, and no 2023-2025 paper on the list tests it. Cadnam is the newest dividend-capacity question on the list.",
   "day": 17,
   "where": "Drive: Past papers and relevant material > Dec 2019 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/17i_nMlecgL09tIZxpv0HSu_DCktOeya-/view",
    "a": "https://drive.google.com/file/d/1uOZfAZ1SjVEq1H_38JC5-omXJN5SeNFO/view",
    "paperFolder": "https://drive.google.com/drive/folders/1sNgcNUQOYLjqAAxq9DNcI7jSJrmJP59w",
    "notes": "https://drive.google.com/file/d/1Mk0EJBYBNcAio-x_urxYEPhJSu0RX-xJ/view",
    "notesKind": "summary",
    "xlsx": "https://drive.google.com/file/d/1rHaUXEqVi81ntePxfo-8px5xQToVQrvE/view",
    "folder": "https://drive.google.com/drive/folders/1T7BE-snXSaY19MMDO4x6XrD6UcQP5IXk",
    "local": {
     "q": "papers/Dec 2019 - Question paper.pdf",
     "a": "papers/Dec 2019 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-07",
     "marks": 10,
     "by": "Claude",
     "notes": "Unseen, 48 min on (a)+(b) (31 allowed); (c) not attempted. Technical (a) 3/5 + (b) 6.5/12 + (c) 0/8 = 9.5/25 scaled to 7.5/20, professional 2.5/5. Revenue = profit/1.02 instead of /0.02 (capacity 1,281 vs 326). 318 of 686 discussion words in (b) were (c) points. Marking PDF with time diagnosis: notes/marking/Cadnam-Co-Dec2019-Q2-Marking.pdf."
    }
   ],
   "vifhe": [
    {
     "id": "2182084",
     "title": "D10Q4 Lamri and D19Q2 Cadnam - dividend policy",
     "where": "Course Content > Practice Yourself #4 and #5",
     "min": 142
    },
    {
     "id": "2182080",
     "title": "Corporate Dividend Policy (24 minutes)",
     "where": "Course Content > Chapter # 7 - Corporate dividend policy",
     "min": 24,
     "note": "Chapter lecture on dividend policy."
    }
   ]
  },
  {
   "id": "Q11",
   "tier": 1,
   "name": "Zulla Co",
   "sitting": "Dec 2024 Q3",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "IPO valuation: DVM with non-constant growth, FCFF from profit with historical growth, IPO v reverse takeover.",
   "why": null,
   "day": 14,
   "where": "Drive: Past papers and relevant material > December 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/13Uet8PA4tGeasfB_OCpWu5PUpGq-F8p7/view",
    "a": "https://drive.google.com/file/d/1E71aZqYJ4Y1L9bhOmQNbN3ppqqxQzKFw/view",
    "paperFolder": "https://drive.google.com/drive/folders/1glg5tejEQcyNOVslsy0W188r2LshpK0V",
    "local": {
     "q": "papers/Dec 2024 - Question paper.pdf",
     "a": "papers/Dec 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-02",
     "marks": 10,
     "by": "Claude",
     "notes": "Calculation drill after watching the tutor: part (a) only, 10/10. (b) 5 marks, (c) 5 marks and professional skills skipped on purpose, so 10 of 25 available attempted. Dividends 0.2513 + 2.5157 = $2.767/share, 304.4m; FCFF 27.2m, growth 10.99% unrounded (model rounds to 11%: 1,006.4m vs your 1,003.2m, both full marks), equity 902.9m; post-IPO 395.7m and 1,173.8m. Label nit: row 21 is equity value from FCFF, not 'FCTE'. Not unseen, so the methods stay to be tested cold."
    }
   ],
   "vifhe": [
    {
     "id": "2436850",
     "title": "AFM | Day 2 | Dec'24 Q#2 & 3 - Mergers and Acquisitions, Dividend Valuation Model | Mar'25",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 132,
     "note": "Dec 2024 Q2 and Q3 walk-through; Zulla is Q3 (dividend valuation model)."
    },
    {
     "id": "2502914",
     "title": "ACCA AFM Live class 1st Feb 2026 - December 24 Q3 dividend valuation method and December 2018 Q3 Adjusted present value method",
     "where": "Course Content > Past Paper Bank",
     "min": 205,
     "note": "Live class: Dec 2024 Q3 then Dec 2018 Q3."
    }
   ]
  },
  {
   "id": "Q12",
   "tier": 1,
   "name": "Joshua Co",
   "sitting": "Jun 2023 Q1",
   "marks": 50,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": 8,
   "where": "Drive: Past papers and relevant material > march june 2023",
   "links": {
    "q": "https://drive.google.com/file/d/1aqZ_KAuRuvn3zHifESd0NHlqQMGaZjGy/view",
    "a": "https://drive.google.com/file/d/1_3F9lStuSx0ccAl_CIwOwq8pZc7egISY/view",
    "paperFolder": "https://drive.google.com/drive/folders/172iQtg-7CgyDyNYQ9WjFkfFvI2DXLyd4",
    "folder": "https://drive.google.com/drive/folders/18JlQYsSyhrOBj8nXirdoHJW7GTXqoBiu",
    "local": {
     "q": "papers/Jun 2023 - Question paper.pdf",
     "a": "papers/Jun 2023 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 33.8,
     "by": "Gemini",
     "notes": "First attempt sheet. Gemini afm-examiner: 23/50 raw. Calcs 21/21 ((b)(i) 5/5, (b)(ii) 11/11, (b)(iii) 4/4 + discussion 1/2: noted 37% beats 35% but not Joshua's +0.43% or Fraser's -34.36% dividend cut). Left blank: (a) 5, (b)(iv) 8, (b)(v) 5 = 18 marks, credited at 60% (10.8) by your rule. Prof 2/10. Total 33.8 = 23 + 10.8."
    },
    {
     "date": "2026-11-30",
     "marks": 34,
     "by": "Gemini",
     "notes": "Reattempt sheet. Gemini afm-examiner: 22/50 raw. Calcs 20/20 ((b)(i) WACC 5/5, (b)(ii) value 11/11, (b)(iii) 4/4). Left blank: (a) 5, (b)(iii) discussion 2, (b)(iv) 8, (b)(v) 5 = 20 marks, credited at 60% (12) by your rule. Prof 2/10. Total 34 = 22 + 12. Fix TV syntax /(1/1+12%)^4."
    }
   ],
   "vifhe": [
    {
     "id": "2182222",
     "title": "Live session(02-Sep-2023) Super details about yield curve, question practice for bonds, mergers and acquisitions (D11Q3 and J23Q1)",
     "where": "Course Content > June 2023 past paper (video solution of all question)",
     "min": 257,
     "note": "Covers D11Q3 bonds and J23Q1 Joshua."
    }
   ]
  },
  {
   "id": "Q13",
   "tier": 2,
   "name": "Mortexa Co",
   "sitting": "Dec 2024 Q2",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "P/E value, share-for-share, EPS, competition authority. Also in Mock 2.",
   "why": null,
   "day": 8,
   "where": "Drive: Past papers and relevant material > December 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/13Uet8PA4tGeasfB_OCpWu5PUpGq-F8p7/view",
    "a": "https://drive.google.com/file/d/1E71aZqYJ4Y1L9bhOmQNbN3ppqqxQzKFw/view",
    "paperFolder": "https://drive.google.com/drive/folders/1glg5tejEQcyNOVslsy0W188r2LshpK0V",
    "local": {
     "q": "papers/Dec 2024 - Question paper.pdf",
     "a": "papers/Dec 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 23,
     "by": "Gemini",
     "notes": "Marked by Gemini (date logged, not sat). Section B; technical/professional split not recorded. Workings in june 25 afm.xlsx."
    }
   ],
   "vifhe": [
    {
     "id": "2436850",
     "title": "AFM | Day 2 | Dec'24 Q#2 & 3 - Mergers and Acquisitions, Dividend Valuation Model | Mar'25",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 132,
     "note": "Dec 2024 Q2 and Q3 walk-through; Mortexa is Q2."
    }
   ]
  },
  {
   "id": "Q14",
   "tier": 1,
   "name": "Newimber Co",
   "sitting": "Jun 2019 Q3",
   "marks": 25,
   "topic": "Reconstruction & unbundling",
   "note": "Demerger: change in WACC, FCF valuation of the demerged company, stakeholder communication.",
   "why": "Reconstruction appears in 4 of the last 8 sittings, but no 2023-2025 paper on the list has a reconstruction question (Jun 2026 stays unseen). Newimber is the newest on the list.",
   "day": 14,
   "where": "Drive: Past papers and relevant material > Jun 2019 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/16D5eDFDzs27NFe_8cSn9Cwarqaa427ml/view",
    "a": "https://drive.google.com/file/d/1fmV2lXDu7NBi01iIR5RDdXIX0Gy7DxKS/view",
    "paperFolder": "https://drive.google.com/drive/folders/1tNvTuOETglEzEFuPP1pWf5wCcu2oMo7j",
    "notes": "https://drive.google.com/file/d/1skXUWUc6w_dsgvbO2AwRKrNB8s9TYYDT/view",
    "notesKind": "summary",
    "xlsx": "https://drive.google.com/file/d/1VnIQDGcSqFkAWtsMmRH9jVeI0g_iCOvn/view",
    "folder": "https://drive.google.com/drive/folders/1j_0UH6sSWZKAse3Ciy91wPh85DQKzHVP",
    "local": {
     "q": "papers/Jun 2019 - Question paper.pdf",
     "a": "papers/Jun 2019 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-07",
     "marks": 12,
     "by": "Claude",
     "notes": "Unseen, 48 min for (a)+(b) (36 allowed). (c) skipped by choice to mirror today's format: technical (a) 3/5 + (b) 7/15 = 10/20, professional 2/5. FCF valuation structure perfect (growing perpetuity on post-tax CF, level perpetuity on capex, yr3 factor). Lost: debt at book 200 not MV 220, pre-tax Kd in WACC, group asset beta as 1.21/0.6 instead of ungearing 1.4, no discussion of results. Model: WACC 9.5% to 9.9%, Poynins beta 0.935, Ke 9.0%, value 331.4m. Marking PDF: notes/marking/Newimber-Co-Jun2019-Q3-Marking.pdf."
    }
   ],
   "vifhe": [
    {
     "id": "2494056",
     "title": "AFM LIVE CLASS 2 - JANUARY-2026 - JUNE 2019 Q3 NEWIMBER",
     "where": "Course Content > Past Paper Bank",
     "min": 190
    }
   ]
  },
  {
   "id": "Q15",
   "tier": 2,
   "name": "NPP Ltd & Sun plc",
   "sitting": "Jun 2024 webinar handout",
   "marks": null,
   "topic": "Reconstruction & unbundling",
   "note": "Tutor handout: demerger and share-for-share ratio. Open it from the tutor portal (June 2024 webinar).",
   "why": null,
   "day": 9,
   "where": "Tutor portal: June 2024 webinar handout",
   "links": {},
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436835",
     "title": "June 24 Day 1 - June 24 webinar handout - share for share ratio and demerger",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 195,
     "note": "June 2024 webinar handout: share-for-share ratio and demerger."
    }
   ]
  },
  {
   "id": "Q16",
   "tier": 1,
   "name": "GCR Co",
   "sitting": "Jun 2025 Q3",
   "marks": 25,
   "topic": "Performance / ratio analysis",
   "note": "Ratio and trend analysis v a competitor, investor and company view, omissions. 10 marks calculations.",
   "why": null,
   "day": 15,
   "where": "Drive: Past papers and relevant material > June 2025 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1-nDU2qeq_gTI_iQYnZ6ish0EV__12eyA/view",
    "a": "https://drive.google.com/file/d/1xOQ_38AcY60C05ha01rRrBDZuslq8kyN/view",
    "paperFolder": "https://drive.google.com/drive/folders/17M9tdGWHYuocvS470L-WNZfjxwKyHEK3",
    "local": {
     "q": "papers/Jun 2025 - Question paper.pdf",
     "a": "papers/Jun 2025 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2536537",
     "title": "September 2025 game changer day # 1 - June 2025 past paper - mergers and acquisitions I interest rate hedging I ratios",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 253,
     "note": "Jun 2025 past paper walk-through; GCR is the ratios part."
    }
   ]
  },
  {
   "id": "Q17",
   "tier": 1,
   "name": "Mahoney Co",
   "sitting": "Jun 2024 Q1",
   "marks": 50,
   "topic": "FX hedging",
   "note": "Netting, forward vs futures, currency swap vs option. Also in Mock 1.",
   "why": null,
   "day": 10,
   "where": "Drive: Past papers and relevant material > March/June 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1OuGtlRhiI5NdwrLfC0Bgn3xC4eQk0RhZ/view",
    "a": "https://drive.google.com/file/d/1dVmmg3OUd1CHOt0IUUw0lYR7nxF1Gaft/view",
    "paperFolder": "https://drive.google.com/drive/folders/17kD5IVxm-DvswKoZno0QS3XsGzT6AZgP",
    "notes": "https://drive.google.com/file/d/1iJ8Hik7FnpJdGygnl5vb89nF9YlaOIH0/view",
    "xlsx": "https://drive.google.com/file/d/1LtI7qFP7KZszUB7Lor6Us_9waPU55cYC/view",
    "local": {
     "q": "papers/Jun 2024 - Question paper.pdf",
     "a": "papers/Jun 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-11-30",
     "marks": 40.8,
     "by": "Gemini",
     "notes": "Marked by Gemini (date logged, not sat). Raw 36/50. Technical 30/40: protectionism 6/7, multilateral netting 7/7, hedging 5/6, discussion 5/5, project NPV 7/7, final discussion/conclusion 0/8 (left blank, credited at 60% = 4.8 by your rule). Professional 6/10. Total 40.8 = 36 + 4.8. Workings in june 25 afm.xlsx."
    }
   ],
   "vifhe": [
    {
     "id": "2436838",
     "title": "ACCA AFM Day 2 | Past Paper Question Jun'24 Q# 1 | SEP\"24 - mahoney company",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 129
    }
   ]
  },
  {
   "id": "Q18",
   "tier": 1,
   "name": "Zhichi Co",
   "sitting": "Dec 2021 Q1",
   "marks": 50,
   "topic": "Cost of capital & APV",
   "note": "APV 50-marker (subsidised loan, tax shield, issue costs) + securitisation. Only if Amberle scores under 60%.",
   "why": "APV has not been examined since this paper (Dec 2021), and no 2023-2025 question on the list covers it. Zhichi is the newest APV question and has an examiner report in the project.",
   "day": 18,
   "where": "Drive: Past papers and relevant material > Dec 2021 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1Jn-R-bTb06JQZ56pm_Vaf0pbvCwY7luq/view",
    "a": "https://drive.google.com/file/d/1gx7dcLKWNeelL2buWu6QoW0JDfLrCeCj/view",
    "paperFolder": "https://drive.google.com/drive/folders/1XSt07MdBHglZf0XHLXEQmD51_qjBeC8P",
    "notes": "https://drive.google.com/file/d/1EbD38RU9glSVAZ84CeIhbPUXKMRp4Zm7/view",
    "xlsx": "https://drive.google.com/file/d/1wVzfC2KTjXQdSrM7CHF2zWNcFLLOSLhV/view",
    "folder": "https://drive.google.com/drive/folders/1FlfcC498A0Ektrdp1cVNbqLicdRHDQew",
    "local": {
     "q": "papers/Dec 2021 - Question paper.pdf",
     "a": "papers/Dec 2021 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182201",
     "title": "Live session 5 (16- July - 2023)-Eng - december 2021 Question # 1 - zhichi company - adjusted present value",
     "where": "Course Content > December 2021 past paper",
     "min": 126
    }
   ]
  },
  {
   "id": "Q19",
   "tier": 2,
   "name": "Pault Co",
   "sitting": "Dec 2016 Q4",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "Forward rates from the spot yield curve, swap payments and swap value. Do (a)(i) and (b) as a drill.",
   "why": "Bonds, yield curve and credit spreads: no 2023-2025 question on the list. Pault is the newest one (the tutor solved it live in Jun 2026).",
   "day": 12,
   "where": "Drive: Past papers and relevant material > Dec 2016 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/187_VoKgEtOTzVrA4IBe-ruj3XRflp9ns/view",
    "a": "https://drive.google.com/file/d/1FDB8say1NAwaAdyko8opupS29j2ks5kg/view",
    "paperFolder": "https://drive.google.com/drive/folders/1Km9AifthDqBqcvMYcY9bEuGutK8iJJ3c",
    "xlsx": "https://drive.google.com/file/d/1AwbHw5GmGTp9lTuc3XvtPF80RFXiKFY5/view",
    "local": {
     "q": "papers/Dec 2016 - Question paper.pdf",
     "a": "papers/Dec 2016 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182107",
     "title": "Credit risk, credit migration and return rate (14 minutes)",
     "where": "Course Content > Chapter # 12 - Credit Risk and Bond valuation",
     "min": 14,
     "note": "No Pault video. Chapter lectures on credit risk and bonds."
    },
    {
     "id": "2182108",
     "title": "Credit risk table and valuation of bonds (36 minutes)",
     "where": "Course Content > Chapter # 12 - Credit Risk and Bond valuation",
     "min": 36
    }
   ]
  },
  {
   "id": "Q20",
   "tier": 1,
   "name": "Northney Co",
   "sitting": "Dec 2024 Q1",
   "marks": 50,
   "topic": "FX hedging",
   "note": "Section A: treasury relocation, multilateral netting, currency futures, IR collar for a deposit. Your Section A hedging rehearsal.",
   "why": null,
   "day": 15,
   "where": "Drive: Past papers and relevant material > December 2024 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/13Uet8PA4tGeasfB_OCpWu5PUpGq-F8p7/view",
    "a": "https://drive.google.com/file/d/1E71aZqYJ4Y1L9bhOmQNbN3ppqqxQzKFw/view",
    "paperFolder": "https://drive.google.com/drive/folders/1glg5tejEQcyNOVslsy0W188r2LshpK0V",
    "xlsx": "https://drive.google.com/file/d/1dnjX7VBWT6Rh616QaSZ373UujFYg_dZK/view",
    "local": {
     "q": "papers/Dec 2024 - Question paper.pdf",
     "a": "papers/Dec 2024 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436849",
     "title": "AFM | Day 1 | Dec'24 Q#1 - Hedging | List of top 50 questions to do for Mar'25 attempt | Mar'25",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 170
    }
   ]
  },
  {
   "id": "Q21",
   "tier": 1,
   "name": "Fitzharis Co",
   "sitting": "Dec 2020 Q3",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "UNSEEN test after Lurgshall and Daikon: swap v traded collar on a $48m loan, payments between counterparties, option value drivers.",
   "why": "Interest rate swaps: none of the 2023-2025 papers has a swap calculation, and Fitzharis is the only swap question on the list.",
   "day": 15,
   "where": "Drive: Past papers and relevant material > Dec 2020 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1RrvxbNn41XGF0DkMT9we5xI3t87sFszC/view",
    "a": "https://drive.google.com/file/d/1mskeXaWKgXoVvuFKPOVx3A46Uodv0-FO/view",
    "paperFolder": "https://drive.google.com/drive/folders/1eOfD38CbLQWhRtlDNXcurIFTfxk2GF4B",
    "notes": "https://drive.google.com/file/d/1kIGE5lZGvM-s3qw2rzMK-ypsp3e9dcUo/view",
    "xlsx": "https://drive.google.com/file/d/1ZGQg-5HRb-cu-CP-NWuxa4Wp2wGOc1Uv/view",
    "folder": "https://drive.google.com/drive/folders/1EGm0z6jnJe9vmzxRhEm6vEvQFq69fovl",
    "local": {
     "q": "papers/Dec 2020 - Question paper.pdf",
     "a": "papers/Dec 2020 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182168",
     "title": "Live session (03- Sep- 2023) - D20Q3 fitzharis - swap and interest rate hedging",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 96,
     "note": "Watch after your unseen attempt."
    }
   ]
  },
  {
   "id": "Q22",
   "tier": 1,
   "name": "Kampai Co",
   "sitting": "Jun 2025 Q1",
   "marks": 50,
   "topic": "M&A & valuation",
   "note": "All-report Section A: P/E + FCF valuation, gains, financing, ethics. Also in Mock 3.",
   "why": null,
   "day": 17,
   "where": "Drive: Past papers and relevant material > June 2025 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1-nDU2qeq_gTI_iQYnZ6ish0EV__12eyA/view",
    "a": "https://drive.google.com/file/d/1xOQ_38AcY60C05ha01rRrBDZuslq8kyN/view",
    "paperFolder": "https://drive.google.com/drive/folders/17M9tdGWHYuocvS470L-WNZfjxwKyHEK3",
    "xlsx": "https://drive.google.com/file/d/1z3KGJEoa4pclQnugMSesMtWTB8VUhkdD/view",
    "local": {
     "q": "papers/Jun 2025 - Question paper.pdf",
     "a": "papers/Jun 2025 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2536537",
     "title": "September 2025 game changer day # 1 - June 2025 past paper - mergers and acquisitions I interest rate hedging I ratios",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 253,
     "note": "Jun 2025 past paper walk-through; Kampai is the M&A part."
    }
   ]
  },
  {
   "id": "Q23",
   "tier": 2,
   "name": "Halstock Co",
   "sitting": "Dec 2025 Q2",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "FCF valuation, synergies, % gain. Also in Mock 4.",
   "why": null,
   "day": 21,
   "where": "Drive: Past papers and relevant material > September December 2025 past paper",
   "links": {
    "q": "https://drive.google.com/file/d/1UlZLuQkLcLKrlp4PR5le69TKdKEZXAzQ/view",
    "a": "https://drive.google.com/file/d/1UimKd767R6bfTX8xV7Xd2uNeoVoA68qE/view",
    "paperFolder": "https://drive.google.com/drive/folders/19FKtKvnf3-cM3Mpp8JvMGTNteJXMkMBq",
    "notes": "https://drive.google.com/file/d/1F_4qePxOO6ZCqd1QEKlIp32CsTAGkGRm/view",
    "xlsx": "https://drive.google.com/file/d/1pcHWKxu6KcBwRBlg28q4-8rNlNvurQQb/view"
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-06",
     "marks": 16.5,
     "by": "Claude",
     "notes": "Unseen, CBE spreadsheet, time not recorded. Technical 13.5/20 ((a) 6/9, (b) 3.5/5, (c) 4/6) + professional 3/5. Cash flows, flat perpetuity at the yr4 factor and 85% equity all right. Synergies entered as 326 not 18.6; added the 31.5 required gain into the gain line. Model: 19.9% with synergies, 12.4% without. Marking PDF: notes/marking/Halstock-Co-Dec2025-Q2-Marking.pdf."
    }
   ],
   "vifhe": [
    {
     "id": "2526824",
     "title": "Game Changer Webinar Series Day 1 - Dec 25 Past Paper, Investment Appraisal and Risk Management| March'26 Attempt",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 182,
     "note": "Covers a paper you keep for a mock: watch only after sitting it."
    }
   ]
  },
  {
   "id": "Q24",
   "tier": 1,
   "name": "Drimpton Co",
   "sitting": "Dec 2025 Q1",
   "marks": 50,
   "topic": "Investment appraisal (NPV / international)",
   "note": "Overseas NPV (20 marks), assumptions, ESG. Also in Mock 4.",
   "why": null,
   "day": 21,
   "where": "Drive: Past papers and relevant material > September December 2025 past paper",
   "links": {
    "q": "https://drive.google.com/file/d/1UlZLuQkLcLKrlp4PR5le69TKdKEZXAzQ/view",
    "a": "https://drive.google.com/file/d/1UimKd767R6bfTX8xV7Xd2uNeoVoA68qE/view",
    "paperFolder": "https://drive.google.com/drive/folders/19FKtKvnf3-cM3Mpp8JvMGTNteJXMkMBq",
    "notes": "https://drive.google.com/file/d/1kOeANN1rGACif-ELscqeb7oeulhvcbA6/view",
    "xlsx": "https://drive.google.com/file/d/1AjVuz20oWSRY0uE8qu0k112JqKyhpndR/view"
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2526824",
     "title": "Game Changer Webinar Series Day 1 - Dec 25 Past Paper, Investment Appraisal and Risk Management| March'26 Attempt",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 182,
     "note": "Covers a paper you keep for a mock: watch only after sitting it."
    }
   ]
  },
  {
   "id": "Q25",
   "tier": 2,
   "name": "Eview Co",
   "sitting": "Dec 2017 Q2",
   "marks": 25,
   "topic": "Reconstruction & unbundling",
   "note": "Unbundling: sale price of a division and its effect on the statement of financial position, EPS and WACC.",
   "why": "Second reconstruction question: it covers a financial reconstruction scheme, which Newimber and the NPP handout do not. No recent alternative on the list.",
   "day": 18,
   "where": "Drive: Past papers and relevant material > Dec 2017 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1QmCfY_e-BUghGaL_ZmWwsarwjeA7DXEI/view",
    "a": "https://drive.google.com/file/d/115iwn71UoAvzr0vKyoVG9cM0z9XVqlqQ/view",
    "paperFolder": "https://drive.google.com/drive/folders/14zsxIp0dyS3URCqa_mjHqZOTdRuKcPcK",
    "xlsx": "https://drive.google.com/file/d/1x_FrTsG3Y2VRIXJsx4UlyzqMgctaBGxQ/view",
    "local": {
     "q": "papers/Dec 2017 - Question paper.pdf",
     "a": "papers/Dec 2017 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182147",
     "title": "Live Class 3-April 09 2023 - December 2017 Question # 2 Eview cinemas",
     "where": "Course Content > Live Sessions - June 2023",
     "min": 85
    }
   ]
  },
  {
   "id": "Q26",
   "tier": 3,
   "name": "Vogel Co",
   "sitting": "Jun 2014 Q3",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "folder": "https://drive.google.com/drive/folders/123a0bLgHa7q4pfKVcHlSsqUVS-bwccoZ",
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182073",
     "title": "Vogel Company - complete question solved on excel, for excel file whatsapp me)",
     "where": "Course Content > Practice Yourself #2",
     "min": 76
    }
   ]
  },
  {
   "id": "Q27",
   "tier": 3,
   "name": "Makonis Co",
   "sitting": "Dec 2013 Q3",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182077",
     "title": "02. Makonis Company - complete question solved on excel, for excel file whatsapp me)",
     "where": "Course Content > Practice Yourself #3",
     "min": 79
    }
   ]
  },
  {
   "id": "Q28",
   "tier": 2,
   "name": "Hathway Co",
   "sitting": "Mar 2020 Q3",
   "marks": 25,
   "topic": "Investment appraisal (NPV / international)",
   "note": "Expected NPV, decision tree, sell-the-concept alternative. Do (a)(i)-(iii).",
   "why": "The only question in the library that drills expected NPV and a decision tree, which recent papers use inside investment appraisal.",
   "day": 18,
   "where": "Drive: Past papers and relevant material > March 2020",
   "links": {
    "q": "https://drive.google.com/file/d/17XKO0SuIWBaA_R9OniP7VxmUREV6j8Nv/view",
    "a": "https://drive.google.com/file/d/1KWW_C3r5kLXfSyMrJ-xX9DHFcfaMR0pI/view",
    "paperFolder": "https://drive.google.com/drive/folders/1oIUej65n4DP-1jtplSVrR8j-vxaGuRQF",
    "folder": "https://drive.google.com/drive/folders/1crRB_nFger-sxQyTIgPaVHqyJQ-0TI8C",
    "local": {
     "q": "papers/Mar 2020 - Question paper.pdf",
     "a": "papers/Mar 2020 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182194",
     "title": "March 2020 Question # 3 - Hathway company advanced investment appraisal (1 hour 26mins)",
     "where": "Course Content > March 2020 past paper",
     "min": 86
    }
   ]
  },
  {
   "id": "Q29",
   "tier": 3,
   "name": "Proteus Co",
   "sitting": "Dec 2011 Q4",
   "marks": 18,
   "topic": "Reconstruction & unbundling",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182145",
     "title": "Live Class 1-26 March 2023 - December 2011 Question # 4 Proteus Limited practice question",
     "where": "Course Content > Live Sessions - June 2023",
     "min": 96
    }
   ]
  },
  {
   "id": "Q30",
   "tier": 3,
   "name": "Staple Group",
   "sitting": "Jun 2016 Q3",
   "marks": 25,
   "topic": "Reconstruction & unbundling",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2016 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1YmqF3EnEtkfssuKD5xaWX_cDIlk19WG8/view",
    "a": "https://drive.google.com/file/d/1q46tHdx0Y3HZ0wmUTH_43iP41vDHclL5/view",
    "paperFolder": "https://drive.google.com/drive/folders/10I6gWZhxdcbgKdS5rXxLV9RwsZC2T7Hy",
    "local": {
     "q": "papers/Jun 2016 - Question paper.pdf",
     "a": "papers/Jun 2016 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182146",
     "title": "Live Class 2-02 April 2023 - June 2016 Question # 3 Staple group practice question",
     "where": "Course Content > Live Sessions - June 2023",
     "min": 88
    }
   ]
  },
  {
   "id": "Q31",
   "tier": 1,
   "name": "Amberle Co",
   "sitting": "Dec 2018 Q3",
   "marks": 25,
   "topic": "Cost of capital & APV",
   "note": "APV: base-case NPV at ungeared Ke, issue costs, tax shield, subsidised loan. Text answer, fast to self-check.",
   "why": "Fastest full APV question with a clean model answer; APV came up in 3 of the last 8 sittings and you have never done one.",
   "day": 13,
   "where": "Drive: Past papers and relevant material > Dec 2018 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1DIxkHYOdtvpoZkrnB7rIDjVUK4-I4XZs/view",
    "a": "https://drive.google.com/file/d/1ZDXGTtf9Ts3BceezCep03OiRz2WMRtXx/view",
    "paperFolder": "https://drive.google.com/drive/folders/1VMKmEu0XeoXPQNTijfFzqfgikeFCxUCX",
    "notes": "https://drive.google.com/file/d/1f6heIkfMoYwcW3R5xhL7z3TTS-otuakQ/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1QT9HGp3_j41gx0ceeiqObr2F5oruN_vB",
    "local": {
     "q": "papers/Dec 2018 - Question paper.pdf",
     "a": "papers/Dec 2018 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-01",
     "marks": 13,
     "by": "Claude",
     "notes": "First attempt, 35 of 49 minutes. Scored in today's format: technical 12.5/25 scaled to 10/20, plus professional skills 3/5 = 13/25. (a) 8/15: base case, Ke and subsidy right; bank loan treated as interest-only (tax shield 5.56m vs 3.74m), issue costs and subsidised-loan tax shield missing, Y1 working capital inflation skipped, no sensitivity comment. APV 9.55m vs model 7.73m. (b) 4.5/10: refinancing and gearing points, no pecking order, matching or economic environment. Prof 3/5: analysis 2/2, scepticism 0/1, commercial 1/2. Claude 13.4, Gemini afm-examiner 12.6 (technical 12/25 + 3/5). Under 60%, so Zhichi's APV part on day 18 is a must. Marking script: notes/marking/Amberle-Co-Dec2018-Q3-Marking.pdf"
    }
   ],
   "vifhe": [
    {
     "id": "2502914",
     "title": "ACCA AFM Live class 1st Feb 2026 - December 24 Q3 dividend valuation method and December 2018 Q3 Adjusted present value method",
     "where": "Course Content > Past Paper Bank",
     "min": 205,
     "note": "Live class: Dec 2024 Q3 then Dec 2018 Q3 (Amberle)."
    },
    {
     "id": "2579481",
     "title": "Adjusted Present Value - Financing Side Effects - Treatment Of Subsidised Loan",
     "where": "Course Content > Chapter # 11 - Risk adjusted WACC and Adjusted present value",
     "min": 21,
     "note": "Chapter 11 short lecture on the subsidised loan."
    }
   ]
  },
  {
   "id": "Q32",
   "tier": 3,
   "name": "Sigra Co",
   "sitting": "Dec 2012 Q3",
   "marks": 20,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "xlsx": "https://drive.google.com/file/d/19YtrlpnZGfLidvHI6TG5H9l57hDI-_nB/view",
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2526575",
     "title": "Practice Session 2 - AFM December 2012 Question 3 - Sigra and Dentro",
     "where": "Course Content > Past Paper Bank",
     "min": 64
    }
   ]
  },
  {
   "id": "Q33",
   "tier": 3,
   "name": "Burung Co",
   "sitting": "Jun 2014 Q2",
   "marks": 25,
   "topic": "Cost of capital & APV",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "notes": "https://drive.google.com/file/d/1uIH613BEnh7elA3cWvDBj1E47Ria_oRm/view",
    "folder": "https://drive.google.com/drive/folders/1se65PXbUG396uX0pmSjG0xmwS1pSWJ1M",
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182104",
     "title": "Burung Co - June 2014 Question # 2 - APV practice",
     "where": "Course Content > Practice Yourself #6",
     "min": 136
    }
   ]
  },
  {
   "id": "Q34",
   "tier": 3,
   "name": "Lamri Co",
   "sitting": "Dec 2010 Q4",
   "marks": 20,
   "topic": "Dividend capacity & policy",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182084",
     "title": "D10Q4 Lamri and D19Q2 Cadnam - dividend policy",
     "where": "Course Content > Practice Yourself #4 and #5",
     "min": 142
    }
   ]
  },
  {
   "id": "Q35",
   "tier": 3,
   "name": "Prysor Co",
   "sitting": "Jun 2022 Q1",
   "marks": 50,
   "topic": "Investment appraisal (NPV / international)",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2022 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1x8AFWY4dMnvp5IdBzxqmAc6zFf0KhcrX/view",
    "a": "https://drive.google.com/file/d/1KNMfIxR_YU68GMw9Lxj_AizfVjcVLq3r/view",
    "paperFolder": "https://drive.google.com/drive/folders/1OPAGWGTAzmIX60gMZNbmKb6crWkFUqrR",
    "locked": true,
    "folder": "https://drive.google.com/drive/folders/1heYi1fh_BBM_qqqgbcervJNzIcdZYibU",
    "local": {
     "q": "papers/Jun 2022 - Question paper.pdf",
     "a": "papers/Jun 2022 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182208",
     "title": "Live Session( 29 January 2023) - J22 Q1 Prysor",
     "where": "Course Content > June 2022 past paper",
     "min": 189
    }
   ]
  },
  {
   "id": "Q36",
   "tier": 3,
   "name": "Westparley Co",
   "sitting": "Mar 2020 Q1",
   "marks": 50,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > March 2020",
   "links": {
    "q": "https://drive.google.com/file/d/17XKO0SuIWBaA_R9OniP7VxmUREV6j8Nv/view",
    "a": "https://drive.google.com/file/d/1KWW_C3r5kLXfSyMrJ-xX9DHFcfaMR0pI/view",
    "paperFolder": "https://drive.google.com/drive/folders/1oIUej65n4DP-1jtplSVrR8j-vxaGuRQF",
    "folder": "https://drive.google.com/drive/folders/1-v06kRwb4eux-bQjXvlGUJtmed19txCV",
    "local": {
     "q": "papers/Mar 2020 - Question paper.pdf",
     "a": "papers/Mar 2020 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182191",
     "title": "Live session 2 (2 - july - 2023)-Eng - march 2020 question # 1 - westparley",
     "where": "Course Content > March 2020 past paper",
     "min": 98
    }
   ]
  },
  {
   "id": "Q37",
   "tier": 3,
   "name": "Kerrin Co & Danton Co",
   "sitting": "Dec 2019 Q3",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "The tutor's list says Q2; the Drive folder shows it is Dec 2019 Q3.",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2019 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/17i_nMlecgL09tIZxpv0HSu_DCktOeya-/view",
    "a": "https://drive.google.com/file/d/1uOZfAZ1SjVEq1H_38JC5-omXJN5SeNFO/view",
    "paperFolder": "https://drive.google.com/drive/folders/1sNgcNUQOYLjqAAxq9DNcI7jSJrmJP59w",
    "notes": "https://drive.google.com/file/d/1Mk0EJBYBNcAio-x_urxYEPhJSu0RX-xJ/view",
    "notesKind": "summary",
    "xlsx": "https://drive.google.com/file/d/11dIUpM1nbwiTJS_Rm4nxLd83q7L8Hflh/view",
    "folder": "https://drive.google.com/drive/folders/16G1cgiC3AoS8PX6EnmYbyxgZ1JUHPnNR",
    "local": {
     "q": "papers/Dec 2019 - Question paper.pdf",
     "a": "papers/Dec 2019 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182156",
     "title": "Live session 3 (9- july - 2023)-Eng - D19Q3 - KERRING AND DENTRO",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 132
    }
   ]
  },
  {
   "id": "Q38",
   "tier": 3,
   "name": "Nubo Co",
   "sitting": "Dec 2013 Q4",
   "marks": 25,
   "topic": "Reconstruction & unbundling",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2528043",
     "title": "Practice Session 4 - Past Paper Question December 2013 Nubo company",
     "where": "Course Content > Past Paper Bank",
     "min": 51
    }
   ]
  },
  {
   "id": "Q39",
   "tier": 3,
   "name": "Tippletine Co",
   "sitting": "Jun 2018 Q2",
   "marks": 25,
   "topic": "Cost of capital & APV",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2018 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1qO0gDRuj5MML2fEZ_xW_iBuJQjrQ9aGF/view",
    "a": "https://drive.google.com/file/d/1t_mG9tPq9nIc4l9NDZ1RLHLtI5bHf6mC/view",
    "paperFolder": "https://drive.google.com/drive/folders/1oYAYca_VprwNZM93LeH4ji47jygRoF93",
    "notes": "https://drive.google.com/file/d/1fYiciduTFys5jaGttqUzPG4cX-EfL7GB/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1d9fD0vv6bERBUjC-hKJ60y5CWPr5XWVV",
    "local": {
     "q": "papers/Jun 2018 - Question paper.pdf",
     "a": "papers/Jun 2018 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182251",
     "title": "02. Video Solution Tippletine (June 2018 Q2 ACCA) - APV Part 1",
     "where": "Course Content > June 2018 Past paper",
     "min": 19,
     "note": "Part 1 of 5 (all in the June 2018 Past paper folder, about 3 h)."
    }
   ]
  },
  {
   "id": "Q40",
   "tier": 3,
   "name": "Arthuro Co",
   "sitting": "Jun 2018 Q3",
   "marks": 25,
   "topic": "Dividend capacity & policy",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2018 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1qO0gDRuj5MML2fEZ_xW_iBuJQjrQ9aGF/view",
    "a": "https://drive.google.com/file/d/1t_mG9tPq9nIc4l9NDZ1RLHLtI5bHf6mC/view",
    "paperFolder": "https://drive.google.com/drive/folders/1oYAYca_VprwNZM93LeH4ji47jygRoF93",
    "notes": "https://drive.google.com/file/d/1fYiciduTFys5jaGttqUzPG4cX-EfL7GB/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1a3pc8lQMG-8eYjNRSrYCowdpXmmLS1-F",
    "local": {
     "q": "papers/Jun 2018 - Question paper.pdf",
     "a": "papers/Jun 2018 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182256",
     "title": "02. Video Solution Arutho Company (June 2018 Q3 ACCA) Dividend Capacity",
     "where": "Course Content > June 2018 Past paper",
     "min": 75
    }
   ]
  },
  {
   "id": "Q41",
   "tier": 3,
   "name": "Chithrust Co",
   "sitting": "Dec 2016 Q3",
   "marks": 25,
   "topic": "Dividend capacity & policy",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2016 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/187_VoKgEtOTzVrA4IBe-ruj3XRflp9ns/view",
    "a": "https://drive.google.com/file/d/1FDB8say1NAwaAdyko8opupS29j2ks5kg/view",
    "paperFolder": "https://drive.google.com/drive/folders/1Km9AifthDqBqcvMYcY9bEuGutK8iJJ3c",
    "notes": "https://drive.google.com/file/d/1K6pLbib1aqIHs5pTkjoHQbFEK0fkDflK/view",
    "local": {
     "q": "papers/Dec 2016 - Question paper.pdf",
     "a": "papers/Dec 2016 - Answers.pdf"
    }
   },
   "video": false,
   "attempts": []
  },
  {
   "id": "Q42",
   "tier": 2,
   "name": "Fernhurst Co",
   "sitting": "Dec 2016 Q2",
   "marks": 25,
   "topic": "Investment appraisal (NPV / international)",
   "note": "Project duration and the % change in selling price for zero NPV (sensitivity). Do (a) and (b).",
   "why": "Project duration and sensitivity are examinable investment-appraisal methods you have not done; this is the cleanest drill.",
   "day": 18,
   "where": "Drive: Past papers and relevant material > Dec 2016 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/187_VoKgEtOTzVrA4IBe-ruj3XRflp9ns/view",
    "a": "https://drive.google.com/file/d/1FDB8say1NAwaAdyko8opupS29j2ks5kg/view",
    "paperFolder": "https://drive.google.com/drive/folders/1Km9AifthDqBqcvMYcY9bEuGutK8iJJ3c",
    "xlsx": "https://drive.google.com/file/d/1r9NZoiQwoaSZL1zVelC4h68QDs_ypAcN/view",
    "local": {
     "q": "papers/Dec 2016 - Question paper.pdf",
     "a": "papers/Dec 2016 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2621729",
     "title": "Fernhurst Co",
     "where": "Weekly Assignment > Assignment - 01",
     "min": 97
    }
   ]
  },
  {
   "id": "Q43",
   "tier": 3,
   "name": "Armstrong Group",
   "sitting": "Dec 2015 Q2",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "The tutor tags it FX; it is netting + an interest-rate collar.",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2399669",
     "title": "02. Video Solution - Amstrong Group (Dec 2015 Q2 ACCA)",
     "where": "Course Content > Practice Yourself - 17 (Amstrong Co Dec 2015 Q2 ACCA) Time: 30 minutes",
     "min": 54
    }
   ]
  },
  {
   "id": "Q44",
   "tier": 3,
   "name": "CMC Co",
   "sitting": "Jun 2014 Q1",
   "marks": 50,
   "topic": "FX hedging",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "folder": "https://drive.google.com/drive/folders/1YAGXB0931k9vX9fqwZ-_L-AEqT_00mCy",
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": false,
   "attempts": []
  },
  {
   "id": "Q45",
   "tier": 2,
   "name": "Daikon Co",
   "sitting": "Jun 2015 Q4",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "Futures, options and a COLLAR on a loan, with a full text model answer. Do the collar calculation; ignore the old answer's under/over-hedge lines. Question p.207, answer pp.183-184 of the bundle.",
   "why": "Old P4 question, but the cleanest collar-on-a-loan calculation with a worked answer.",
   "day": 12,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf",
     "qPage": 207,
     "aPage": 183
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436848",
     "title": "ACCA AFM | Day 2 | Interest Rate Swaps & Collars | Dec'24",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 90,
     "note": "No Daikon video. Dec 2024 webinar on interest rate swaps and collars."
    }
   ]
  },
  {
   "id": "Q46",
   "tier": 3,
   "name": "Nutourne Co",
   "sitting": "Dec 2018 Q2",
   "marks": 25,
   "topic": "FX hedging",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2018 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1DIxkHYOdtvpoZkrnB7rIDjVUK4-I4XZs/view",
    "a": "https://drive.google.com/file/d/1ZDXGTtf9Ts3BceezCep03OiRz2WMRtXx/view",
    "paperFolder": "https://drive.google.com/drive/folders/1VMKmEu0XeoXPQNTijfFzqfgikeFCxUCX",
    "notes": "https://drive.google.com/file/d/1f6heIkfMoYwcW3R5xhL7z3TTS-otuakQ/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1zfLGISxEzt3_flp-2aqsDhH1qmCF43eR",
    "local": {
     "q": "papers/Dec 2018 - Question paper.pdf",
     "a": "papers/Dec 2018 - Answers.pdf"
    }
   },
   "video": false,
   "attempts": []
  },
  {
   "id": "Q47",
   "tier": 2,
   "name": "Adverane Co",
   "sitting": "Jun 2018 Q4",
   "marks": 25,
   "topic": "FX hedging",
   "note": "Money market hedge + currency futures on a CHF payment. Do (a) only, money market lines first.",
   "why": "The cleanest money market hedge layout in the library; you have not done one.",
   "day": 15,
   "where": "Drive: Past papers and relevant material > Jun 2018 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1qO0gDRuj5MML2fEZ_xW_iBuJQjrQ9aGF/view",
    "a": "https://drive.google.com/file/d/1t_mG9tPq9nIc4l9NDZ1RLHLtI5bHf6mC/view",
    "paperFolder": "https://drive.google.com/drive/folders/1oYAYca_VprwNZM93LeH4ji47jygRoF93",
    "notes": "https://drive.google.com/file/d/1fYiciduTFys5jaGttqUzPG4cX-EfL7GB/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1DWZhy7oIQkRQ2dmFgHtWJ-Q5oyXcLtkp",
    "local": {
     "q": "papers/Jun 2018 - Question paper.pdf",
     "a": "papers/Jun 2018 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182257",
     "title": "02. Video Solution - Adverane Company (June 2018 Q4 ACCA) - Multinetting, Hedging Part 1",
     "where": "Course Content > June 2018 Past paper",
     "min": 36
    },
    {
     "id": "2182258",
     "title": "03. Video Solution - Adverane Company (June 2018 Q4 ACCA) - Multinetting, Hedging Part 2",
     "where": "Course Content > June 2018 Past paper",
     "min": 6
    }
   ]
  },
  {
   "id": "Q48",
   "tier": 3,
   "name": "Digunder",
   "sitting": "Dec 2007 Q3",
   "marks": 20,
   "topic": "Real options / Black-Scholes",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182263",
     "title": "02. Video Solution - Digunder (Dec 2007 Q3 ACCA) Option to Delay",
     "where": "Course Content > Digunder Company - December 2007 Q3 ACCA",
     "min": 23
    }
   ]
  },
  {
   "id": "Q49",
   "tier": 3,
   "name": "Colvin Co",
   "sitting": "Dec 2020 Q2",
   "marks": 25,
   "topic": "Investment appraisal (NPV / international)",
   "note": "3 marked scripts in the project (Mind of the Marker Q2).",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2020 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1RrvxbNn41XGF0DkMT9we5xI3t87sFszC/view",
    "a": "https://drive.google.com/file/d/1mskeXaWKgXoVvuFKPOVx3A46Uodv0-FO/view",
    "paperFolder": "https://drive.google.com/drive/folders/1eOfD38CbLQWhRtlDNXcurIFTfxk2GF4B",
    "notes": "https://drive.google.com/file/d/1kkNPxogY-GpInRgxxjlgFGzJtxxVPDJm/view",
    "xlsx": "https://drive.google.com/file/d/1gaiz4uS7MCfS4vIbqEsMJimpX1W6op1s/view",
    "folder": "https://drive.google.com/drive/folders/1tnNXb9TtfWRNZXMMQ10YNvbQ9xxt5O8B",
    "local": {
     "q": "papers/Dec 2020 - Question paper.pdf",
     "a": "papers/Dec 2020 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182152",
     "title": "Live session 1 (25 - June - 2023)-Eng - D20Q2 colvin - NPV",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 161
    }
   ]
  },
  {
   "id": "Q50",
   "tier": 3,
   "name": "Wardegul Co",
   "sitting": "Dec 2017 Q4",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2017 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1QmCfY_e-BUghGaL_ZmWwsarwjeA7DXEI/view",
    "a": "https://drive.google.com/file/d/115iwn71UoAvzr0vKyoVG9cM0z9XVqlqQ/view",
    "paperFolder": "https://drive.google.com/drive/folders/14zsxIp0dyS3URCqa_mjHqZOTdRuKcPcK",
    "xlsx": "https://drive.google.com/file/d/1kkcONTIfg0kOj7KCYCzYEph3katobMXq/view",
    "local": {
     "q": "papers/Dec 2017 - Question paper.pdf",
     "a": "papers/Dec 2017 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182164",
     "title": "Live session 8 (06- Aug- 2023) - D17Q4 WARDEGUL - INTEREST RATE HEDGING",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 121
    }
   ]
  },
  {
   "id": "Q51",
   "tier": 2,
   "name": "Levante Co",
   "sitting": "Dec 2011 Q3",
   "marks": 18,
   "topic": "Bonds, yield curve & credit spreads",
   "note": "Watch the tutor solve it, then do (a) and (b) yourself: bond value from the yield curve + credit spread, % fall on a downgrade, coupon that issues at par. Same method as Kingtim (b).",
   "why": "Only bond question with a tutor video in VIFHE that uses the yield curve + credit spread method; Kingtim has no video.",
   "day": 13,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf",
     "qPage": 117,
     "aPage": 105
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182222",
     "title": "Live session(02-Sep-2023) Super details about yield curve, question practice for bonds, mergers and acquisitions (D11Q3 and J23Q1)",
     "where": "Course Content > June 2023 past paper (video solution of all question)",
     "min": 257,
     "note": "Levante is the D11Q3 part (yield curve and bonds); stop when it moves to Joshua (J23Q1), which you have done."
    },
    {
     "id": "2182176",
     "title": "GNT Co June 2011 Q3 Bond Valuation - solved on excel and includes macaulays duration",
     "where": "Course Content > Important live classes from previous sessions",
     "min": 38,
     "note": "Optional, 37 min: GNT Co (Jun 2011 Q3, P4 bundle page 106): bond yield to maturity and Macaulay duration solved in Excel."
    }
   ]
  },
  {
   "id": "Q52",
   "tier": 3,
   "name": "Arbore Co",
   "sitting": "Dec 2012 Q4",
   "marks": 20,
   "topic": "Capital rationing",
   "note": "Capital rationing has not appeared in the last 8 sittings.",
   "why": null,
   "day": null,
   "where": "Drive: tutor's merged P4 question and answer PDFs (old exam format)",
   "links": {
    "q": "https://drive.google.com/file/d/1Vip8bHpcIPy0VKEhYZ9BoJhB01P1q6Q-/view",
    "a": "https://drive.google.com/file/d/15iU-RdSBhjTmej5X5LL3DBQKy245RXj7/view",
    "bundle": true,
    "local": {
     "q": "papers/Old P4 bundle - Question paper.pdf",
     "a": "papers/Old P4 bundle - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182169",
     "title": "Live session (04- Sep- 2023) - D12Q4 Arbore company - capital rationing with linear programming",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 66
    }
   ]
  },
  {
   "id": "Q53",
   "tier": 3,
   "name": "Parafuel Co",
   "sitting": "Sep 2022 Q1",
   "marks": 50,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > September 2022",
   "links": {
    "q": "https://drive.google.com/file/d/1uxCWePIiWJgyaBhMR6sTVG3ESzuJJml8/view",
    "a": "https://drive.google.com/file/d/1GpmcBv4W__0d2isYJLkHkGZ8MEkVjvDp/view",
    "paperFolder": "https://drive.google.com/drive/folders/16f3zNbXmXWFaJe9Q989PKD2kpKRuRuPj",
    "local": {
     "q": "papers/Sep 2022 - Question paper.pdf",
     "a": "papers/Sep 2022 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436828",
     "title": "September 23 Day 1 - September 2022 Question # 1 - Para fuels",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 136
    }
   ]
  },
  {
   "id": "Q54",
   "tier": 3,
   "name": "Lough Co",
   "sitting": "Sep 2022 Q2",
   "marks": 25,
   "topic": "FX hedging",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > September 2022",
   "links": {
    "q": "https://drive.google.com/file/d/1uxCWePIiWJgyaBhMR6sTVG3ESzuJJml8/view",
    "a": "https://drive.google.com/file/d/1GpmcBv4W__0d2isYJLkHkGZ8MEkVjvDp/view",
    "paperFolder": "https://drive.google.com/drive/folders/16f3zNbXmXWFaJe9Q989PKD2kpKRuRuPj",
    "local": {
     "q": "papers/Sep 2022 - Question paper.pdf",
     "a": "papers/Sep 2022 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436829",
     "title": "September 23 Day 2 - September 2022 Question # 2 - Lough co.",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 75
    }
   ]
  },
  {
   "id": "Q55",
   "tier": 3,
   "name": "Fonder Co",
   "sitting": "Dec 2022 Q1",
   "marks": 50,
   "topic": "Interest rate hedging & netting",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2022 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1VWWfwWwUvNW-d5mfFdpPtuGgSusxxUfo/view",
    "a": "https://drive.google.com/file/d/1WzFyazR7MTTUGBJuObEIIb890TVVXgYw/view",
    "paperFolder": "https://drive.google.com/drive/folders/1nqk4zxOyjraiNYALCt9Sw9-kT9n02oLc",
    "locked": true,
    "local": {
     "q": "papers/Dec 2022 - Question paper.pdf",
     "a": "papers/Dec 2022 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436822",
     "title": "March 23 Day 1 - December 2022 Question # 1 - Fonder company",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 142
    }
   ]
  },
  {
   "id": "Q56",
   "tier": 3,
   "name": "Brandon Co",
   "sitting": "Dec 2021 Q2",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "Examiner report in the project.",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Dec 2021 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1Jn-R-bTb06JQZ56pm_Vaf0pbvCwY7luq/view",
    "a": "https://drive.google.com/file/d/1gx7dcLKWNeelL2buWu6QoW0JDfLrCeCj/view",
    "paperFolder": "https://drive.google.com/drive/folders/1XSt07MdBHglZf0XHLXEQmD51_qjBeC8P",
    "notes": "https://drive.google.com/file/d/1RZETJohocI47JxCx7wKcHHMyPldX5k2N/view",
    "xlsx": "https://drive.google.com/file/d/1d1r-ej_sdJc6Un5Fxk3U7XWA4bFlpJ-n/view",
    "folder": "https://drive.google.com/drive/folders/14PrPWyhQwo1Ux9DFakX1kAJBEhPRs6O0",
    "local": {
     "q": "papers/Dec 2021 - Question paper.pdf",
     "a": "papers/Dec 2021 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [
    {
     "date": "2026-12-09",
     "marks": 18.5,
     "by": "Claude + Gemini",
     "notes": "Technical (a) 6/7 + (b) 10/15 + (c) 3/3 = 19/25 scaled to 15/20 (both markers); professional Claude 3, Gemini 4, agreed 3.5/5. Lost marks: 0.40% margin left out (FRA 708,000 vs 756,000), 72 contracts not 96 (x 4/3), futures gain from lock-in rate (83 ticks vs 69), puts labelled sell, premium left out of options total. Discussion and smoothing near full. Marking PDF: notes/marking/Brandon-Co-Dec2021-Q2-Marking.pdf."
    }
   ],
   "vifhe": [
    {
     "id": "2182202",
     "title": "Live session 9 (19- Aug- 2023) - december 2021 Question # 2 - brandon company - forex",
     "where": "Course Content > December 2021 past paper",
     "min": 114
    }
   ]
  },
  {
   "id": "Q57",
   "tier": 3,
   "name": "Frongoch Co",
   "sitting": "Jun 2022 Q2",
   "marks": 25,
   "topic": "FX hedging",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2022 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1x8AFWY4dMnvp5IdBzxqmAc6zFf0KhcrX/view",
    "a": "https://drive.google.com/file/d/1KNMfIxR_YU68GMw9Lxj_AizfVjcVLq3r/view",
    "paperFolder": "https://drive.google.com/drive/folders/1OPAGWGTAzmIX60gMZNbmKb6crWkFUqrR",
    "locked": true,
    "folder": "https://drive.google.com/drive/folders/1PaRTQScY5DbDKgA7rHFMA6OIH23XDr3w",
    "local": {
     "q": "papers/Jun 2022 - Question paper.pdf",
     "a": "papers/Jun 2022 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182209",
     "title": "Live Session( 5 February 2023) - J22Q2 frongoch company - foreign exchange risk management",
     "where": "Course Content > June 2022 past paper",
     "min": 67
    }
   ]
  },
  {
   "id": "Q58",
   "tier": 3,
   "name": "Louieed Co & Tidded Co",
   "sitting": "Jun 2016 Q2",
   "marks": 25,
   "topic": "M&A & valuation",
   "note": "",
   "why": null,
   "day": null,
   "where": "Drive: Past papers and relevant material > Jun 2016 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1YmqF3EnEtkfssuKD5xaWX_cDIlk19WG8/view",
    "a": "https://drive.google.com/file/d/1q46tHdx0Y3HZ0wmUTH_43iP41vDHclL5/view",
    "paperFolder": "https://drive.google.com/drive/folders/10I6gWZhxdcbgKdS5rXxLV9RwsZC2T7Hy",
    "local": {
     "q": "papers/Jun 2016 - Question paper.pdf",
     "a": "papers/Jun 2016 - Answers.pdf"
    }
   },
   "video": false,
   "attempts": []
  },
  {
   "id": "Q59",
   "tier": 2,
   "name": "Talam Co",
   "sitting": "Jun 2019 Q1",
   "marks": 50,
   "topic": "Real options / Black-Scholes",
   "note": "Real option valued with BSOP inside a 50-marker. Drill (b)(ii) only: identify the option type and the five inputs.",
   "why": "The cleanest real-option-to-abandon/delay layout in the library; Littlebredy only covered the follow-on call.",
   "day": 20,
   "where": "Drive: Past papers and relevant material > Jun 2019 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/16D5eDFDzs27NFe_8cSn9Cwarqaa427ml/view",
    "a": "https://drive.google.com/file/d/1fmV2lXDu7NBi01iIR5RDdXIX0Gy7DxKS/view",
    "paperFolder": "https://drive.google.com/drive/folders/1tNvTuOETglEzEFuPP1pWf5wCcu2oMo7j",
    "notes": "https://drive.google.com/file/d/1skXUWUc6w_dsgvbO2AwRKrNB8s9TYYDT/view",
    "notesKind": "summary",
    "folder": "https://drive.google.com/drive/folders/1F0i2ssRiKO7F_xS5462Q9aykhgMHetGF",
    "local": {
     "q": "papers/Jun 2019 - Question paper.pdf",
     "a": "papers/Jun 2019 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436824",
     "title": "Grand Revision March 23 - June 2019 Question # 1 - Talam co",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 91
    }
   ]
  },
  {
   "id": "Q60",
   "tier": 1,
   "name": "Kingtim Co",
   "sitting": "Dec 2020 Q1",
   "marks": 50,
   "topic": "Bonds, yield curve & credit spreads",
   "note": "Cost of capital, new bond value and yield to maturity from the yield curve + credit spread, revised Ke and WACC. Drill (b)(i)-(iii).",
   "why": "The cleanest bond-valuation and yield-to-maturity drill with a text model answer; bonds and credit spreads sit inside most Section A cost of capital workings.",
   "day": 13,
   "where": "Drive: Past papers and relevant material > December 2020 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/1RrvxbNn41XGF0DkMT9we5xI3t87sFszC/view",
    "a": "https://drive.google.com/file/d/1mskeXaWKgXoVvuFKPOVx3A46Uodv0-FO/view",
    "paperFolder": "https://drive.google.com/drive/folders/1eOfD38CbLQWhRtlDNXcurIFTfxk2GF4B",
    "local": {
     "q": "papers/Dec 2020 - Question paper.pdf",
     "a": "papers/Dec 2020 - Answers.pdf"
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2182108",
     "title": "Credit risk table and valuation of bonds (36 minutes)",
     "where": "Course Content > Chapter # 12 - Credit Risk and Bond valuation",
     "min": 36,
     "note": "No Kingtim video. Chapter 12 lecture on credit risk tables and bond valuation."
    },
    {
     "id": "2182167",
     "title": "Live session (02- Sep- 2023) - IMPORTANT, bonds and bond past paper and mergers and acqusisitions past paper - d11q3 and j23q1",
     "where": "Course Content > Live sessions - Sept. 2023 (cover later once you have completed pre-recorded content as per planner)",
     "min": 257,
     "note": "Live session on yield curves and bonds (long)."
    }
   ]
  },
  {
   "id": "Q61",
   "tier": 1,
   "name": "Lurgshall Co",
   "sitting": "Jun 2019 Q2",
   "marks": 25,
   "topic": "Interest rate hedging & netting",
   "note": "Same swap calculation as Fitzharis (comparative advantage, gain split, bank fee, net rate each party pays) plus IR options v FRA and futures.",
   "why": "The closest match to Fitzharis's swap calculation, with a text model answer, for learning swaps before Fitzharis.",
   "day": 12,
   "where": "Drive: Past papers and relevant material > June 2019 past paper and relevant material",
   "links": {
    "q": "https://drive.google.com/file/d/16D5eDFDzs27NFe_8cSn9Cwarqaa427ml/view",
    "a": "https://drive.google.com/file/d/1fmV2lXDu7NBi01iIR5RDdXIX0Gy7DxKS/view",
    "paperFolder": "https://drive.google.com/drive/folders/1tNvTuOETglEzEFuPP1pWf5wCcu2oMo7j",
    "local": {
     "q": "papers/Jun 2019 - Question paper.pdf",
     "a": "papers/Jun 2019 - Answers.pdf",
     "qPage": 4,
     "aPage": 5
    }
   },
   "video": true,
   "attempts": [],
   "vifhe": [
    {
     "id": "2436848",
     "title": "ACCA AFM | Day 2 | Interest Rate Swaps & Collars | Dec'24",
     "where": "Course Content > Recent Game changer and Grand revisions (M23,J23,S23,D23,M24,J24,S24,D24,M25,J25, S25, D25, M26)",
     "min": 90,
     "note": "No Lurgshall video. Dec 2024 webinar on interest rate swaps and collars."
    }
   ]
  }
 ],
 "mocks": [
  {
   "id": "M1",
   "paper": "ACCA Mar/Jun 2026 (unseen)",
   "questions": "Pittu Co / Colmcille Co / Trimpley Co",
   "day": 16,
   "target": 0.5,
   "q1": 36,
   "q2": 12.5,
   "q3": 18,
   "prof": 12.5,
   "date": "2026-12-07",
   "lessons": "66.5/100, a pass (the platform said 47: it saved the whole Q1 word-processor report empty; re-marked 8 Dec from a retype from memory, so treat 66.5 as the top of the range). Sat Q1, Q3, Q2. Q1 36/50: (iv) 5.5/8, (v) 5/8, professional 7/10, but the long report ate Q2's time. Conclusions ignored the exhibits (forwards recommended despite Exhibit 1; CEO covenant claim accepted). Repeats: lock-in rate with forecasts given, growth ^(1/3), division beta subtracted, synergies not multiplied, wrong side of the quote. Fixed: MV of debt, MBI vs MBO, capacity vs dividend. Marking PDF: notes/marking/Mock-MarJun2026-Full-Paper-Marking.pdf; answers: attempts-mock-j26/mock-j26-my-answers.md and q1-retype-pack.md."
  },
  {
   "id": "M2",
   "paper": "Practice Platform mock (Sep/Dec 2026)",
   "questions": "ACCA mock exam",
   "day": 19,
   "target": 0.55,
   "q1": null,
   "q2": null,
   "q3": null,
   "prof": null,
   "date": null,
   "lessons": ""
  },
  {
   "id": "M3",
   "paper": "ACCA Sep/Dec 2025",
   "questions": "Drimpton / Halstock / Passmore",
   "day": 21,
   "target": 0.6,
   "q1": null,
   "q2": null,
   "q3": null,
   "prof": null,
   "date": null,
   "lessons": ""
  }
 ],
 "skills": [
  {
   "date": "2026-11-20",
   "source": "Oxwick Co",
   "communication": null,
   "analysis": 2,
   "scepticism": 3,
   "commercial": 2
  },
  {
   "date": "2026-11-20",
   "source": "Gogarth Co",
   "communication": null,
   "analysis": 2,
   "scepticism": 2,
   "commercial": 1
  },
  {
   "date": "2026-11-22",
   "source": "Passmore Co",
   "communication": null,
   "analysis": 3,
   "scepticism": 1,
   "commercial": 2
  },
  {
   "date": "2026-11-30",
   "source": "Abertafol Co",
   "communication": null,
   "analysis": 2,
   "scepticism": 1,
   "commercial": 1
  },
  {
   "date": "2026-11-30",
   "source": "Littlebredy Co",
   "communication": null,
   "analysis": 2,
   "scepticism": 2,
   "commercial": 2
  },
  {
   "date": "2026-11-30",
   "source": "McKeever Co",
   "communication": 0,
   "analysis": 1,
   "scepticism": 0,
   "commercial": 0
  },
  {
   "date": "2026-11-30",
   "source": "Joshua Co",
   "communication": 0,
   "analysis": 1,
   "scepticism": 0,
   "commercial": 0
  },
  {
   "date": "2026-11-30",
   "source": "Joshua Co (reattempt)",
   "communication": 0,
   "analysis": 1,
   "scepticism": 0,
   "commercial": 0
  },
  {
   "date": "2026-12-01",
   "source": "Amberle Co",
   "communication": null,
   "analysis": 2,
   "scepticism": 0,
   "commercial": 1
  },
  {
   "date": "2026-12-02",
   "source": "Garnod Co",
   "communication": null,
   "analysis": 1,
   "scepticism": 1,
   "commercial": 1
  },
  {
   "date": "2026-12-07",
   "source": "Mock 1 (Mar/Jun 2026)",
   "communication": 2,
   "analysis": 2,
   "scepticism": 1,
   "commercial": 1
  },
  {
   "date": "2026-12-09",
   "source": "Brandon Co (Dec 2021 Q2)",
   "communication": null,
   "analysis": 2,
   "scepticism": 1,
   "commercial": 2
  }
 ],
 "errors": [
  {
   "date": "2026-11-20",
   "question": "Oxwick Co",
   "topic": "M&A & valuation",
   "mistake": "FCF row =SUM(C27:C29) included the year-number row, so every year's FCF was overstated by 1-4",
   "rule": "Sum only the cash flow rows; re-check each total against its inputs before discounting",
   "lost": 0.5
  },
  {
   "date": "2026-11-20",
   "question": "Oxwick Co",
   "topic": "M&A & valuation",
   "mistake": "Calculated % gain (20.25%) but never wrote the conclusion against the 15% requirement",
   "rule": "Requirement said 'concluding whether': always write one line - gain X% vs target Y%, so accept/reject",
   "lost": 1
  },
  {
   "date": "2026-11-20",
   "question": "Oxwick Co",
   "topic": "M&A & valuation",
   "mistake": "Said the DIRECTORS can diversify more cheaply; it is the SHAREHOLDERS who can diversify their own portfolios more easily than the company can",
   "rule": "Name the right party: shareholders' portfolio diversification vs company diversification",
   "lost": 0.5
  },
  {
   "date": "2026-11-20",
   "question": "Gogarth Co",
   "topic": "FX hedging",
   "mistake": "Did not write the hedge set-up line (Buy 193 MR September futures at $0.2378; buy September MR call options at $0.2368)",
   "rule": "Start every derivative hedge with one line: buy/sell, which contract month, how many, at what price",
   "lost": 0.5
  },
  {
   "date": "2026-11-20",
   "question": "Gogarth Co",
   "topic": "FX hedging",
   "mistake": "Advice after the calculations skipped why options might still be chosen (upside if the US$ strengthens, or if a transaction falls through) and the futures margin requirement",
   "rule": "After the numbers, give one risk per method (forward: default/no upside; futures: basis risk, margin; options: premium but keeps the upside), then recommend",
   "lost": 1
  },
  {
   "date": "2026-11-20",
   "question": "Gogarth Co",
   "topic": "FX hedging",
   "mistake": "Said exchange-traded options cannot be exercised early while OTC can; it is the other way round (exchange-traded are usually American, OTC usually European)",
   "rule": "Exchange-traded options: standard sizes and dates, tradeable, American style. OTC: tailored, more currencies and longer terms, usually European",
   "lost": 0.5
  },
  {
   "date": "2026-11-20",
   "question": "Gogarth Co",
   "topic": "FX hedging",
   "mistake": "Defined economic risk as long-term transaction risk caused by recession and drifted into financial-statement effects (translation risk); missed diversifying customers, suppliers and operations and the home-market competitor effect",
   "rule": "Economic risk = exchange rate movements changing the present value of future cash flows and competitiveness. Treasury role: identify affected cash flows, assess long-term rate drivers, match foreign assets with foreign loans, advise on diversification and pricing",
   "lost": 2
  },
  {
   "date": "2026-11-22",
   "question": "Passmore Co",
   "topic": "FX hedging",
   "mistake": "No set-up line again: never wrote 'Sell 40 R September futures' or 'Buy 40 R September puts at 70.80' (second paper running)",
   "rule": "Type the set-up line before any number: buy/sell, contract month, number of contracts, price",
   "lost": 1.5
  },
  {
   "date": "2026-11-22",
   "question": "Passmore Co",
   "topic": "FX hedging",
   "mistake": "Treasury points were one-liners, the hedging point was repeated, and tax planning (transfer pricing, inter-company loans, dividend timing) was missed",
   "rule": "Each point: what treasury does, how it saves cost or earns income, why it matters for this group's overseas subsidiaries. Always check tax when there are foreign subsidiaries",
   "lost": 2.5
  },
  {
   "date": "2026-11-22",
   "question": "Passmore Co",
   "topic": "FX hedging",
   "mistake": "Called the Sept-June futures spread 'basis', hedged the R2m leftover at 70.80 (wrong side), and then thought the futures receipt should only count the R200m covered by 40 contracts ($2,822,236)",
   "rule": "Basis = spot - futures; lock-in = futures + unexpired basis. Expected receipt = FULL amount / lock-in rate (R202m / 70.8658 = $2,850,458): the leftover still arrives and is sold at spot, so it is immaterial. Contract size only counts contracts. Exceptions: forecast closing rates given = spot conversion + futures gain/loss; told to hedge the leftover = forward at the correct side",
   "lost": 1
  },
  {
   "date": "2026-11-22",
   "question": "Passmore Co",
   "topic": "FX hedging",
   "mistake": "Called the Sept-June futures spread 'basis' and hedged the R2m leftover at 70.80 (wrong side) when it is immaterial",
   "rule": "Basis = spot - futures. Lock-in = futures + unexpired basis. Ignore the fraction of a contract unless told otherwise",
   "lost": 0
  },
  {
   "date": "2026-11-30",
   "question": "Abertafol Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Left part (b), the three directors' queries, completely blank",
   "rule": "Never leave a requirement blank. Ten minutes of 2-3 applied sentences per point beats a perfect spreadsheet",
   "lost": 7
  },
  {
   "date": "2026-11-30",
   "question": "Abertafol Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Called the option's lower deposit return a 'higher cost' and gave no recommendation for the investment hedge",
   "rule": "For a deposit compare returns (4.60% v 5.05%). Recommend one instrument for EACH exposure, with the reason",
   "lost": 1
  },
  {
   "date": "2026-11-30",
   "question": "Abertafol Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Missed counterparty risk on the FRA against exchange-traded futures and options",
   "rule": "OTC (FRA, forward, swap) = counterparty risk, tailor-made. Exchange-traded = margin, basis risk, standard sizes. Say it every time",
   "lost": 0
  },
  {
   "date": "2026-11-30",
   "question": "Littlebredy Co",
   "topic": "Real options / Black-Scholes",
   "mistake": "Listed the BSOP inputs but never stated the call value ($35.42m) or the expanded NPV (+$22.92m)",
   "rule": "Real-option answer = static NPV + option value = expanded NPV. All three numbers on the page, then the decision",
   "lost": 1
  },
  {
   "date": "2026-11-30",
   "question": "Littlebredy Co",
   "topic": "Real options / Black-Scholes",
   "mistake": "Part (c): suggested publishing forecasts; missed transparency v commercial sensitivity and integrated reporting",
   "rule": "Investor communication = explain strategy and value drivers (integrated reporting). Never publish forecasts or commercially sensitive detail",
   "lost": 2
  },
  {
   "date": "2026-11-30",
   "question": "McKeever Co",
   "topic": "Investment appraisal (NPV / international)",
   "mistake": "No report at all: (iii) evaluation, (iv), (v) and (vi) blank. 20 technical + 8 professional marks thrown away with perfect numbers",
   "rule": "Section A: stop Excel at 45 minutes, then write. Header, intro, one heading per requirement, conclusion",
   "lost": 20
  },
  {
   "date": "2026-11-30",
   "question": "Joshua Co",
   "topic": "M&A & valuation",
   "mistake": "(b)(iii) comment only said 37% beats 35%; ignored Joshua's +0.43% gain and Fraser's 34% dividend cut",
   "rule": "Interpret every number for BOTH sides of the deal: who gains, who loses, will each group vote yes?",
   "lost": 1
  },
  {
   "date": "2026-11-30",
   "question": "Joshua Co",
   "topic": "M&A & valuation",
   "mistake": "(a) agency, (b)(iv) concerns and assumptions, (b)(v) buyback left blank on BOTH attempts (18-20 marks)",
   "rule": "Discussion marks are the cheap marks. Five applied points for five marks. Write them before polishing any formula",
   "lost": 18
  },
  {
   "date": "2026-11-30",
   "question": "Joshua Co",
   "topic": "M&A & valuation",
   "mistake": "Terminal value discounted with /(1/1+12%)^4: right answer by luck of Excel operator order",
   "rule": "Discount as /(1+r)^n or *(1+r)^-n. Never rely on operator order",
   "lost": 0
  },
  {
   "date": "2026-11-30",
   "question": "Mahoney Co",
   "topic": "FX hedging",
   "mistake": "Final discussion and conclusion (8 marks) left as placeholders",
   "rule": "Draft the conclusion first in rough (recommendation + 3 reasons). Placeholders score zero",
   "lost": 8
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "Bank loan 'repayable in equal annual instalments' treated as interest-only: 70m x 8% x 30% x 3.312 = 5.56m tax shield (model 3.74m)",
   "rule": "Equal instalments = annuity (loan / AF), loan schedule, interest on the falling balance, tax at t, discount at Kd",
   "lost": 3
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "Issue costs on the subsidised loan omitted (80 / 0.97 x 3% = 2.47m)",
   "rule": "APV checklist every time: base case, issue costs (gross up), tax shield on EACH loan, subsidy",
   "lost": 1
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "No tax shield on the subsidised loan's 3.1% interest (2.46m)",
   "rule": "Every interest-bearing loan gets a tax shield, cheap ones too",
   "lost": 1
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "Working capital inflation shifted a year: Year 1 rise used 6% instead of 8%",
   "rule": "Inflation index row: Year 1 rate applies to the Year 0 -> Year 1 increase",
   "lost": 1
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "APV conclusion accepted the 45m realisable value and 4-year horizon without comment or sensitivity",
   "rule": "After an APV, one sentence doubting the inputs (realisable value, horizon) and recommend sensitivity",
   "lost": 1
  },
  {
   "date": "2026-12-01",
   "question": "Amberle Co",
   "topic": "Cost of capital & APV",
   "mistake": "Finance policy discussion repeated one refinancing point; no pecking order, matching, economic environment or divestment",
   "rule": "Finance policy: optimal gearing, pecking order, matching, then change triggers: scope, cheap sources, economy, divestment",
   "lost": 4
  },
  {
   "date": "2026-12-02",
   "question": "Garnod Co",
   "topic": "M&A & valuation",
   "mistake": "Valued FCFE with the asset beta (1.2) instead of the equity beta (1.4)",
   "rule": "FCFE is geared equity cash flow: equity beta. Asset beta only for ungeared work",
   "lost": 1
  },
  {
   "date": "2026-12-02",
   "question": "Garnod Co",
   "topic": "M&A & valuation",
   "mistake": "Divided the growth-model value by (1+Ke) again, pushing it back a year",
   "rule": "FCFE0(1+g)/(Ke-g) is already a today value; no extra discount",
   "lost": 1
  },
  {
   "date": "2026-12-02",
   "question": "Garnod Co",
   "topic": "M&A & valuation",
   "mistake": "Treated 'multiple increases by 5%' as a 5% growth rate on synergies",
   "rule": "Map each % to what it changes; combined value = (sum of FCFE + synergies) x new multiple",
   "lost": 2
  },
  {
   "date": "2026-12-02",
   "question": "Garnod Co",
   "topic": "M&A & valuation",
   "mistake": "Target price set to full post-acquisition value; % of gains to bidder never computed",
   "rule": "Price = target value + target's share of gain; bidder % = (combined - price - bidder value) / gain",
   "lost": 2
  },
  {
   "date": "2026-12-02",
   "question": "Garnod Co",
   "topic": "M&A & valuation",
   "mistake": "Missed that Marhew's founders own 80% and will talk: control is easy",
   "rule": "In target comparisons, always contrast who owns the shares and how easy control is",
   "lost": 1
  },
  {
   "date": "2026-12-06",
   "question": "Halstock Co",
   "topic": "M&A & valuation",
   "mistake": "Synergies given as a PV of $18.6m entered as 326 in the firm value",
   "rule": "A figure given as a present value is added once to firm value; never re-discount or capitalise it",
   "lost": 1
  },
  {
   "date": "2026-12-06",
   "question": "Halstock Co",
   "topic": "M&A & valuation",
   "mistake": "Added the 15% required gain (31.5) into the gain calculation; 159% and 27.4% gains not sense-checked",
   "rule": "Gain = combined equity - price paid - bidder value today; the target % is only compared at the end",
   "lost": 2
  },
  {
   "date": "2026-12-06",
   "question": "Halstock Co",
   "topic": "M&A & valuation",
   "mistake": "(c) skipped the reliance-on-Gerd barrier and opened by copying the chair's list",
   "rule": "One action per named barrier; never restate the scenario",
   "lost": 1.5
  },
  {
   "date": "2026-12-07",
   "question": "Newimber Co",
   "topic": "Reconstruction & unbundling",
   "mistake": "Debt taken at book value 200; coupon, premium and term were given to price it (MV 220)",
   "rule": "Given coupon + redemption + years: price the bond at Kd first; gearing always at market values",
   "lost": 2
  },
  {
   "date": "2026-12-07",
   "question": "Newimber Co",
   "topic": "Reconstruction & unbundling",
   "mistake": "WACC used the pre-tax Kd of 4.5%",
   "rule": "Kd in WACC is always Kd x (1 - T) unless the question says it is post-tax",
   "lost": 2
  },
  {
   "date": "2026-12-07",
   "question": "Newimber Co",
   "topic": "Reconstruction & unbundling",
   "mistake": "Group asset beta computed as clothing beta / 0.6, division beta as group x 0.4",
   "rule": "Ungear the group equity beta; group asset beta = weighted average of division asset betas, solve for the missing one",
   "lost": 2
  },
  {
   "date": "2026-12-07",
   "question": "Newimber Co",
   "topic": "Reconstruction & unbundling",
   "mistake": "'Briefly discuss your results' left blank; 12 minutes over time",
   "rule": "Three lines at the hard stop: value vs benchmark, challenge forecasts, name the risk",
   "lost": 3
  },
  {
   "date": "2026-12-07",
   "question": "Cadnam Co",
   "topic": "Dividend capacity & policy",
   "mistake": "Revenue from a 2% margin taken as profit/1.02 (revenue below profit); additional investment 19 vs 975",
   "rule": "Margin x% means divide by x/100; increase x% means divide by 1+x. Revenue must exceed profit",
   "lost": 2
  },
  {
   "date": "2026-12-07",
   "question": "Cadnam Co",
   "topic": "Dividend capacity & policy",
   "mistake": "Governance and remuneration points written in (b), scoring 0 there; (c) left blank",
   "rule": "Plan 2 minutes: file every point under the requirement whose verb it answers",
   "lost": 3
  },
  {
   "date": "2026-12-07",
   "question": "Cadnam Co",
   "topic": "Dividend capacity & policy",
   "mistake": "686 words for 6 discussion marks (about 140 words a mark); 17 minutes over time",
   "rule": "One mark = one 40-word point: judgement, evidence number, consequence",
   "lost": 4
  },
  {
   "date": "2026-12-07",
   "question": "Cadnam Co",
   "topic": "Dividend capacity & policy",
   "mistake": "Never compared dividend needed (1,123) with dividend capacity; trend calculations missing",
   "rule": "Viability = capacity vs required, stated in one line; do the 5 trend lines the data table invites",
   "lost": 4
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Lock-in rate (basis, unexpired basis) used although forecast closing spot and futures were given; gain counted twice",
   "rule": "Forecasts given: foreign amount at forecast spot +/- futures gain. No basis, no lock-in",
   "lost": 1.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Currency tick value 125,000 x 0.0001 x 3/12 and 27 ticks for a 0.27 move; contracts at spot 3.666 not futures 3.22",
   "rule": "Tick = 0.0001 x contract size, no 3/12. Ticks = move / 0.0001. Contracts at futures price",
   "lost": 1.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Wrong side of two-way quotes: 3.66 and 3.20 used, 3.56 and 3.12 correct",
   "rule": "Ask which rate costs you more; the bank always uses that one",
   "lost": 0.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Margin account shown in $, ticks from spot to futures, topped up to maintenance not initial, day 2 gain booked as a loss",
   "rule": "Margin in contract currency; ticks futures to futures; below maintenance, top up to initial",
   "lost": 2.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "Dividend capacity & policy",
   "mistake": "Growth on total dividends ^(1/4) though shares changed 800m to 1,000m; extra 10% tax on subsidiary profit missed; invented TAD in tax",
   "rule": "DPS growth, count the gaps (^1/3); home tax minus foreign tax on the whole foreign profit; tax = 30% x (PBIT - interest)",
   "lost": 2.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Whole Q1 word-processor report (comments, explanations, (iv), (v), assumptions) saved empty by the platform; written but lost",
   "rule": "Before leaving a question, click into the sheet and back: is the text still there? If not, tell the invigilator before exiting",
   "lost": 19.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "(iv) concluded 'use forwards' although Exhibit 1 says Pittu is leaving forwards because counterparty risk rose; basis risk and margin cash flow not discussed",
   "rule": "Re-read the exhibit line before every conclusion; answer the board's named worries (basis, margin) first",
   "lost": 2.5
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "Dividend capacity & policy",
   "mistake": "(v) no shortfall figure quoted, FD's subsidiary and reserves ideas not tested, CEO's covenant claim taken as fact, M&M not named",
   "rule": "Quote the shortfall; test each director's idea with your own numbers; covenants can be renegotiated",
   "lost": 3
  },
  {
   "date": "2026-12-07",
   "question": "Pittu Co",
   "topic": "FX hedging",
   "mistake": "Over-wrote the Q1 report (long intro, conclusion, assumptions) and pushed Q2 out of time",
   "rule": "Skeleton in 4 minutes; one line per assumption with its so-what; 3-line conclusion",
   "lost": 5
  },
  {
   "date": "2026-12-07",
   "question": "Colmcille Co",
   "topic": "Cost of capital & APV",
   "mistake": "Division asset beta = group beta - 0.9 (0.33) instead of solving the weighted average (2.53); second time after Newimber",
   "rule": "Beta2 = (Beta group - w1 x Beta1) / w2; a risky division must come out above the group",
   "lost": 2
  },
  {
   "date": "2026-12-07",
   "question": "Colmcille Co",
   "topic": "Reconstruction & unbundling",
   "mistake": "Demerger said to be done by MBI or MBO; no-cash point missed; (c)(ii) FCFE and comments not reached",
   "rule": "Demerger: same shareholders, separate company, no cash raised. MBI, MBO, sell-off are sales",
   "lost": 6.5
  },
  {
   "date": "2026-12-07",
   "question": "Trimpley Co",
   "topic": "M&A & valuation",
   "mistake": "Combined value built by adding 10 points to FCFE/market cap; Trimpley FCFE left out; synergies added once; % gain on total gain not Rushock's market cap",
   "rule": "Combined = (FCFE A + FCFE T + annual synergies) x new multiple; % gain = gain / bidder market cap",
   "lost": 4
  },
  {
   "date": "2026-12-09",
   "question": "Brandon Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Borrowing margin (base + 0.40%) left out of FRA, futures and options interest",
   "rule": "Interest line first: (rate + margin) x months/12 x amount; FRA net rate = FRA rate + margin",
   "lost": 1
  },
  {
   "date": "2026-12-09",
   "question": "Brandon Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Contracts = 36m / 500k = 72; loan is 4 months",
   "rule": "Contracts = amount / size x loan months / 3 (96)",
   "lost": 1
  },
  {
   "date": "2026-12-09",
   "question": "Brandon Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Futures gain taken as lock-in rate - closing futures (83 ticks), double-counting unexpired basis",
   "rule": "Futures gain = opening futures - closing futures (93.95 - 93.26 = 69 ticks)",
   "lost": 1
  },
  {
   "date": "2026-12-09",
   "question": "Brandon Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Options written as sell puts for a borrower",
   "rule": "Borrower buys puts; depositor buys calls",
   "lost": 1
  },
  {
   "date": "2026-12-09",
   "question": "Brandon Co",
   "topic": "Interest rate hedging & netting",
   "mistake": "Premium worked out but left out of the options net cost",
   "rule": "Options net = interest - option gain + premium; add an effective % row",
   "lost": 1
  }
 ],
 "journal": [],
 "methods": [
  {
   "area": "Treasury & risk (E)",
   "method": "FX forward contracts",
   "status": "done",
   "evidence": "Gogarth 21.5/25, Passmore 20.5/25, Mahoney",
   "plan": null
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Currency futures: buy/sell, month, contracts, lock-in rate",
   "status": "weak",
   "evidence": "Gogarth, Passmore, Mahoney 5/6; Mock 1 Pittu (i) 4.5/9: lock-in rate used with forecasts given, tick value with 3/12",
   "plan": null
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Futures margin and mark-to-market",
   "status": "weak",
   "evidence": "Mock 1 Pittu (ii) 2.5/5: layout right, shown in $ and topped up to maintenance",
   "plan": "Redo Pittu (ii) from a blank sheet"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Exchange-traded currency options",
   "status": "done",
   "evidence": "Passmore (a) 11.5/12",
   "plan": null
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Multilateral netting",
   "status": "done",
   "evidence": "Mahoney 7/7",
   "plan": "Again inside Northney, day 15"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Money market hedge",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn + redo: Adverane, day 15"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Currency swap",
   "status": "weak",
   "evidence": "Discussed in Mahoney, never calculated",
   "plan": "Read the currency swaps article if you have time"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "FRA and IR futures (loan)",
   "status": "done",
   "evidence": "Abertafol 9/9 on calcs",
   "plan": null
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Options on IR futures (deposit)",
   "status": "done",
   "evidence": "Abertafol, Sohbet 16/25",
   "plan": null
  },
  {
   "area": "Treasury & risk (E)",
   "method": "IR collar (loan and deposit)",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn: OpenTuition + Daikon day 12. Unseen: Fitzharis + Northney day 15"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Interest rate swap: payments and net cost",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn: OpenTuition + Lurgshall day 12. Unseen: Fitzharis day 15"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Swap valuation from the spot yield curve",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn: articles day 13. Unseen: Pault day 13"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Option value drivers (time, volatility, rates)",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Fitzharis (c), day 15"
  },
  {
   "area": "Investment appraisal (B)",
   "method": "NPV with inflation, tax, TAD, working capital",
   "status": "done",
   "evidence": "Littlebredy 7/7, McKeever 8/8",
   "plan": null
  },
  {
   "area": "Investment appraisal (B)",
   "method": "International NPV: PPP rates, extra home tax, remittances",
   "status": "done",
   "evidence": "McKeever 9/9 + 3/3",
   "plan": "Blackbosca day 18 to lock it in"
  },
  {
   "area": "Investment appraisal (B)",
   "method": "Tax losses carried forward, double tax relief",
   "status": "done",
   "evidence": "Littlebredy",
   "plan": "Blackbosca day 18"
  },
  {
   "area": "Investment appraisal (B)",
   "method": "Real option with BSOP (expand / follow-on call)",
   "status": "weak",
   "evidence": "Littlebredy: inputs right, value never stated",
   "plan": "Learn abandon/delay: Talam, day 20"
  },
  {
   "area": "Investment appraisal (B)",
   "method": "Expected NPV and decision trees",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn + attempt: Hathaway, day 18"
  },
  {
   "area": "Investment appraisal (B)",
   "method": "Project duration and sensitivity analysis",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn + attempt: Fernhurst, day 18"
  },
  {
   "area": "Cost of capital (B)",
   "method": "Re-gearing betas, CAPM, WACC",
   "status": "done",
   "evidence": "Joshua 5/5 twice; Mock 1 Colmcille (c)(i) 3/5: MV of debt right, division beta subtracted",
   "plan": null
  },
  {
   "area": "Cost of capital (B)",
   "method": "APV: base case, issue costs, tax shield, subsidy",
   "status": "weak",
   "evidence": "Amberle (a) 8/15: bank loan as interest-only, issue costs and sub-loan shield missing",
   "plan": "Redo Amberle W3-W5 from blank; unseen: Zhichi day 18 (must, Amberle under 60%)"
  },
  {
   "area": "Cost of capital (B)",
   "method": "Bond value, YTM, Kd from yield curve + credit spread",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn + attempt: Kingtim, day 13"
  },
  {
   "area": "Cost of capital (B)",
   "method": "Modigliani and Miller rearranged formula",
   "status": "todo",
   "evidence": "Never used",
   "plan": "Video, day 13"
  },
  {
   "area": "M&A and valuation (C)",
   "method": "FCF to firm valuation with growth + synergies",
   "status": "done",
   "evidence": "Joshua 11/11 twice, Oxwick 20/25",
   "plan": null
  },
  {
   "area": "M&A and valuation (C)",
   "method": "P/E valuation, share-for-share terms, EPS impact",
   "status": "done",
   "evidence": "Mortexa 23/25",
   "plan": null
  },
  {
   "area": "M&A and valuation (C)",
   "method": "Shareholder wealth and dividend impact of a bid",
   "status": "done",
   "evidence": "Joshua 4/4 calcs (comment weak)",
   "plan": null
  },
  {
   "area": "M&A and valuation (C)",
   "method": "Dividend valuation model with non-constant growth",
   "status": "weak",
   "evidence": "Zulla (a) 10/10 as a drill straight after the tutor video (not unseen)",
   "plan": "Unseen test: next DVM question cold"
  },
  {
   "area": "M&A and valuation (C)",
   "method": "FCFE valuation, minimum price, split of gains",
   "status": "weak",
   "evidence": "Garnod (b) 2.5/9 unseen; blank-sheet redo same day: all 7 figures right in under 10 minutes (no per-share prices); Mock 1 Trimpley (b)(i) 6/10: multiple not applied, synergies added once",
   "plan": "Unseen test: next FCFE/gain-split question cold, e.g. in the mock"
  },
  {
   "area": "M&A and valuation (C)",
   "method": "IPO v reverse takeover, listing methods",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn: article + Zulla (c), day 14"
  },
  {
   "area": "M&A and valuation (C)",
   "method": "Takeover defences",
   "status": "done",
   "evidence": "Garnod (c) 3.75/5: white knight and counter-bid both argued; add feasibility of finding a bidder",
   "plan": "Keep: for each defence, effective? feasible? who resists?"
  },
  {
   "area": "M&A and valuation (C)",
   "method": "Competition authority, regulation",
   "status": "done",
   "evidence": "Mortexa (b)",
   "plan": null
  },
  {
   "area": "Reorganisation (D)",
   "method": "Demerger: change in WACC, value of the new company",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn + attempt: Newimber, day 14"
  },
  {
   "area": "Reorganisation (D)",
   "method": "Unbundling / sell-off: price, EPS, SFP, WACC",
   "status": "weak",
   "evidence": "Mock 1 Colmcille (a)+(b) 7/9; asset-based valuation (c)(ii) unfinished",
   "plan": "Unseen after Newimber: Eview (a), day 18"
  },
  {
   "area": "Reorganisation (D)",
   "method": "MBO / MBI, financial reconstruction schemes",
   "status": "weak",
   "evidence": "Mock 1 Trimpley (a) MBI 5/6; reconstruction schemes still not done",
   "plan": "Corporate restructuring video, day 14"
  },
  {
   "area": "Financial strategy (A)",
   "method": "Dividend capacity (FCFE) and dividend policy",
   "status": "done",
   "evidence": "Cadnam 10/25; Mock 1 Pittu (iii) 7.5/10 (growth ^1/3 and extra subsidiary tax missed); policy (v) not written",
   "plan": "Learn + attempt: Cadnam, day 17 (after the mock)"
  },
  {
   "area": "Financial strategy (A)",
   "method": "Ratio and trend analysis v a competitor",
   "status": "todo",
   "evidence": "Never done",
   "plan": "Learn: High K Co answer. Attempt: GCR, day 15"
  },
  {
   "area": "Financial strategy (A)",
   "method": "Agency theory, stakeholders, ethics, ESG",
   "status": "weak",
   "evidence": "Joshua (a) blank twice",
   "plan": "Discussion bank, day 18"
  },
  {
   "area": "Financial strategy (A)",
   "method": "Securitisation, Islamic finance, green finance",
   "status": "todo",
   "evidence": "Never read",
   "plan": "Articles, day 17"
  },
  {
   "area": "Exam technique",
   "method": "Section A report: header, intro, headings, conclusion",
   "status": "done",
   "evidence": "McKeever and Joshua: no report written; Mock 1 Pittu: full report written (7/10 professional on retype) but lost by the platform, and too slow",
   "plan": "Keep it to a 4-minute skeleton"
  },
  {
   "area": "Exam technique",
   "method": "Discussion parts never left blank",
   "status": "weak",
   "evidence": "73 technical marks left blank across 5 scripts; Mock 1: Q1 (iv)+(v) 16 marks blank",
   "plan": "Every question from day 12"
  },
  {
   "area": "Treasury & risk (E)",
   "method": "Capital rationing",
   "status": "skip",
   "evidence": "Not in the last 8 sittings",
   "plan": "Skip"
  }
 ],
 "slaps": [
  "Your numbers are pass standard. Your blank word processor is a fail standard. Fix the second one.",
  "73 technical marks left blank across five scripts. Read that again. SEVENTY-THREE.",
  "Nobody fails AFM because a formula was hard. They fail because they ran out of time on the words. That's you right now.",
  "Feeling ready is worth nothing. A 50 on an unseen mock is worth something.",
  "Ten study days left. That's 10 more chances to do it properly or 11 more excuses. Pick.",
  "The examiner doesn't care that you 'knew it'. If it's not on the page, it's zero.",
  "Stop rereading notes. Reading feels like studying. It isn't. Attempt, mark, log.",
  "Every 'I'll do it tomorrow' is a question you'll meet for the first time in the exam hall. Good luck with that.",
  "Professional marks: you scored 2 out of 10 on McKeever and on both Joshua attempts. That's a free 6 marks you're refusing to take.",
  "Fail this and you pay the fee, lose three months and do it all again. Or do the damn work this week.",
  "Swaps, collars, APV, bonds, DVM, demergers: never done. The examiner has done all of them. Catch up.",
  "Your phone will still be there after the 45 minutes. Your exam won't wait for you."
 ]
};
