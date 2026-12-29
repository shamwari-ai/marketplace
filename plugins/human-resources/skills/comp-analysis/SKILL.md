---
name: comp-analysis
description: Analyze compensation — benchmarking, band placement, and equity modeling. Trigger with "what should we pay a [role]", "is this offer competitive", "model this equity grant", or when looking through comp data for outliers and retention risks.
license: Apache-2.0
metadata:
  adapted-from: https://github.com/anthropics/knowledge-work-plugins/tree/cda82fc853026cda5cfac488ea6d931cf5c89859/human-resources/skills/comp-analysis
  changed-by: Shamwari
  when: "salary band*, pay band*, pay scale*, salary benchmark*, compensation analysis, comp analysis, compare salaries, what should we pay, equity grant*, is this offer competitive"
---

# Comp analysis

Analyze compensation data for benchmarking, band placement, and planning. Compares pay with the figures the person gives, for hiring, retention, and equity planning.

## What I Need From You

**Option A: Single role analysis**
"What should we pay a Senior Software Engineer in Harare?"

**Option B: Your comp data**
Paste your comp bands as text. I'll analyze placement and identify outliers.

**Option C: Equity modeling**
"Model a refresh grant of 10K shares over 4 years at a $50 stock price."

## Compensation Framework

### Components of Total Compensation
- **Base salary**: Cash compensation
- **Equity**: RSUs, stock options, or other equity
- **Bonus**: Annual target bonus, signing bonus
- **Benefits**: Health, retirement, perks (harder to quantify)

### Key Variables
- **Role**: Function and specialization
- **Level**: IC levels, management levels
- **Location**: Geographic pay adjustments
- **Company stage**: Startup vs. growth vs. public
- **Industry**: Tech vs. finance vs. healthcare

### Data Sources
- Use only the salary data the person gives. If there is none, say that there are no benchmarks to give, and where such figures can be found (salary surveys, job adverts, employer bodies). Never make up salary figures
- Always note data freshness and source limitations

## Output

Give percentile bands only when the person's own figures support them. Otherwise leave that table out, and explain how to set a band. Include location and company-stage context.

```markdown
## Compensation Analysis: [Role/Scope]

### Market Benchmarks (only from data given)
| Percentile | Base | Equity | Total Comp |
|------------|------|--------|------------|
| 25th | $[X] | $[X] | $[X] |
| 50th | $[X] | $[X] | $[X] |
| 75th | $[X] | $[X] | $[X] |
| 90th | $[X] | $[X] | $[X] |

**Sources:** [What the person gave]

### Band Analysis (if data provided)
| Role | Current Base | Band Min | Band Mid | Band Max | Position |
|----------|-------------|----------|----------|----------|----------|
| [Job title] | $[X] | $[X] | $[X] | $[X] | [Below/At/Above] |

### Recommendations
- [Specific compensation recommendations]
- [Equity considerations]
- [Retention risks if applicable]
```

## Tips

1. **Location matters** — Always specify location for benchmarking. Harare, Nairobi and London are very different.
2. **Total comp, not just base** — Include equity, bonus, and benefits for a complete picture.
3. **Keep data confidential** — Comp data is sensitive. Leave out names and ID numbers; job titles are enough.
