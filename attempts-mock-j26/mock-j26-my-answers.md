# AFM Mar/Jun 2026 mock: my answers (extracted 7 Dec 2026)

Source: ACCA Practice Platform, marking page for "AFM March/June 2026 (25/26 syllabus)", completed 7 Dec 2026, 10:52 PM.
Extracted straight from the live answer grid (cell values and formulas) and the word processor.
Order sat: Q1, then Q3, then Q2 (unfinished, stopped to keep to the mock time).

---

## Question 1: Pittu Co (50 marks)

### Word processor
**Empty.** The saved Q1 word-processor answer has no text in it. Nothing for (i) comments, (iv) or (v) was saved.

### Spreadsheet (column widths A 289px, B 172, C 182, D 181)

| Cell | Label | Formula | Value |
|---|---|---|---|
| A1 | Pittu Co | | |
| A2 | Appendix 1: Impact of hedging payments to be made | | |
| B4 | Amount in foreign currency | | 400,000,000 |
| B5 | Amount in dollars | `=B4/3.666` | 109,110,747 |
| B6 | Contracts needed | `=B5/125000` | 872.89 |
| B7 | Rounded to | | 873 |
| B8 | Contract size | `=B7*125000` | 109,125,000 |
| A9 | Sell $ futures now | | |
| B10 | Spot rate | | 3.66 |
| B11 | Sept Futures | | 3.22 |
| B12 | Basis | `=B10-B11` | 0.44 |
| B14 | Unexpired basis | `=B12/4*1` | 0.11 |
| B15 | Lock in rate | `=B14+B11` | 3.33 |
| B16 | Initial Margin (in dollars) | `=B27` | 2,452,247 |
| B17 | Hedged amount | `=B8*B15` | 363,386,250 |
| B18 | Amount in dollars | `=B17/3.12` | 116,469,952 |
| B19 | Gain on futures | `=E19` | 73,659 |
| B20 | Amount in spot rate | `=B4/3.2` | 125,000,000 |
| B21 | Impact of futures hedging (gain) | `=B20-B18-B19-B16` | 6,004,142 |
| B22 | Total Payment | `=B20-B21` | 118,995,858 |

Side working, Futures gain calculation (D13:E19):

| Cell | Label | Formula | Value |
|---|---|---|---|
| E14 | Opening futures | | 3.22 |
| E15 | Closing futures | | 2.95 |
| E16 | Gain in basis points | `=E14-E15` | 0.27 |
| E17 | Ticks | | 27 |
| E18 | Tick value | `=125000*.0001*3/12` | 3.125 |
| E19 | Gain | `=E17*E18*B7` | 73,659 |

Mark-to-market (A26:G34):

| Cell | Label | Formula | Value |
|---|---|---|---|
| B26 | Mark to Market Initial Margin (in foreign currency) | `=10000*B7` | 8,730,000 |
| B27 | Initial Margin (in dollars) | `=B26/3.56` | 2,452,247 |
| B28 | Maintenance Margin | `=(9750/3.56)*B7` | 2,390,941 |
| E26:G27 | Spot / day1 / day2 | | 3.66 / 3.223 / 3.2219 |
| F28, G28 | Variation in currency | `=F27-E27`, `=G27-F27` | -0.437, -0.0011 |
| F29, G29 | Ticks | `=F28*100`, `=G28*100` | -43.7, -0.11 |

| | Day 1 (col B) | Day 2 (col C) |
|---|---|---|
| Opening balance | `=B27` 2,452,247 | `=B34` 2,390,941 |
| Variation | `=B26*-(3.56-3.223)` (2,942,010) | `=-(3.2230-3.2219)*B26` (9,603) |
| Amount after variation | `=B30+B31` (489,763) | `=C30+C31` 2,381,338 |
| Topped back up to maintenance margin | `=B28-B32` 2,880,704 | `=B28-C32` 9,603 |
| Closing balance | `=B32+B33` 2,390,941 | `=C32+C33` 2,390,941 |

Appendix 2: Dividend capacity and shortfall (20X6, $m):

