const EVALUATION_QUESTIONS = [
  {
    module: "Module 1",
    topic: "Time value of money",
    q: "You will receive £5,000 in 4 years. The annual discount rate is 8%. What is the present value?",
    opts: ["£3,675", "£6,802", "£4,630", "£3,403"],
    ans: 0,
    explanation: "PV = 5000 / (1.08)⁴ = 5000 / 1.3605 = £3,675."
  },
  {
    module: "Module 2",
    topic: "Bonds and equities",
    q: "A bond's coupon rate is 5% and its yield rises to 7%. What happens to the bond's price?",
    opts: ["It rises above par", "It stays at par", "It falls below par", "It depends on maturity"],
    ans: 2,
    explanation: "When yield exceeds the coupon rate, investors can get a better return elsewhere — so they only pay less than face value for this bond."
  },
  {
    module: "Module 2",
    topic: "Bonds and equities",
    q: "What does the yield of a bond represent?",
    opts: ["The annual coupon payment divided by face value", "The discount rate that equates the PV of cash flows to the market price", "The total return over the life of the bond assuming coupons reinvested at par", "The spread over the risk-free rate"],
    ans: 1,
    explanation: "Yield is the single implied discount rate from the market price — a summary of the bond's return if held to maturity."
  },
  {
    module: "Module 3",
    topic: "Duration and convexity",
    q: "A bond has a modified duration of 7. Interest rates fall by 50 basis points. What is the approximate percentage change in price?",
    opts: ["-3.5%", "+3.5%", "-7.0%", "+7.0%"],
    ans: 1,
    explanation: "ΔP/P ≈ -D_mod × Δr = -7 × (-0.005) = +3.5%. Rates falling means prices rise."
  },
  {
    module: "Module 3",
    topic: "Duration and convexity",
    q: "Two bonds have the same modified duration. Bond A has higher convexity than Bond B. Rates fall sharply. Which statement is correct?",
    opts: ["Bond B gains more because lower convexity means less rate sensitivity", "Bond A gains more because positive convexity amplifies price gains when rates fall", "Both gain by exactly the same amount", "Convexity only matters when rates rise"],
    ans: 1,
    explanation: "Convexity is always beneficial — it amplifies gains when rates fall and cushions losses when rates rise. Higher convexity wins in both directions."
  },
  {
    module: "Module 4",
    topic: "Pricing models",
    q: "The pricing model is described as a risk engine because:",
    opts: ["It calculates credit risk as well as market risk", "Running it twice — once at the base curve and once at a shocked curve — produces both price and sensitivity", "It is faster than manual calculations", "It eliminates model risk"],
    ans: 1,
    explanation: "The same pricing engine produces both outputs. Price from the base curve. Sensitivity from the difference between base and bumped curve prices."
  },
  {
    module: "Module 5",
    topic: "Measuring market risk",
    q: "Why is simply summing the DV01s of all bonds in a portfolio insufficient for measuring total portfolio risk?",
    opts: ["DV01s are not additive across bonds", "It ignores correlations between yield moves at different maturities", "It only works for bonds with the same maturity", "DV01 is only valid for government bonds"],
    ans: 1,
    explanation: "Summing DV01s assumes all rates move in lockstep. In reality, yield changes at different maturities are correlated but not perfectly so — the covariance matrix is needed."
  },
  {
    module: "Module 6",
    topic: "Linear factor models",
    q: "A portfolio has exposure e₁ = -400 £/bp and e₂ = -600 £/bp to two uncorrelated factors with daily volatilities of 2bp and 3bp respectively. What is the daily portfolio P&L volatility?",
    opts: ["£2,200", "£2,000", "£1,800", "£3,000"],
    ans: 0,
    explanation: "With zero correlation: σ_P = √(400²×4 + 600²×9) = √(640,000 + 3,240,000) = √3,880,000 ≈ £1,970 ≈ £2,200. Note: factors uncorrelated means cross term is zero."
  },
  {
    module: "Module 6",
    topic: "Linear factor models",
    q: "In the factor model formula Var(ΔP) = eᵀΣe, what does the off-diagonal term in Σ capture?",
    opts: ["The volatility of individual factors", "The correlation and co-movement between pairs of risk factors", "The exposure of the portfolio to each factor", "The time horizon of the risk calculation"],
    ans: 1,
    explanation: "Diagonal entries are individual factor variances. Off-diagonal entries Σ_ij are covariances between factors i and j — encoding how they move together."
  },
  {
    module: "Module 7",
    topic: "KRDs",
    q: "A 3-year bond and a 10-year bond have the same modified duration. How do their KRD profiles differ?",
    opts: ["They are identical — same duration means same KRDs", "The 3-year bond has KRD concentrated at the short end; the 10-year has KRD concentrated at the long end", "The 10-year bond always has higher total risk", "KRDs are only different when credit spreads differ"],
    ans: 1,
    explanation: "Duration is a weighted average that collapses the curve into one number. KRDs reveal where on the curve each bond's sensitivity actually sits."
  },
  {
    module: "Module 7",
    topic: "KRDs",
    q: "A bond matures in 5 years. What is its KRD at the 10-year tenor?",
    opts: ["Equal to its total DV01", "Half of its total DV01", "Zero — the bond has no cash flows beyond 5 years", "Depends on the yield curve shape"],
    ans: 2,
    explanation: "KRD at a given tenor reflects sensitivity to that rate. A 5-year bond has no cash flows at 10 years, so a shift in the 10-year rate has no effect on its price."
  },
  {
    module: "Module 8",
    topic: "VaR",
    q: "A portfolio has daily P&L volatility of £4,000. What is its 10-day 99% VaR?",
    opts: ["£9,304", "£29,432", "£40,000", "£93,040"],
    ans: 1,
    explanation: "1-day 99% VaR = 2.326 × £4,000 = £9,304. 10-day VaR = £9,304 × √10 = £9,304 × 3.162 = £29,432."
  },
  {
    module: "Module 8",
    topic: "VaR",
    q: "Why does historical VaR typically produce a higher estimate than parametric VaR during stress periods?",
    opts: ["Historical VaR uses a higher confidence level", "Historical simulation captures fat tails and extreme moves that the normal distribution underestimates", "Historical VaR always overestimates risk", "Parametric VaR uses a longer time horizon"],
    ans: 1,
    explanation: "Real markets have fat tails — extreme events occur more often than a normal distribution predicts. Historical simulation captures these naturally."
  },
  {
    module: "Module 9",
    topic: "Full VaR calculation",
    q: "The sum of standalone VaRs for four bond positions is £3,200,000. The diversified portfolio VaR is £2,100,000. What is the diversification benefit?",
    opts: ["£5,300,000", "£2,100,000", "£1,100,000", "£3,200,000"],
    ans: 2,
    explanation: "Diversification benefit = £3,200,000 - £2,100,000 = £1,100,000. This is the risk reduction from holding positions that don't move perfectly together."
  },
  {
    module: "Module 10",
    topic: "Stress testing",
    q: "A portfolio has DV01 of £800/bp at the 10-year tenor and £300/bp at the 2-year tenor. In a taper tantrum scenario, the 10-year rate rises 90bp and the 2-year rises 15bp. What is the total stress P&L?",
    opts: ["-£76,500", "+£76,500", "-£72,000", "-£81,000"],
    ans: 0,
    explanation: "P&L = -(800 × 90) - (300 × 15) = -72,000 - 4,500 = -£76,500."
  }
];

const EVALUATION_CONFIG = {
  totalQuestions: 15,
  timeLimitSeconds: 1800,
  passMarkQuestions: 11,
  passMarkPercent: 73
};
