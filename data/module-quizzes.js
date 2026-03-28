const MODULE_QUIZZES = {
  1: {
    title: "Time Value of Money",
    questions: [
      {
        q: "You will receive £1,000 in 3 years. The discount rate is 6% per year. What is the present value?",
        opts: ["£1,191.02", "£943.40", "£839.62", "£1,000.00"],
        ans: 2,
        explanation: "PV = 1000 / (1.06)³ = 1000 / 1.191 = £839.62"
      },
      {
        q: "Interest rates rise. What happens to the present value of a future cash flow?",
        opts: ["It increases", "It decreases", "It stays the same", "It depends on the cash flow size"],
        ans: 1,
        explanation: "A higher discount rate reduces the present value of future cash flows — you require less today to match a future amount when rates are high."
      },
      {
        q: "Why do we use continuous compounding in pricing models rather than annual compounding?",
        opts: ["It gives higher values", "It is more conservative", "It is mathematically cleaner, especially when using calculus", "It is required by regulation"],
        ans: 2,
        explanation: "Continuous compounding — using e^(rt) — integrates cleanly with calculus and is the standard convention in derivatives pricing and risk models."
      },
      {
        q: "A bond pays £50 in year 1 and £1,050 in year 2. The discount rate is 5%. What is its present value?",
        opts: ["£1,100.00", "£1,000.00", "£952.38", "£1,047.62"],
        ans: 1,
        explanation: "PV = 50/1.05 + 1050/1.05² = 47.62 + 952.38 = £1,000. When the coupon rate equals the discount rate, the bond prices at par."
      }
    ]
  },
  2: {
    title: "Basics of Bonds and Equities",
    questions: [
      {
        q: "A 3-year bond has face value £1,000 and pays a 6% annual coupon. The discount rate is 6%. What is its price?",
        opts: ["£1,060.00", "£943.40", "£1,000.00", "£1,016.81"],
        ans: 2,
        explanation: "When the coupon rate equals the discount rate, the bond always prices at par (face value). This is a fundamental property of bond pricing."
      },
      {
        q: "Interest rates fall from 5% to 3%. What happens to the price of an existing bond?",
        opts: ["It falls", "It stays the same", "It rises", "It depends on the coupon"],
        ans: 2,
        explanation: "Bond prices move inversely with yields. When rates fall, existing bonds paying higher coupons become more valuable — their price rises."
      },
      {
        q: "What is the yield of a bond?",
        opts: ["The annual coupon divided by face value", "The discount rate that makes the PV of cash flows equal to the market price", "The total return over the life of the bond", "The coupon rate set at issuance"],
        ans: 1,
        explanation: "Yield is the single discount rate that, when applied to all future cash flows, reproduces the bond's current market price. It summarises the return if held to maturity."
      },
      {
        q: "A share pays a £3 dividend next year, growing at 2% per year. The required return is 8%. What is the price?",
        opts: ["£37.50", "£50.00", "£60.00", "£150.00"],
        ans: 1,
        explanation: "Using the Gordon Growth Model: P = D₁ / (r - g) = 3 / (0.08 - 0.02) = 3 / 0.06 = £50."
      }
    ]
  },
  3: {
    title: "Duration and Convexity",
    questions: [
      {
        q: "A bond has modified duration of 6. Rates rise by 50 basis points. What is the approximate percentage change in price?",
        opts: ["+3%", "-3%", "+6%", "-6%"],
        ans: 1,
        explanation: "ΔP/P ≈ -D_mod × Δr = -6 × 0.005 = -0.03 = -3%. The negative sign reflects the inverse price/yield relationship."
      },
      {
        q: "Two bonds have the same modified duration but different convexities. Rates fall sharply. Which bond gains more?",
        opts: ["The bond with lower convexity", "They gain the same amount", "The bond with higher convexity", "Cannot be determined"],
        ans: 2,
        explanation: "Higher convexity means the price curve bends more favourably. When rates fall, a high-convexity bond gains more than duration alone predicts."
      },
      {
        q: "A zero coupon bond matures in 10 years. What is its Macaulay Duration?",
        opts: ["Less than 10 years", "Exactly 10 years", "More than 10 years", "Depends on the yield"],
        ans: 1,
        explanation: "A zero coupon bond has only one cash flow — at maturity. The weighted average time is therefore exactly equal to the maturity."
      },
      {
        q: "A £500,000 bond position has a DV01 of £250. Rates rise by 20 basis points. What is the approximate P&L?",
        opts: ["+£5,000", "-£5,000", "+£250", "-£250"],
        ans: 1,
        explanation: "P&L = -DV01 × basis points moved = -£250 × 20 = -£5,000. Rates rising causes bond prices to fall."
      }
    ]
  },
  4: {
    title: "Introduction to Pricing Models",
    questions: [
      {
        q: "The 5-year spot rate is 5%. What is the discount factor for a cash flow in 5 years?",
        opts: ["0.9524", "0.7835", "0.8227", "0.6139"],
        ans: 1,
        explanation: "df = 1 / (1.05)⁵ = 1 / 1.2763 = 0.7835. Discount factors are always between 0 and 1 and decrease with maturity."
      },
      {
        q: "Why do we use different spot rates for different cash flows rather than a single yield?",
        opts: ["It is required by regulation", "Each maturity has its own market rate — using one rate ignores the term structure", "It always gives a lower price", "It is simpler to calculate"],
        ans: 1,
        explanation: "The yield curve shows different rates at different maturities. Using a single yield blends these together and loses information about where the risk actually sits."
      },
      {
        q: "The yield curve inverts — short rates rise above long rates. What does this typically signal?",
        opts: ["Economic expansion ahead", "Inflation is falling", "Markets expect interest rates to fall in future — often a recession signal", "Bond prices are rising"],
        ans: 2,
        explanation: "An inverted yield curve historically signals that markets expect future rate cuts, often because a recession is anticipated. It has preceded most recessions in recent decades."
      },
      {
        q: "The pricing model is described as a risk engine because it produces which two outputs from the same calculation?",
        opts: ["Price and credit rating", "Price and sensitivities (DV01, duration, KRDs)", "Yield and spread", "Coupon and maturity"],
        ans: 1,
        explanation: "Running the pricing model once gives the price. Running it again on a shocked yield curve gives the sensitivity. Both outputs come from the same engine — pricing and risk are inseparable."
      }
    ]
  },
  5: {
    title: "The Problem of Measuring Market Risk",
    questions: [
      {
        q: "Why can't you simply sum up individual bond DV01s to get total portfolio risk?",
        opts: ["DV01s are not additive", "You can — summing DV01s gives exact portfolio risk", "Summing DV01s ignores correlations between yield moves at different maturities", "DV01 is only valid for single bonds, not portfolios"],
        ans: 2,
        explanation: "DV01s at different tenors are additive for parallel shifts, but yields at different maturities don't always move together. Correlations between tenors must be accounted for."
      },
      {
        q: "What is a risk factor?",
        opts: ["A bond's credit rating", "A market variable whose movement drives changes in portfolio value", "The probability of a market crash", "The difference between a bond's price and its face value"],
        ans: 1,
        explanation: "A risk factor is any market variable — an interest rate, an FX rate, an equity index — whose movement causes the portfolio's value to change."
      },
      {
        q: "In the equity CAPM analogy, what is the fixed income equivalent of beta?",
        opts: ["The bond's yield", "The bond's coupon rate", "The bond's Key Rate Duration", "The bond's credit spread"],
        ans: 2,
        explanation: "Beta measures equity sensitivity to the market factor. KRD measures bond sensitivity to yield curve factors. Both are exposures in a linear factor model — the structure is identical."
      },
      {
        q: "A risk model needs three inputs to calculate portfolio VaR. Which of the following is NOT one of them?",
        opts: ["Factor exposures for each instrument", "The portfolio manager's return target", "Factor volatilities", "Correlations between factors"],
        ans: 1,
        explanation: "The three inputs are: exposures (KRDs), factor volatilities, and correlations. The portfolio manager's return target is irrelevant to risk measurement."
      }
    ]
  },
  6: {
    title: "Linear Factor Models",
    questions: [
      {
        q: "A portfolio has exposure e = -800 £/bp to the 5-year rate. The daily volatility of the 5-year rate is 2bp. What is the daily P&L volatility?",
        opts: ["£400", "£1,600", "£800", "£3,200"],
        ans: 1,
        explanation: "σ_P = |e| × σ_factor = 800 × 2 = £1,600. Single factor portfolio volatility is simply exposure times factor volatility."
      },
      {
        q: "Two risk factors are negatively correlated. What effect does this have on portfolio risk compared to assuming zero correlation?",
        opts: ["It increases portfolio risk", "It has no effect", "It reduces portfolio risk", "It depends on the sign of the exposures"],
        ans: 2,
        explanation: "Negative correlation means the factors tend to offset each other. The cross term 2×e₁×e₂×cov becomes negative, reducing total portfolio variance — this is diversification."
      },
      {
        q: "In the formula Var(ΔP) = eᵀΣe, what does the off-diagonal term in Σ capture?",
        opts: ["The volatility of individual factors", "The correlation and co-movement between pairs of risk factors", "The exposure of the portfolio to each factor", "The time horizon of the risk calculation"],
        ans: 1,
        explanation: "Diagonal entries are individual factor variances. Off-diagonal entries are covariances between pairs of factors — capturing how they move together."
      },
      {
        q: "Why does the factor model allow a portfolio of 500 bonds to be summarised by a single short vector?",
        opts: ["Because all bonds are identical", "Because exposures to the same factor are summed across all bonds, collapsing the portfolio into factor space", "Because only the largest bonds matter for risk", "Because bonds are uncorrelated with each other"],
        ans: 1,
        explanation: "Each bond contributes its DV01 at each tenor. Summing across all bonds gives one portfolio DV01 per tenor — a single vector regardless of how many bonds are held."
      }
    ]
  },
  7: {
    title: "Bond KRDs as Factor Exposures",
    questions: [
      {
        q: "A 10-year bond and a barbell of 1-year and 30-year bonds have the same modified duration. How do their KRD profiles differ?",
        opts: ["They are identical — same duration means same KRDs", "The 10-year has KRD concentrated at the 10-year tenor; the barbell has KRD split between short and long tenors", "The barbell always has higher total risk", "KRDs only differ when credit spreads change"],
        ans: 1,
        explanation: "Duration is a single summary number that hides the distribution of risk along the curve. KRDs reveal where exactly the sensitivity sits — which duration cannot."
      },
      {
        q: "How is DV01 at a specific tenor computed?",
        opts: ["Multiply the bond's total DV01 by the tenor in years", "Price the bond on the base curve, bump that tenor's rate by 1bp, reprice, take the difference", "Divide the bond's yield by the number of key rate tenors", "It cannot be computed without a credit model"],
        ans: 1,
        explanation: "This is the bump-and-reprice method. Run the pricing model twice — once at the base curve, once with one tenor bumped by 1bp — and the price difference is the DV01 at that tenor."
      },
      {
        q: "A portfolio holds three bonds with DV01 at the 5-year tenor of £200, £350, and £150 respectively. What is the portfolio's 5-year DV01?",
        opts: ["£350", "£233", "£700", "£175"],
        ans: 2,
        explanation: "KRDs aggregate linearly: 200 + 350 + 150 = £700. This is the key property that makes the factor model tractable for large portfolios."
      },
      {
        q: "Why does the KRD vector of a 5-year bond show zero sensitivity at the 10-year tenor?",
        opts: ["The 10-year rate is always stable", "The bond has no cash flows beyond its maturity — those tenors are irrelevant", "KRDs are only computed for tenors shorter than the bond's duration", "The 10-year rate is already captured in the total DV01"],
        ans: 1,
        explanation: "A 5-year bond's cash flows all arrive within 5 years. A shift in the 10-year rate has no effect on the discounted value of those cash flows."
      }
    ]
  },
  8: {
    title: "Parametric and Historical VaR",
    questions: [
      {
        q: "A portfolio has daily P&L volatility of £2,000. What is its 1-day 95% VaR?",
        opts: ["£2,000", "£3,290", "£4,652", "£1,645"],
        ans: 1,
        explanation: "VaR = z × σ = 1.645 × £2,000 = £3,290. The 95% z-score is 1.645."
      },
      {
        q: "What does 1-day 99% VaR of £500,000 mean?",
        opts: ["The portfolio will lose exactly £500,000 tomorrow", "The maximum possible loss is £500,000", "There is a 1% chance of losing more than £500,000 in a single day", "The portfolio loses £500,000 on average"],
        ans: 2,
        explanation: "VaR is a threshold with a stated probability of being exceeded. 99% VaR of £500,000 means on 1% of days — roughly 2-3 days per year — losses will exceed this amount."
      },
      {
        q: "A portfolio's 1-day 99% VaR is £100,000. What is its 10-day 99% VaR?",
        opts: ["£1,000,000", "£316,228", "£200,000", "£141,421"],
        ans: 1,
        explanation: "VaR scales by the square root of time: £100,000 × √10 = £100,000 × 3.162 = £316,228."
      },
      {
        q: "Why does historical VaR capture fat tails better than parametric VaR?",
        opts: ["It uses more complex mathematics", "It uses actual observed market moves rather than assuming a normal distribution", "It always produces a higher VaR number", "It accounts for credit risk"],
        ans: 1,
        explanation: "Real markets have more extreme moves than a normal distribution predicts. Historical simulation uses actual data, so those extreme events appear naturally in the distribution."
      }
    ]
  },
  9: {
    title: "The Full VaR Calculation",
    questions: [
      {
        q: "A bond portfolio has been aggregated to a KRD vector. What is the next step to compute parametric VaR?",
        opts: ["Compute bond prices again", "Multiply the KRD vector by the covariance matrix to get portfolio variance", "Apply the square root of time rule", "Compute standalone VaR for each bond"],
        ans: 1,
        explanation: "The formula is σ²_P = eᵀΣe. After forming the KRD vector e, the next step is the matrix multiplication with the covariance matrix Σ."
      },
      {
        q: "The sum of standalone VaRs for three positions is £2,000,000. The portfolio VaR is £1,400,000. What is the diversification benefit?",
        opts: ["£3,400,000", "£1,400,000", "£600,000", "£2,000,000"],
        ans: 2,
        explanation: "Diversification benefit = sum of standalones − portfolio VaR = £2,000,000 − £1,400,000 = £600,000."
      },
      {
        q: "Factor A has a risk contribution of 65%. Factor B has a risk contribution of 35%. You want to reduce portfolio VaR most efficiently. Which exposure should you reduce?",
        opts: ["Factor B — it is easier to hedge", "Factor A — it contributes more to total risk", "Both equally", "Neither — risk contributions don't indicate which to reduce"],
        ans: 1,
        explanation: "Risk contribution tells you which factor is driving portfolio variance. Reducing exposure to the highest contributor produces the largest reduction in portfolio VaR per unit of hedge."
      },
      {
        q: "Which formula correctly describes parametric VaR for a bond portfolio?",
        opts: ["VaR = duration × yield volatility × portfolio value", "VaR = z × √(eᵀΣe) where e is the aggregated KRD vector", "VaR = sum of individual bond VaRs", "VaR = worst historical loss in the past year"],
        ans: 1,
        explanation: "This is the complete formula: z is the confidence level z-score, e is the portfolio KRD vector, and Σ is the covariance matrix of yield changes."
      }
    ]
  },
  10: {
    title: "Stress Testing",
    questions: [
      {
        q: "A portfolio has DV01 of £500/bp at the 10-year tenor and £200/bp at the 2-year tenor. In a taper tantrum scenario, the 10-year rate rises 80bp and the 2-year rises 10bp. What is the stress P&L?",
        opts: ["-£42,000", "-£38,000", "+£42,000", "-£56,000"],
        ans: 0,
        explanation: "P&L = -(500 × 80) - (200 × 10) = -40,000 - 2,000 = -£42,000. The negative sign reflects losses from rising rates."
      },
      {
        q: "Why does a calm recent market period make VaR potentially dangerous?",
        opts: ["VaR becomes too conservative in calm periods", "The covariance matrix estimated from calm data understates risk when volatility spikes", "Calm periods always precede crashes", "VaR cannot be computed when volatility is low"],
        ans: 1,
        explanation: "VaR uses a covariance matrix estimated from recent history. If recent history is calm, volatilities and correlations are low — the model underestimates risk heading into a stress event."
      },
      {
        q: "A 2022-style stress scenario shows a portfolio loss of £8m. The portfolio's 99% 1-day VaR is £1m. What does this tell you?",
        opts: ["The VaR model is broken", "There is significant tail risk — severe scenarios can produce losses far beyond what VaR captures", "The stress test is wrong", "Nothing — stress tests and VaR cannot be compared"],
        ans: 1,
        explanation: "A stress loss of 8× VaR is not unusual in a genuine crisis. VaR covers normal market conditions; stress testing reveals tail risk that sits beyond the VaR threshold."
      },
      {
        q: "Which type of yield curve move would most hurt a portfolio concentrated at the long end?",
        opts: ["A fall in short rates only", "A parallel downward shift", "A sharp rise in long rates — steepening or parallel upward shift", "A flattening where short rates rise and long rates fall"],
        ans: 2,
        explanation: "A portfolio concentrated at the long end has large DV01 at long tenors. Rising long rates cause the largest losses for this portfolio. A flattening (short rates up, long rates down) would actually partially benefit it."
      }
    ]
  }
};