| Cell | Label | Formula | Value |
|---|---|---|---|
| B38 | Sales revenue | | 1,500 |
| B39 | Operating profit | `=B38*25%` | 375 |
| B40 | Interest | | (30) |
| B41 | Profit before tax | `=B39+B40` | 345 |
| B42 | Tax | `=E43*-30%` | (94.2) |
| B43 | Profit after tax | `=B41+B42` | 250.8 |
| B44 | Add back: TAD | | 20 |
| B45 | Less: Capex | | (20) |
| B46 | Additional investment in NCA and WC | `=-(B38-1415)*(.15+.1)` | (21.25) |
| B47 | Additional investment for small projects | | (10) |
| B48 | Dividend from subsidiary | `=E48` | 22 |
| B49 | Dividend capacity before major project | `=SUM(B43:B48)` | 241.55 |
| B50 | Major project investment | `=B22/-1000000` | (119.00) |
| B51 | Final dividend capacity | `=B49+B50` | 122.55 |
| B53 | Dividend growth rate | `=(176.4/112)^(1/4)-1` | 12.03% |
| B54 | Dividend expected | `=176.4*(1+B53)` | 197.6 |
| B55 | Shortfall in dividend | `=B51-B54` | (75.06) |

Tax working (D39:E48):

| Cell | Label | Formula | Value |
|---|---|---|---|
| E40 | Profit before tax | `=B41` | 345 |
| E41 | TAD | | (20) |
| E42 | Tax paid by subsidiary | `=E46` | (11) |
| E43 | Adjusted PBT | `=E40+E41+E42` | 314 |
| E45 | Subsidiary PBT | | 55 |
| E46 | Tax at 20% | `=-E45*.2` | (11) |
| E47 | PAT | `=E45+E46` | 44 |
| E48 | Dividend of 50% | `=E47*.5` | 22 |

---

## Question 2: Colmcille Co (25 marks), sat last, unfinished

### Word processor (verbatim)

**(a)** Sell off vs Demerger

The divestment through a sell off would lead to the selling of the division to an external party such as venture capitalists or other rival firms interested in bidding.

The demerger is different than a sell off as it could either be done by an MBI or MBO. The demerger could be done as a form of unbundling Colmcille Co's social media division to form its own company. This could lead to benefits such as existing management staying within the division and growth continuing as it always has been. Alongside that both the divisions's management could then focus on their individual divisons more effectively.

A sell-off is mostly considered as a discontinuation of the division, as it could be done as a sell off of the division's assets on break up basis. This could completely remove the division from its operations which could be a huge redundancy issue for the staff and management involved.

A sell off could still be done to a friendly bidder who gives better terms and where the division would grow rather than be discontinued. This could lead to major benefits for the company if it wants new cash inflow from the unbundling of the division.

**(b)**

A sell off would lead to major benefits such as new cash inflow from the proceeds which could be used for the existing mobile phone network.

The sell off would mean that the management is no longer distracted by the dispute issues which would allow it to focus on the phone business more effectively.

The sell off proceeds would be used to improve the existing mobile phone number which could improve its profits and market share that its already losing. This improvement would lead to shareholder maximisation in the long run.

The sell off proceeds could also be used to increase dividends or approve a special dividend which would be a huge benefit for the company's shareholders.

The sell off proceeds could also be used to improve gearing, which could allow the company to further improve its share price due to shareholder confidence. The EPS may also grow ultiamtely leading to a growth in P/E ratio due to sharheolder confidence.

**(c)(i)** and **(c)(ii)**: headings only, no text.

### Spreadsheet

(c)(i), $m:

| Cell | Label | Formula | Value |
|---|---|---|---|
| B17 | Market value of equity | | 1,751.5 |
| B18 | Market value of debt | `=(675/100)*G23` | 719.61 |
| B19 | Colmcille Co overall asset beta | `=(B17/(B17+B18*(1-20%))*1.63)` | 1.2268 |
| B20 | Asset beta for social media div | `=B19-.9` | 0.3268 |

MV of debt working (E17:J23), years in F18:J18 = 0,1,2,3,4:

| Row | Label | G (t1) | H (t2) | I (t3) | J (t4) |
|---|---|---|---|---|---|
| 19 | Coupon | `=100*4.3%` 4.3 | `=G19` 4.3 | `=H19` 4.3 | `=I19` 4.3 |
| 20 | Redemption | | | | 102 |
| 21 | Total cashflows | `=G19+G20` 4.3 | 4.3 | 4.3 | `=J19+J20` 106.3 |
| 23 | D.F at 3% kd | `=NPV(3%,G21:J21)` 106.61 | | | |

