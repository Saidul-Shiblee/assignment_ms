compareOdds(bookmakerDataArray)
-----------------------------------------------------------
A fully deterministic, optimized O(n) bookmaker–odds comparator
and arbitrage detector. Designed to handle multiple input shapes
and return a uniform structured result.

WHAT THIS FUNCTION DOES:

1. **Validates Input**
   - Ensures the provided data is an array.
   - Ensures the array is not empty.
   - Records warnings instead of throwing errors.

2. **Normalizes Multiple Odds Formats**
   Supports 3 bookmaker JSON shapes:
     - Format A: { home, draw, away }
     - Format B: { H, D, A }
     - Format C: { markets: { home_win, draw, away_win }}
   - Converts all formats into a unified structure:
       { source, home, draw, away }
   - If a bookmaker has no `source`, it assigns:
       "1st Bookmaker", "2nd Bookmaker", etc. (ordinal fallback)

3. **Validates Odds Per Bookmaker**
   - Checks missing fields
   - Ensures odds are numeric
   - Ensures odds are > 1
   - Adds warnings without stopping execution

4. **Finds Best Odds (O(n) single pass)**
   Tracks the highest odds for:
     - home
     - draw
     - away
   Stores the bookmaker providing each best odd.

5. **Computes Implied Probabilities**
   Converts decimal odds into implied probability:
     probability = 1 / odd

6. **Detects Arbitrage**
   Arbitrage occurs if:
     (1/homeBest + 1/drawBest + 1/awayBest) < 1
   Returns arbitrage percentage:
     percent = (1 - totalImplied) * 100

7. **Returns Structured Output**
```
{
  warnings: [],
  result: {
    bestOdds: { home, draw, away },
    bestBookmaker: {
      home: "2nd Bookmaker" or custom source,
      draw: "...",
      away: "..."
    },
    isArbitrage: Boolean,
    arbitragePercent: "xx.xx"
  }
}
```

KEY FEATURES:
- Purely deterministic (no randomness)
- O(n) time complexity
- Robust handling of malformed input
- Computes implied probabilities 
- Detects arbitrage 
- Returns structured results

