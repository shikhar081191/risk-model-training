const COURSE_CONTENT = {
  1: {
    title: "Time Value of Money",
    subtitle: "The foundation of all finance",
    objectives: [
      "Understand why money today is worth more than money in the future",
      "Calculate present value and future value using discount factors",
      "Understand continuous compounding and why it is used in pricing models"
    ],
    sections: [
      {
        heading: "The core idea",
        body: `<p>Would you rather have £100 today or £100 a year from now?</p>
<p>Today, obviously. Not because you are impatient — but because £100 today can be invested, and a year from now it will be worth more than £100. Money today is worth more than the same amount of money in the future.</p>
<p>This is the <strong>time value of money</strong>. It is the single most important idea in finance. Every pricing model, every risk calculation, every valuation you will ever encounter is built on it.</p>`
      },
      {
        heading: "Future value",
        body: `<p>If you invest £100 today at an interest rate of 5% per year, after one year you have:</p>
<p class="formula">FV = 100 × (1 + 0.05) = £105</p>
<p>After two years:</p>
<p class="formula">FV = 100 × (1 + 0.05)<sup>2</sup> = £110.25</p>
<p>The extra 25p in year two comes from earning interest on your interest. This is <strong>compounding</strong>.</p>
<p>In general, if you invest an amount PV today at annual rate r for n years:</p>
<p class="formula">FV = PV × (1 + r)<sup>n</sup></p>`
      },
      {
        heading: "Present value — running it backwards",
        body: `<p>Now flip the question. If someone promises to pay you £105 in one year, and interest rates are 5%, what is that promise worth to you today?</p>
<p>You are asking: what amount, invested today at 5%, grows to £105 in one year?</p>
<p class="formula">PV = FV / (1 + r)<sup>n</sup></p>
<p>The rate r used to discount is called the <strong>discount rate</strong>. It represents the return you could earn on an alternative investment of equivalent risk.</p>`
      },
      {
        heading: "Multiple cash flows",
        body: `<p>Most financial instruments pay a stream of cash flows at different points in time. To value a stream of cash flows C<sub>1</sub>, C<sub>2</sub>, ..., C<sub>n</sub>:</p>
<p class="formula">PV = C<sub>1</sub>/(1+r)<sup>1</sup> + C<sub>2</sub>/(1+r)<sup>2</sup> + ... + C<sub>n</sub>/(1+r)<sup>n</sup></p>
<p>Each cash flow is discounted independently. Cash flows far in the future are worth much less today.</p>`
      },
      {
        heading: "Continuous compounding",
        body: `<p>If interest compounds every instant rather than annually:</p>
<p class="formula">FV = PV × e<sup>rn</sup> &nbsp;&nbsp; and &nbsp;&nbsp; PV = FV × e<sup>−rn</sup></p>
<p>This is <strong>continuous compounding</strong>. It is the standard convention in derivatives pricing and risk models — you will see e<sup>−rt</sup> everywhere in this course. It is mathematically cleaner, especially when working with calculus.</p>`
      },
      {
        heading: "Why this matters for everything that follows",
        body: `<p>Every financial instrument is just a set of promised future cash flows. A bond pays coupons and principal. An equity pays dividends.</p>
<p>To value any of these today, you discount those future cash flows at the appropriate rate. The price of any instrument is its present value.</p>
<p>And when interest rates change — when the discount rate r moves — the present value of every future cash flow changes. That is the source of <strong>interest rate risk</strong>, which is what this entire course is about measuring and managing.</p>`
      }
    ],
    summary: [
      { concept: "Future value", formula: "FV = PV × (1+r)<sup>n</sup>", meaning: "How much a sum grows over time" },
      { concept: "Present value", formula: "PV = FV / (1+r)<sup>n</sup>", meaning: "What a future payment is worth today" },
      { concept: "Stream of cash flows", formula: "PV = Σ C<sub>t</sub> / (1+r)<sup>t</sup>", meaning: "Value of multiple future payments" },
      { concept: "Continuous compounding", formula: "PV = FV × e<sup>−rn</sup>", meaning: "Instantaneous compounding — used in pricing models" }
    ]
  },
  2: {
    title: "Basics of Bonds and Equities",
    subtitle: "The two fundamental instruments",
    objectives: [
      "Understand what a bond is and how it is priced",
      "Understand the inverse relationship between bond prices and yields",
      "Understand what an equity is and the basic valuation framework"
    ],
    sections: [
      {
        heading: "What is a financial instrument?",
        body: `<p>A financial instrument is a contract that entitles you to receive cash flows in the future. When you buy a financial instrument, you are exchanging money today for promises of money tomorrow.</p>
<p>The two most fundamental instruments are <strong>bonds</strong> and <strong>equities</strong>. Everything else — derivatives, structured products, funds — is built on top of them.</p>`
      },
      {
        heading: "Bonds",
        body: `<p>A bond is a loan. When a company or government needs to raise money, it can issue a bond — borrowing from whoever buys it.</p>
<p>The bond issuer promises to: pay a fixed amount of interest called the <strong>coupon</strong> at regular intervals, and return the original amount borrowed — called the <strong>face value</strong> — at the <strong>maturity date</strong>.</p>
<p>The price of a bond is the present value of all its future cash flows:</p>
<p class="formula">P = Σ C / (1+r)<sup>t</sup> + F / (1+r)<sup>n</sup></p>
<p>Where C is the annual coupon, F is the face value, n is years to maturity, and r is the discount rate.</p>`
      },
      {
        heading: "The key relationship: prices and yields move inversely",
        body: `<p>When the discount rate rises, the present value of every future cash flow falls — so the bond price falls. When rates fall, prices rise.</p>
<p>This inverse relationship is the source of interest rate risk. A portfolio of bonds loses value when interest rates rise. The magnitude of that loss depends on how sensitive each bond is to rate moves — which is what Modules 3 and 7 measure precisely.</p>`
      },
      {
        heading: "Yield",
        body: `<p>The <strong>yield</strong> of a bond is the discount rate that makes the present value of all cash flows equal to the current market price. It is the single number that summarises the return if you buy the bond today and hold it to maturity.</p>
<p>Yield and price are two ways of expressing the same thing. When traders quote a bond price, they often quote the yield instead — it is more intuitive for comparison.</p>`
      },
      {
        heading: "Equities",
        body: `<p>An equity — or share — represents ownership in a company. You may receive <strong>dividends</strong> (a share of profits) and <strong>capital gains</strong> (the share price rising).</p>
<p>Unlike a bond, there is no fixed schedule and no maturity. The cash flows are uncertain — they depend on how well the company performs.</p>
<p>If we model a share as a stream of growing dividends, the <strong>Gordon Growth Model</strong> gives:</p>
<p class="formula">P = D<sub>1</sub> / (r − g)</p>
<p>Where D<sub>1</sub> is next year's dividend, r is the required return, and g is the constant growth rate.</p>`
      }
    ],
    summary: [
      { concept: "Bond", formula: "Fixed cash flows", meaning: "Coupons + principal at maturity" },
      { concept: "Bond price", formula: "P = Σ C/(1+r)<sup>t</sup> + F/(1+r)<sup>n</sup>", meaning: "PV of all future cash flows" },
      { concept: "Price/yield relationship", formula: "Inverse", meaning: "Rates up → prices down" },
      { concept: "Yield", formula: "r that solves P = Σ C/(1+r)<sup>t</sup>", meaning: "Implied discount rate from market price" },
      { concept: "Gordon Growth Model", formula: "P = D<sub>1</sub> / (r − g)", meaning: "Equity price from growing dividends" }
    ]
  },
  3: {
    title: "Bond Analytics: Duration and Convexity",
    subtitle: "Measuring interest rate sensitivity",
    objectives: [
      "Understand duration as a measure of interest rate sensitivity",
      "Calculate DV01 — the pound change per basis point",
      "Understand convexity and why it matters for large rate moves"
    ],
    sections: [
      {
        heading: "The problem",
        body: `<p>You now know that bond prices move inversely with interest rates. But knowing the direction is not enough. A risk manager needs to know the <em>magnitude</em>:</p>
<p><em>If interest rates rise by 0.1%, how much does my bond portfolio lose?</em></p>
<p>That is the question duration answers.</p>`
      },
      {
        heading: "Duration — the intuition",
        body: `<p>Duration measures how sensitive a bond's price is to a change in interest rates. But it also has a second interpretation: it is the <strong>weighted average time</strong> until you receive the bond's cash flows — where each cash flow is weighted by its present value.</p>
<p>A bond that pays all its cash flows tomorrow is barely affected by rate changes. A bond that pays everything in 30 years is highly sensitive — a small change in the discount rate, compounded over 30 years, has an enormous effect on present value.</p>`
      },
      {
        heading: "Modified Duration — the risk measure",
        body: `<p>Modified Duration converts Macaulay Duration into a price sensitivity:</p>
<p class="formula">D<sub>mod</sub> = D<sub>Mac</sub> / (1 + r)</p>
<p>The interpretation is clean and practical:</p>
<p class="formula">ΔP/P ≈ −D<sub>mod</sub> × Δr</p>
<p>A modified duration of 5 means a 1% rise in rates causes approximately a 5% fall in price. The negative sign reflects the inverse price/yield relationship.</p>`
      },
      {
        heading: "DV01 — the practitioner's measure",
        body: `<p>In practice, risk managers think in cash amounts per basis point. <strong>DV01</strong> (Dollar Value of 1 basis point) is the change in bond price for a 1bp move in rates:</p>
<p class="formula">DV01 = D<sub>mod</sub> × P × 0.0001</p>
<p>A DV01 of £500 means a 1bp rise in rates costs £500. Scale this across a large portfolio and you see why duration management matters.</p>`
      },
      {
        heading: "Convexity — the second-order correction",
        body: `<p>Duration gives a <em>linear approximation</em> of price sensitivity. The true price/yield relationship is curved — <strong>convex</strong>. For large rate moves, duration understates the true price.</p>
<p>Convexity captures this curvature as a second-order correction — exactly a Taylor expansion:</p>
<p class="formula">ΔP/P ≈ −D<sub>mod</sub> × Δr + ½ × Convexity × (Δr)<sup>2</sup></p>
<p>Convexity is always positive for standard bonds. When rates fall, a high-convexity bond gains more than duration predicts. When rates rise, it loses less. All else equal, investors prefer more convexity.</p>`
      }
    ],
    summary: [
      { concept: "Modified Duration", formula: "D<sub>Mac</sub> / (1+r)", meaning: "% price change per 1% rate move" },
      { concept: "DV01", formula: "D<sub>mod</sub> × P × 0.0001", meaning: "£ price change per 1bp rate move" },
      { concept: "Convexity", formula: "Second derivative of price w.r.t. yield", meaning: "Curvature correction to duration" },
      { concept: "Full approximation", formula: "ΔP/P ≈ −D<sub>mod</sub>Δr + ½Cx(Δr)<sup>2</sup>", meaning: "Taylor expansion of price/yield" }
    ]
  },
  4: {
    title: "Introduction to Pricing Models",
    subtitle: "The engine behind price and risk",
    objectives: [
      "Understand the yield curve and spot rates",
      "Price a bond correctly using different rates for different maturities",
      "Understand that the pricing model produces both price and risk sensitivities"
    ],
    sections: [
      {
        heading: "The problem we are solving",
        body: `<p>In Module 2 you saw that a bond's price is the present value of its future cash flows. But we glossed over something important: <em>which interest rate do you use to discount?</em></p>
<p>A bond maturing in 1 year should be discounted at the 1-year rate. A bond maturing in 10 years should be discounted at the 10-year rate. These are not the same number.</p>`
      },
      {
        heading: "The yield curve",
        body: `<p>The <strong>yield curve</strong> plots interest rates against maturity — it shows what rate the market charges to lend money for different time horizons.</p>
<p>Longer maturities typically carry higher rates — investors demand a <strong>term premium</strong> for locking up money for longer. This is a normal (upward sloping) yield curve. But yield curves can also be flat, inverted, or humped.</p>`
      },
      {
        heading: "Spot rates and discount factors",
        body: `<p>Each point on the yield curve gives you a <strong>spot rate</strong> s<sub>t</sub> — the rate for a single cash flow at maturity t. The corresponding <strong>discount factor</strong> is:</p>
<p class="formula">df<sub>t</sub> = 1 / (1 + s<sub>t</sub>)<sup>t</sup></p>
<p>The discount factor tells you: what is £1 received at time t worth today? It is always between 0 and 1, and decreases with maturity.</p>`
      },
      {
        heading: "Pricing a bond properly",
        body: `<p>Using a different spot rate for each cash flow, matched to its maturity:</p>
<p class="formula">P = Σ C<sub>t</sub> × df<sub>t</sub> = Σ C<sub>t</sub> / (1 + s<sub>t</sub>)<sup>t</sup></p>
<p>This is more precise than using a single flat discount rate — each cash flow is discounted at the rate that actually corresponds to its maturity.</p>`
      },
      {
        heading: "The pricing model as the risk engine",
        body: `<p>The pricing model has two jobs, not one.</p>
<p><strong>Job 1 — Valuation:</strong> given the yield curve today, calculate the fair price of a bond.</p>
<p><strong>Job 2 — Sensitivity analysis:</strong> shift the yield curve slightly — bump one rate by 1 basis point — reprice the bond, and observe how much the price changed. That change <em>is</em> the risk measure.</p>
<p class="formula">Sensitivity = [P(shocked curve) − P(original curve)] / size of shock</p>
<p>Duration, DV01, and Key Rate Durations are all computed this way. The quality of your risk measures is only as good as your pricing model. Pricing and risk are two outputs of the same engine.</p>`
      }
    ],
    summary: [
      { concept: "Spot rate", formula: "s<sub>t</sub>", meaning: "Rate for a single cash flow at maturity t" },
      { concept: "Discount factor", formula: "df<sub>t</sub> = 1/(1+s<sub>t</sub>)<sup>t</sup>", meaning: "PV of £1 received at time t" },
      { concept: "Bond price", formula: "P = Σ C<sub>t</sub> × df<sub>t</sub>", meaning: "Each cash flow discounted at its own spot rate" },
      { concept: "Sensitivity", formula: "ΔP / Δs", meaning: "Price change per unit shift in yield" },
      { concept: "Yield curve", formula: "Plot of s<sub>t</sub> vs t", meaning: "The term structure of interest rates" }
    ]
  },
  5: {
    title: "The Problem of Measuring Market Risk",
    subtitle: "Why we need a factor framework",
    objectives: [
      "Understand why measuring risk for a portfolio is harder than for a single bond",
      "Understand what risk factors are and why they are the right unit of analysis",
      "See the three-piece structure of any risk model: exposures, covariance, and VaR"
    ],
    sections: [
      {
        heading: "Where we are",
        body: `<p>You now know how to price a bond and measure its sensitivity to interest rate moves. But in practice, a risk manager does not look at one bond. They look at a portfolio — potentially thousands of positions across many instruments, maturities, and currencies.</p>
<p>The question changes: <em>If markets move tomorrow, how much money does the portfolio make or lose?</em></p>`
      },
      {
        heading: "What makes it hard",
        body: `<p><strong>Problem 1 — There are many risk factors.</strong> A bond portfolio is exposed to interest rates at many maturities simultaneously. Each maturity is a separate risk factor — a variable that moves in markets and affects portfolio value.</p>
<p><strong>Problem 2 — Risk factors move together.</strong> Interest rates at different maturities do not move independently. When the 10-year rate rises, the 5-year usually rises too. These correlations matter enormously.</p>
<p><strong>Problem 3 — How do you summarise it all?</strong> Senior management and regulators want a single answer: how much could we lose? That number is Value at Risk (VaR).</p>`
      },
      {
        heading: "The core idea — decompose risk into factors",
        body: `<p>Instead of tracking every bond individually, you:</p>
<ol>
  <li>Identify the key risk factors — interest rates at specific maturities</li>
  <li>Express each instrument's sensitivity to those factors — how much does this bond's value change when the 5-year rate moves 1bp?</li>
  <li>Model how the factors themselves move — what is the volatility of the 5-year rate? How does it correlate with the 10-year rate?</li>
</ol>
<p>This is the <strong>linear factor model</strong> framework. It is the backbone of every serious risk system.</p>`
      },
      {
        heading: "The equity analogy",
        body: `<p>You may recognise this from equity risk. In the CAPM, a stock's return is decomposed as:</p>
<p class="formula">r<sub>i</sub> = α<sub>i</sub> + β<sub>i</sub> × r<sub>market</sub> + ε<sub>i</sub></p>
<p>Where β<sub>i</sub> is the stock's exposure to the market factor. The same logic applies to fixed income. Replace "market return" with "interest rate moves at specific maturities", and replace β with "Key Rate Duration". The framework is identical.</p>`
      },
      {
        heading: "What we need — the three pieces",
        body: `<p><strong>Piece 1 — Exposures:</strong> how sensitive is each instrument to each risk factor? For a bond portfolio, these are the Key Rate Durations — the DV01 at each tenor. Module 7 derives these.</p>
<p><strong>Piece 2 — Factor volatilities and correlations:</strong> how much do the risk factors move, and how do they move together? This is the covariance matrix of factor returns. Module 6 covers this.</p>
<p><strong>Piece 3 — A formula that combines them:</strong> the parametric VaR calculation. Module 8 derives this.</p>`
      }
    ],
    summary: [
      { concept: "Risk factor", formula: "—", meaning: "A market variable that drives portfolio P&L" },
      { concept: "Factor exposure", formula: "DV01 at each tenor", meaning: "£ sensitivity to 1bp move in that factor" },
      { concept: "Covariance matrix", formula: "Σ", meaning: "Volatilities and correlations of factor returns" },
      { concept: "Linear factor model", formula: "ΔP = eᵀ Δf", meaning: "Framework expressing P&L via factor exposures" },
      { concept: "VaR", formula: "z × σ<sub>P</sub>", meaning: "A single number summarising potential portfolio loss" }
    ]
  },
  6: {
    title: "Linear Factor Models: The Framework",
    subtitle: "The mathematics of portfolio risk",
    objectives: [
      "Express portfolio P&L as a linear function of risk factor returns",
      "Derive the portfolio variance formula eᵀΣe",
      "Understand how correlation drives diversification"
    ],
    sections: [
      {
        heading: "The idea",
        body: `<p>A linear factor model says: the P&L of any instrument can be approximated as a weighted sum of factor returns. The weights are the <strong>exposures</strong>. The factor returns are <strong>what markets actually do</strong>.</p>`
      },
      {
        heading: "The multi-factor case",
        body: `<p>For n risk factors, portfolio P&L is:</p>
<p class="formula">ΔP ≈ Σ e<sub>i</sub> × Δf<sub>i</sub> = e<sup>T</sup> Δf</p>
<p>Where <strong>e</strong> = (e<sub>1</sub>, ..., e<sub>n</sub>) is the vector of exposures and <strong>Δf</strong> = (Δf<sub>1</sub>, ..., Δf<sub>n</sub>) is the vector of factor returns. P&L is the dot product of the two vectors.</p>`
      },
      {
        heading: "From P&L to risk",
        body: `<p>We do not know what Δf will be tomorrow. But we can characterise its statistical behaviour. Let <strong>Σ</strong> be the <strong>covariance matrix</strong> of factor returns — an n×n matrix where diagonal entries are individual factor variances and off-diagonal entries are covariances between pairs of factors.</p>
<p>The portfolio variance is:</p>
<p class="formula">Var(ΔP) = e<sup>T</sup> Σ e</p>
<p>And portfolio volatility:</p>
<p class="formula">σ<sub>P</sub> = √(e<sup>T</sup> Σ e)</p>
<p>This is the central formula of the linear factor model. Everything in Modules 8 and 9 flows from it.</p>`
      },
      {
        heading: "Unpacking the formula — where diversification lives",
        body: `<p>Expanding for two factors:</p>
<p class="formula">Var(ΔP) = e<sub>1</sub><sup>2</sup>Σ<sub>11</sub> + e<sub>2</sub><sup>2</sup>Σ<sub>22</sub> + 2e<sub>1</sub>e<sub>2</sub>Σ<sub>12</sub></p>
<p>The <strong>cross term</strong> 2e<sub>1</sub>e<sub>2</sub>Σ<sub>12</sub> is where correlation lives. If Σ<sub>12</sub> &gt; 0 — factors tend to move together — the cross term adds to risk. If Σ<sub>12</sub> &lt; 0 — factors tend to offset each other — the cross term reduces risk. This is <strong>diversification</strong>, expressed mathematically.</p>`
      },
      {
        heading: "Why the matrix formulation scales",
        body: `<p>A portfolio of 500 bonds, each with exposures to 8 yield curve factors, produces a single exposure vector of length 8 — the sum of exposures across all bonds at each tenor. You then multiply by the 8×8 covariance matrix and get one number: portfolio volatility.</p>
<p>The complexity of the portfolio collapses into factor space. That is the point of the model.</p>`
      }
    ],
    summary: [
      { concept: "Single factor P&L", formula: "ΔP = e × Δf", meaning: "P&L = exposure × factor move" },
      { concept: "Multi-factor P&L", formula: "ΔP = e<sup>T</sup> Δf", meaning: "Dot product of exposures and factor returns" },
      { concept: "Portfolio variance", formula: "Var(ΔP) = e<sup>T</sup> Σ e", meaning: "The central formula" },
      { concept: "Portfolio volatility", formula: "σ<sub>P</sub> = √(e<sup>T</sup> Σ e)", meaning: "Standard deviation of daily P&L" },
      { concept: "Diversification", formula: "Negative cross term", meaning: "Offsetting factors reduce total risk" }
    ]
  },
  7: {
    title: "Bond KRDs as Factor Exposures",
    subtitle: "Where on the curve is your risk?",
    objectives: [
      "Understand why a single duration number is insufficient for portfolio risk",
      "Understand what a Key Rate Duration is and how it is computed",
      "See how the KRD vector is exactly the exposure vector in the factor model"
    ],
    sections: [
      {
        heading: "Why duration is not enough",
        body: `<p>Modified duration summarises a bond's interest rate sensitivity as a single number. For a single bond in isolation, this is useful. But for a portfolio, it hides something critical.</p>
<p>Consider two portfolios with the same modified duration of 5: a single 5-year bond, and a combination of a 1-year and a 30-year bond weighted to produce duration of 5. These portfolios behave very differently when the yield curve moves in a non-parallel way.</p>
<p>Duration cannot distinguish them. You need a finer tool — one that tells you <em>where on the yield curve</em> your risk is concentrated.</p>`
      },
      {
        heading: "What a KRD is",
        body: `<p>A <strong>Key Rate Duration (KRD)</strong> measures the sensitivity of a bond's price to a 1 basis point move in the yield at one specific maturity — holding all other yields constant.</p>
<p>In practice, risk managers work with <strong>DV01 by tenor</strong> — the pound change per 1bp move at each maturity:</p>
<p class="formula">DV01<sub>t</sub> = Price change when yield at tenor t shifts by 1bp</p>`
      },
      {
        heading: "How KRDs are computed — bump and reprice",
        body: `<p>The computation flows directly from the pricing model:</p>
<ol>
  <li>Price the bond using the current yield curve → get P<sub>0</sub></li>
  <li>Bump the spot rate at tenor t up by 1bp → get shifted curve</li>
  <li>Reprice the bond on the shifted curve → get P<sub>t</sub><sup>+</sup></li>
  <li>DV01<sub>t</sub> = P<sub>0</sub> − P<sub>t</sub><sup>+</sup></li>
</ol>
<p>Repeat for every tenor. This is the same pricing engine from Module 4, run multiple times.</p>`
      },
      {
        heading: "KRDs as the exposure vector",
        body: `<p>The connection to Module 6 is now explicit. The factor model requires an exposure vector <strong>e</strong>. For a bond portfolio:</p>
<p class="formula"><strong>e</strong> = (DV01<sub>1yr</sub>, DV01<sub>2yr</sub>, DV01<sub>3yr</sub>, DV01<sub>5yr</sub>, DV01<sub>7yr</sub>, DV01<sub>10yr</sub>)</p>
<p>The KRD vector <em>is</em> the exposure vector. Plug it into the factor model formula from Module 6 and you get portfolio P&L for any yield curve scenario.</p>`
      },
      {
        heading: "Portfolio aggregation",
        body: `<p>KRDs aggregate linearly across instruments. The portfolio DV01 at each tenor is simply the sum across all bonds:</p>
<p class="formula">DV01<sub>t</sub><sup>portfolio</sup> = DV01<sub>t</sub><sup>A</sup> + DV01<sub>t</sub><sup>B</sup> + DV01<sub>t</sub><sup>C</sup> + ...</p>
<p>A portfolio of 500 bonds reduces to a single vector of length 8 — regardless of how many instruments are held. This is why the factor model is so powerful.</p>`
      }
    ],
    summary: [
      { concept: "KRD at tenor t", formula: "% sensitivity to 1bp at tenor t", meaning: "How much price moves per 1bp at this maturity" },
      { concept: "DV01 at tenor t", formula: "£ sensitivity to 1bp at tenor t", meaning: "Pound change per 1bp at this maturity" },
      { concept: "Computation", formula: "Bump and reprice", meaning: "Run pricing model for each tenor shift" },
      { concept: "KRD vector", formula: "e = (DV01<sub>1</sub>, ..., DV01<sub>n</sub>)", meaning: "The exposure vector in the factor model" },
      { concept: "Portfolio KRD", formula: "Sum across all bonds", meaning: "Linear aggregation — regardless of portfolio size" }
    ]
  },
  8: {
    title: "Parametric and Historical VaR",
    subtitle: "Quantifying the loss threshold",
    objectives: [
      "Understand what VaR is and what it does and does not say",
      "Derive parametric VaR from the factor model framework",
      "Understand historical VaR and when it differs from parametric"
    ],
    sections: [
      {
        heading: "What VaR is",
        body: `<p>Value at Risk gives a specific, probabilistic answer to the question: how much could this portfolio lose?</p>
<p><em>With probability (1 − α), the portfolio will not lose more than VaR over the next T days.</em></p>
<p>For example: a 1-day 99% VaR of £500,000 means there is a 1% chance of losing more than £500,000 in a single day.</p>
<p>VaR does not say the maximum possible loss. It says the loss that will only be exceeded on the worst 1% of days.</p>`
      },
      {
        heading: "Parametric VaR — the derivation",
        body: `<p>From Module 6, portfolio P&L is ΔP = e<sup>T</sup> Δf. If factor returns are normally distributed with covariance matrix Σ, then portfolio P&L is also normally distributed with variance σ<sub>P</sub><sup>2</sup> = e<sup>T</sup> Σ e.</p>
<p>For a normal distribution, the loss exceeded with probability α is:</p>
<p class="formula">VaR<sub>α</sub> = z<sub>α</sub> × σ<sub>P</sub> = z<sub>α</sub> × √(e<sup>T</sup> Σ e)</p>
<p>Where z<sub>α</sub> is the standard normal quantile: 1.645 for 95%, 2.326 for 99%.</p>`
      },
      {
        heading: "Scaling to longer horizons",
        body: `<p>The square root of time rule scales 1-day VaR to T-day VaR:</p>
<p class="formula">VaR<sub>T-day</sub> = VaR<sub>1-day</sub> × √T</p>
<p>The standard Basel regulatory measure is 10-day 99% VaR:</p>
<p class="formula">VaR<sub>10-day</sub> = VaR<sub>1-day</sub> × √10</p>`
      },
      {
        heading: "Historical VaR",
        body: `<p>Rather than assuming normality, historical VaR uses actual past factor returns. It asks: if the yield curve moves we observed historically were to repeat, what would our portfolio have lost?</p>
<ol>
  <li>Collect N days of historical factor returns (typically 250 or 500 days)</li>
  <li>For each historical day d, compute hypothetical P&L: ΔP<sub>d</sub> = e<sup>T</sup> Δf<sub>d</sub></li>
  <li>Sort the N hypothetical P&Ls from worst to best</li>
  <li>The 99% VaR is the loss at the 1st percentile</li>
</ol>
<p>Historical VaR captures fat tails — real markets have more extreme moves than a normal distribution predicts.</p>`
      },
      {
        heading: "What VaR does not tell you",
        body: `<p>VaR tells you the loss at the threshold — but nothing about how bad losses can be beyond that threshold. Two portfolios can have identical 99% VaR but very different tail risk.</p>
<p>This is why risk managers supplement VaR with <strong>Expected Shortfall (ES)</strong> — the average loss in the worst α% of scenarios. ES is always larger than VaR and gives a more complete picture of tail risk. Under Basel III, ES has largely replaced VaR as the primary regulatory risk measure.</p>`
      }
    ],
    summary: [
      { concept: "Parametric VaR", formula: "z<sub>α</sub> × √(e<sup>T</sup>Σe)", meaning: "Loss threshold assuming normality" },
      { concept: "Historical VaR", formula: "α-th percentile of {e<sup>T</sup>Δf<sub>d</sub>}", meaning: "Loss threshold from actual history" },
      { concept: "Time scaling", formula: "VaR<sub>T</sub> = VaR<sub>1</sub> × √T", meaning: "Extends 1-day VaR to T days" },
      { concept: "95% z-score", formula: "1.645", meaning: "Multiply by σ<sub>P</sub> for 95% VaR" },
      { concept: "99% z-score", formula: "2.326", meaning: "Multiply by σ<sub>P</sub> for 99% VaR" }
    ]
  },
  9: {
    title: "Putting It All Together: The Full VaR Calculation",
    subtitle: "Five steps from portfolio to risk number",
    objectives: [
      "Run the complete calculation from bond positions to VaR",
      "Understand risk contributions and how to decompose portfolio risk",
      "Understand the diversification benefit and what it measures"
    ],
    sections: [
      {
        heading: "The complete chain",
        body: `<p>You have built every piece of the risk model. This module connects them into a single coherent calculation.</p>
<p>The full VaR formula, reading from the inside out:</p>
<p class="formula">VaR = z<sub>α</sub> × √( (Σ KRD<sub>bond</sub>)<sup>T</sup> Σ (Σ KRD<sub>bond</sub>) )</p>
<ul>
  <li>KRD<sub>bond</sub> — computed by the pricing model (Modules 3, 4, 7)</li>
  <li>Σ — aggregated across the portfolio (Module 7)</li>
  <li><strong>Σ</strong> — the covariance matrix of yield changes (Module 6)</li>
  <li>√(e<sup>T</sup><strong>Σ</strong>e) — portfolio volatility (Module 6)</li>
  <li>z<sub>α</sub> × σ<sub>P</sub> — VaR at chosen confidence level (Module 8)</li>
</ul>`
      },
      {
        heading: "The five steps",
        body: `<ol>
  <li><strong>Price each bond</strong> using the yield curve and spot rate discounting</li>
  <li><strong>Compute KRDs</strong> for each bond using bump-and-reprice at each tenor</li>
  <li><strong>Aggregate to portfolio level</strong> — sum DV01s across all bonds at each tenor</li>
  <li><strong>Apply the covariance matrix</strong> — compute σ<sub>P</sub><sup>2</sup> = e<sup>T</sup>Σe</li>
  <li><strong>Compute VaR</strong> — VaR = z<sub>α</sub> × σ<sub>P</sub>, scale to 10-day if required</li>
</ol>`
      },
      {
        heading: "Risk contributions",
        body: `<p>VaR gives one number for the whole portfolio. But risk managers need to know which positions are driving the risk.</p>
<p>The <strong>risk contribution</strong> of factor i is:</p>
<p class="formula">RC<sub>i</sub> = e<sub>i</sub> × (Σe)<sub>i</sub></p>
<p>These sum to total portfolio variance by construction. The percentage contribution tells you: if you reduced exposure to factor i, how much would portfolio variance fall? Factors with high risk contribution are the ones to focus on first.</p>`
      },
      {
        heading: "Standalone risk and diversification benefit",
        body: `<p><strong>Standalone VaR</strong> of position i, ignoring all correlations:</p>
<p class="formula">VaR<sub>i</sub><sup>standalone</sup> = z<sub>α</sub> × |e<sub>i</sub>| × σ<sub>i</sub></p>
<p>The <strong>diversification benefit</strong> is the difference between the sum of standalone VaRs and the diversified portfolio VaR:</p>
<p class="formula">Diversification benefit = Σ VaR<sub>i</sub><sup>standalone</sup> − VaR<sup>portfolio</sup></p>
<p>This number is always positive for a well-diversified portfolio. It shows how much the correlations between positions are working in your favour.</p>`
      }
    ],
    summary: [
      { concept: "Step 1", formula: "Bond pricing", meaning: "Yield curve → bond prices" },
      { concept: "Step 2", formula: "Bump and reprice", meaning: "Bond prices → KRD vectors" },
      { concept: "Step 3", formula: "Sum across bonds", meaning: "KRD vectors → portfolio exposure e" },
      { concept: "Step 4", formula: "e<sup>T</sup>Σe", meaning: "Portfolio exposure → portfolio variance" },
      { concept: "Step 5", formula: "z<sub>α</sub> × σ<sub>P</sub>", meaning: "Portfolio variance → VaR" },
      { concept: "Diversification benefit", formula: "Σ standalone − portfolio VaR", meaning: "Risk reduction from correlation" }
    ]
  },
  10: {
    title: "Stress Testing: Shocking the Yield Curve",
    subtitle: "What happens under severe scenarios",
    objectives: [
      "Understand why VaR alone is insufficient and stress testing is needed",
      "Calculate portfolio P&L under named stress scenarios",
      "Interpret stress test results and compare them to VaR"
    ],
    sections: [
      {
        heading: "Why VaR is not enough",
        body: `<p>VaR answers a probabilistic question anchored to the past. The covariance matrix is estimated from recent data — if markets have been calm, Σ reflects calm. If something unprecedented happens — a financial crisis, a pandemic, a sudden policy shift — VaR gives no warning.</p>
<p>Stress testing asks a different question: <em>what happens to our portfolio if a specific, severe scenario occurs?</em> No probability attached. No normality assumption. Just: if the yield curve moves like this, what is our P&L?</p>`
      },
      {
        heading: "The stress P&L formula",
        body: `<p>Given a stress scenario — a vector of yield shocks Δs<sup>stress</sup> across tenors — the portfolio stress P&L is:</p>
<p class="formula">ΔP<sup>stress</sup> = e<sup>T</sup> Δs<sup>stress</sup> = Σ DV01<sub>t</sub> × Δs<sub>t</sub><sup>stress</sup></p>
<p>This is the same factor model formula from Module 6. The only difference is that instead of using random or historical factor returns, you specify the scenario deliberately.</p>`
      },
      {
        heading: "Types of stress scenarios",
        body: `<p><strong>Parallel shift:</strong> all tenors move by the same amount. A +100bp parallel shift means every rate on the curve rises by 1%. The simplest scenario — tests overall duration exposure.</p>
<p><strong>Twist:</strong> short and long rates move in opposite directions. A flattening twist raises short rates and lowers long rates. Reveals curve shape risk.</p>
<p><strong>Historical scenarios:</strong> actual yield curve moves from named crisis periods. No assumptions — just what actually happened.</p>`
      },
      {
        heading: "Key historical scenarios",
        body: `<p><strong>2008 Financial Crisis:</strong> flight to safety drove yields sharply lower. Bond portfolios gained significantly as prices rose.</p>
<p><strong>2013 Taper Tantrum:</strong> the Fed signalled tapering. Long-end yields surged 100bp+ while short rates barely moved — a sharp steepening. Long-duration portfolios were badly hit.</p>
<p><strong>2020 COVID Shock:</strong> massive flight to safety, central banks slashed rates, yields fell sharply across the curve.</p>
<p><strong>2022 Rate Hike Cycle:</strong> the most aggressive tightening in 40 years. Short rates rose 400–500bp; long rates rose less — significant curve inversion. Bond portfolios suffered historic losses.</p>`
      },
      {
        heading: "What stress testing reveals that VaR misses",
        body: `<p><strong>Scenario specificity:</strong> VaR says "we lose more than £X on 1% of days." Stress testing says "in a 2022-style rate hike, we lose £Y." The second is more actionable.</p>
<p><strong>Non-stationarity:</strong> VaR based on 2021 data — when rates were near zero — would have been dangerously small heading into 2022. Stress testing using historical rate hike scenarios would have flagged the risk even when recent vol was low.</p>
<p><strong>Narrative:</strong> a stress scenario tells a story that a risk committee can understand and act on. A VaR number in isolation is harder to interpret.</p>`
      }
    ],
    summary: [
      { concept: "Stress P&L", formula: "ΔP = Σ DV01<sub>t</sub> × Δs<sub>t</sub>", meaning: "P&L for a specified yield curve scenario" },
      { concept: "Parallel shift", formula: "All tenors move equally", meaning: "Tests overall level risk" },
      { concept: "Twist", formula: "Short and long end move oppositely", meaning: "Tests curve shape risk" },
      { concept: "Historical scenario", formula: "Actual observed yield moves", meaning: "Named event stress — no distributional assumption" },
      { concept: "Stress vs VaR", formula: "Complementary tools", meaning: "VaR: normal conditions. Stress: severe tail events." }
    ]
  }
};