(c)(ii), $m, unfinished:

| Cell | Label | Formula | Value |
|---|---|---|---|
| A26 | Asset based FCFE | | |
| B27 | NCA | `=1068.6*1.4` | 1,496.04 |
| B28 | CA | `=42.5*1.4` | 59.5 |
| B30 | NCL | `=-675*1.4` | (945) |
| B31 | CL | `=23.4*-1.4` | (32.76) |
| A32 | FCFE | | (blank) |

---

## Question 3: Trimpley Co / Rushock Co (25 marks), sat second

### Word processor (verbatim)

**(a)** MBI usually has several benefits as an exit strategy such as a management buy in leads to new teams and staff in the business. The new staff and management usually has different and sometimes better ideas than the current staff and managemnet. This could lead to growth and increase the range of goods, appearnace of shops and also result in an increase in online presence.

The MBI could therefore improve Trimpley Co's results as highlighted by the recent MBI of Pensax Co whose results also improved. This could leave a positive impact on the Trimpley Co's business after the MBI as the MBI would also bring in funds as well.

The increased funds from the venture capitalists do also bring in massive pressure for quick growth in the company for easier sell off and exit strategy for the venture capitalists as they did for Pensax Co once resutls improved. This also raises the risk of backfiring if the investors feel the return is not good enough and may pull funding, dissolve the business by selling it off etc.

The MBI would also result in different strategies as compared to current management, it could be that the new strategies also backfire since the new management would not know too much about the market as compared to the current management.

Furthermore, Trimpley Co is currently rated higher than its competitors primarily due to its operational staff which is of high quality, due to the MBI some of these staff may leave who are loyal to current management. This could result in the rating falling if the service also reduces.

**(b)** The shareholders of Rushock Co may view the acquisition of Trimpley Co as a favourable acqusition based on the figures calculated in Appendix 1.

The share price currently Trimpley Co is asking for results in major gains from the acquisition to transfer to Rushock Co. The share price Trimpley Co is currently asking for may therefore be reasonable.

Even if Rushock pays the maximum price the share price equal amount would be way higher than the current share price figure quoted by Trimpley co as seen in appendix 1. Therefore the acquisiton could result in favourable investment and wealth maximisation for shareholders of Rushock.

Based on the calculation figures it may be that the Trimpley Co is undervalued currently.

Assumptions

The assumption that the valuation of Trimpley Co is accurate as it was used in all major parts of the calculation inf appedix 1 it could seriously distort the figures if the valuation is not accurate or approved by Trimpley co.

The worst case and best case scenario both give different figures for increase in ratio of FCFE to market cap which could be arbitraty, the realistic figure could therefore be in the middle of both of these two extremes.

The assumption that the synergies of $25m and $12m would occur in best case and worst case scenarios. This could also not be true for a competeive market business and the cost synergies may be lower in real life.

### Spreadsheet (Appendix 1)

| Cell | Label | B Best case | C Worst case |
|---|---|---|---|
| 2 | Pre Acq Free Cashflow to Equity | 600 | 600 |
| 3 | Current Market Capitalisation | `=B2*8` 4,800 | `=B3` 4,800 |
| 4 | Current Ratio | `=B2/B3` 12.50% | `=C2/C3` 12.50% |
| 5 | Post Acquisition FCFE | `=(B4+10%)*B3` 1,080 | `=(C4+5%)*C3` 840 |
| 6 | Current Valuation of Trimpley Co | 1,020 | 1,020 |
| 7 | Synergies for combined companies | 25 | 12 |
| 8 | Combined Company MV | `=B5+B6+B3+B7` 6,925 | `=C5+C6+C3+C7` 6,672 |
| 10 | Wealth creation (combined gain) | `=B8-B3-B6` 1,105 | `=C8-C3-C6` 852 |
| 11 | Maximum Price | `=B10+B6` 2,125 | `=C10+C6` 1,872 |
| 12 | Minimum Price | 1,224 | 1,224 |
| 13 | Gain to Rushock on Min price | `=B8-B12-B3` 901 | `=C8-C12-C3` 648 |
| 14 | % of gain to Rushock on Min price | `=B13/B10` 81.54% | `=C13/C10` 76.06% |
| 17 | Share price based on max price | `=B11/150` 14.17 | `=C11/150` 12.48 |
