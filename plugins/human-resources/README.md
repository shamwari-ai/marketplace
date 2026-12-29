# HR

Hiring, onboarding, reviews, pay and people reports. Nine skills, adapted from Anthropic's HR plugin.

- comp-analysis
- draft-offer
- interview-prep
- onboarding
- org-planning
- people-report
- performance-review
- policy-lookup
- recruiting-pipeline

## Where it comes from

Copied from the `human-resources` plugin, version 1.3.0, in [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins/tree/cda82fc853026cda5cfac488ea6d931cf5c89859/human-resources), Copyright Anthropic, [Apache 2.0](LICENSE). Anthropic did not make or check this version.

What Shamwari changed (each skill links to its original):

- Took out everything that needs another company's service, the command-line parts and the setup notes.
- Reworded skills that promised to find or look things up, so they work from what the person gives.
- Pay analysis: no made-up salary figures, market bands only from figures the person gives, job titles in place of names.
- People reports: asks the person to leave out names and ID numbers.
- Offer letters: other kinds of employment, and a reminder to check the country's labour law.
- Policies: benefits and examples no longer only fit the United States. Two example cities in pay analysis changed too.
- Performance reviews: the three kinds of review are listed in words in place of commands.
- Added `when` to each skill: the words in a question that make Shamwari use it by itself.
