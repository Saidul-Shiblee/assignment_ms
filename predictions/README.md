predictMatch(matchData)
---
A fully deterministic, weighted, rule-based football match predictor.
Designed to output predicted score, win probabilities, confidence, and reasoning.

WHAT THIS FUNCTION DOES:

1. **Validates Input**
   - Ensures homeTeam and awayTeam objects exist.
   - Ensures metrics like goalsScored, goalsConceded, xG, xGA, possession are provided.
   - Records venue information: "home", "away", or neutral.

2. **Defines Weights**
   - offense: goals scored contribution
   - defense: goals conceded contribution
   - xg: quality of chances
   - possession: possession advantage
   - homeAdvantage: venue factor

3. **Computes Sub-Metrics**
   - offenseHome, offenseAway = goals scored
   - defenseHome, defenseAway = -goals conceded (penalizes weak defense)
   - xgHome, xgAway = xG - opponent xGA
   - possessionDiff = home possession - away possession
   - homeAdv = +1 for home, -1 for away, 0 for neutral

4. **Calculates Team Strength Scores (Deterministic Formula)**
   - homeStrength = offenseHome * w_offense + defenseHome * w_defense + xgHome * w_xg + possessionDiff * w_possession + homeAdv * w_home
   - awayStrength = offenseAway * w_offense + defenseAway * w_defense + xgAway * w_xg - possessionDiff * w_possession - homeAdv * w_home
   - This formula combines all weighted metrics into a single score for each team.

5. **Scales Strength to Expected Goals**
   - Applies deterministic scale factor (e.g., 0.05)
   - Converts abstract strength to realistic football goals

6. **Calculates Win Probabilities**
   - Determines home, draw, away probabilities based on relative strengths
   - Converts probabilities to percentages

7. **Computes Confidence**
   - Confidence proportional to difference in team strengths
   - Scaled to 0–100%

8. **Generates Key Reasoning Factors**
   - Stronger attacking record
   - Better defensive record
   - Higher quality chances (xG)
   - Possession advantage
   - Home advantage effect

9. **Returns Structured Output**
```
{
  predictedScore: { home: 2, away: 1 },
  winProbability: { home: 60, draw: 20, away: 20 },
  confidence: 75,
  keyFactors: [
    "Home team has stronger attacking record",
    "Home team has better defensive record",
    "Home team creates higher quality chances (xG)",
    "Home team has 12% possession advantage",
    "Home advantage bo"
  ]
}
```

