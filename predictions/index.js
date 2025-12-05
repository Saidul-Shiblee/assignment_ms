/**
 * PLEASE READ THE PREDICTION_APPROACH.md FILE TO KNOW MORE ABOUT THE APPROACH
 */

// Rule-Based Football Match Prediction (Deterministic)
/**
  KEY FEATURES:
  - Purely deterministic (no randomness)
  - Weighted rule-based calculation
  - Computes predicted score for home and away teams
  - Determines win/draw/away probabilities
  - Computes confidence percentage
  - Generates key reasoning factors for transparency
  - Handles realistic football metrics (goals, xG, xGA, possession, venue)

**/
function predictMatch({ homeTeam, awayTeam, venue }) {
    // -------------------------
    // 1. Define weights (deterministic constants)
    // -------------------------
    const WEIGHTS = {
      offense: 0.3,          // goals scored
      defense: 0.2,          // goals conceded
      xg: 0.3,               // expected goals quality
      possession: 0.1,        // possession advantage
      homeAdvantage: 0.1,     // home ground factor
    };
  
    // -------------------------
    // 2. Compute sub-metrics
    // -------------------------
    const offenseHome = homeTeam.goalsScored;
    const offenseAway = awayTeam.goalsScored;
  
    const defenseHome = -homeTeam.goalsConceded;
    const defenseAway = -awayTeam.goalsConceded;
  
    const xgHome = homeTeam.xG - awayTeam.xGA;
    const xgAway = awayTeam.xG - homeTeam.xGA;
  
    const possessionDiff = homeTeam.possession - awayTeam.possession;
  
    // home advantage: +1 for home, -1 for away
    const homeAdv = venue === "home" ? 1 : venue === "away" ? -1 : 0;
  
    // -------------------------
    // 3. Calculate raw team strength scores
    // -------------------------
    const homeStrength =
      offenseHome * WEIGHTS.offense +
      defenseHome * WEIGHTS.defense +
      xgHome * WEIGHTS.xg +
      possessionDiff * WEIGHTS.possession +
      homeAdv * WEIGHTS.homeAdvantage;
  
    const awayStrength =
      offenseAway * WEIGHTS.offense +
      defenseAway * WEIGHTS.defense +
      xgAway * WEIGHTS.xg +
      -possessionDiff * WEIGHTS.possession +
      -homeAdv * WEIGHTS.homeAdvantage;
  
    // -------------------------
    // 4. Convert strength → expected goals (deterministic scaling)
    // -------------------------
    const scale = 0.05; // fixed deterministic scaler
    const expectedHomeGoals = Math.max(0, homeStrength * scale);
    const expectedAwayGoals = Math.max(0, awayStrength * scale);
  
    const predictedScore = {
      home: Number(expectedHomeGoals.toFixed(0)),
      away: Number(expectedAwayGoals.toFixed(0))
    };
  
    // -------------------------
    // 5. Win probability distribution (deterministic)
    // -------------------------
    const totalStrength = Math.abs(homeStrength) + Math.abs(awayStrength) + 1; // avoid zero
  
    const homeWinProb = homeStrength / totalStrength;
    const awayWinProb = awayStrength / totalStrength;
    const drawProb = 1 - (Math.abs(homeWinProb) + Math.abs(awayWinProb));
  
    const probDist = {
      home: Number((homeWinProb * 100).toFixed(2)),
      draw: Number((drawProb * 100).toFixed(2)),
      away: Number((awayWinProb * 100).toFixed(2))
    };
  
    // -------------------------
    // 6. Confidence Score
    // -------------------------
    const confidence = Number(
      ((Math.abs(homeStrength - awayStrength) / (totalStrength + 1)) * 100).toFixed(2)
    );
  
    // -------------------------
    // 7. Key reasoning factors
    // -------------------------
    const keyFactors = [];
  
    if (homeTeam.goalsScored > awayTeam.goalsScored)
      keyFactors.push("Home team has stronger attacking record");
  
    if (homeTeam.goalsConceded < awayTeam.goalsConceded)
      keyFactors.push("Home team has better defensive record");
  
    if (homeTeam.xG > awayTeam.xG)
      keyFactors.push("Home team creates higher quality chances (xG)");
  
    if (homeTeam.possession > awayTeam.possession)
      keyFactors.push(
        `Home team has ${homeTeam.possession - awayTeam.possession}% possession advantage`
      );
  
    if (venue === "home") keyFactors.push("Home advantage boosts prediction");
  
    // -------------------------
    // 8. Final deterministic output
    // -------------------------
    return {
      predictedScore,
      winProbability: probDist,
      confidence,
      keyFactors,
    };
  }
  