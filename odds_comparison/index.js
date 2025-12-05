/**
 * PLEASE READ THE COMPARE_ODDS_APPROACH.md FILE TO KNOW MORE ABOUT THE APPROACH
 * compareOdds(bookmakerDataArray)
 --------------------------------------------
 * KEY FEATURES:
 *  - Purely deterministic (no randomness)
 *  - O(n) time complexity
 *  - Robust handling of malformed input
 *  - Computes implied probabilities 
 *  - Detects arbitrage 
 *  - Returns structured results
 *
 **/

 function compareOdds(bookmakerDataArray) {
  const warnings = [];

  if (!Array.isArray(bookmakerDataArray)) {
    warnings.push("Input must be an array");
    return { warnings, result: null };
  }
  if (bookmakerDataArray.length === 0) {
    warnings.push("Input array must not be empty");
    return { warnings, result: null };
  }
  // ---------- 1. Normalize ----------
  const normalized = bookmakerDataArray.map((bm, index) => {
    let home, draw, away;

    // Format A
    if (bm.home && bm.draw && bm.away) {
      if (!validateInput(bm.home, bm.draw, bm.away, index,warnings)) return null;
      home = bm.home;
      draw = bm.draw;
      away = bm.away;
    }
    // Format B
    else if (bm.H && bm.D && bm.A) {
      if (!validateInput(bm.H, bm.D, bm.A, index,warnings)) return null;
      home = bm.H;
      draw = bm.D;
      away = bm.A;
    }
    // Format C
    else if (
      bm.markets &&
      bm.markets.home_win &&
      bm.markets.draw &&
      bm.markets.away_win
    ) {
      if (!validateInput(bm.markets.home_win, bm.markets.draw, bm.markets.away_win, index,warnings))
        return null;

      home = bm.markets.home_win;
      draw = bm.markets.draw;
      away = bm.markets.away_win;
    }
    else {
      warnings.push(`Bookmaker ${index + 1}: Invalid format`);
      return null;
    }

    return {
      /** If no source, store original index (1-based) */
      source: bm.source || `${ordinal(index + 1)} Bookmaker`,
      home: Number(home),
      draw: Number(draw),
      away: Number(away),
    };
  });

  const valid = normalized.filter(Boolean);
  if (valid.length === 0) {
    warnings.push("No valid bookmaker data found");
    return { warnings, result: null };
  }

  // ---------- 2. Best odds ----------
  const best = {
    home: { odd: -Infinity, source: null },
    draw: { odd: -Infinity, source: null },
    away: { odd: -Infinity, source: null },
  };

  valid.forEach(bm => {
    if (bm.home > best.home.odd) best.home = { odd: bm.home, source: bm.source };
    if (bm.draw > best.draw.odd) best.draw = { odd: bm.draw, source: bm.source };
    if (bm.away > best.away.odd) best.away = { odd: bm.away, source: bm.source };
  });

  // ---------- 3. Implied probabilities ----------
  const implied = {
    home: 1 / best.home.odd,
    draw: 1 / best.draw.odd,
    away: 1 / best.away.odd,
  };

  const totalImplied = implied.home + implied.draw + implied.away;

  // ---------- 4. Arbitrage ----------
  const isArbitrage = totalImplied < 1;
  const arbitragePercent = isArbitrage
    ? ((1 - totalImplied) * 100).toFixed(2)
    : "0.00";

  // ---------- 5. Return ----------
  return {
    warnings,
    result: {
      bestOdds: {
        home: best.home.odd,
        draw: best.draw.odd,
        away: best.away.odd,
      },
      bestBookmaker: {
        home: best.home.source,   
        draw: best.draw.source,
        away: best.away.source,
      },
      isArbitrage,
      arbitragePercent,
    },
  };
}

  // ---------- Helper: Validate odds ----------
  function validateInput(home, draw, away, index,warnings) {
  
    if (!home || !draw || !away) {
      warnings.push(`Bookmaker ${index + 1}: Missing odds`);
      return false;
    }
    if ( isNaN(Number(home)) || isNaN(Number(draw)) || isNaN(Number(away))) {
      warnings.push(`Bookmaker ${index + 1}: Odds must be valid numbers`);
      return false;
    }
    if (home <= 1 || draw <= 1 || away <= 1) {
      warnings.push(`Bookmaker ${index + 1}: Odds must be greater than 1`);
      return false;
    }

    return true;
  }
 // ---------- Helper: get ordinal number ----------
  function ordinal(n){
    return `${n}${["th","st","nd","rd"][((n+90)%100-10)%10] || "th"}`
  }



const bookmakers = [
  { home: 1, draw: 3.10, away: 3.60 },
  { H: 2.00, D: 3.0, A: 3.55 },
  {markets: { home_win: 1.90, draw: 3.15, away_win: 3.70 },
  }
];

console.log(compareOdds(bookmakers));
