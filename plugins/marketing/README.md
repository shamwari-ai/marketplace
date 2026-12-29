# Marketing

Campaigns, content, emails, brand and search reviews, and results. Eight skills, adapted from Anthropic's marketing plugin.

- brand-review
- campaign-plan
- competitive-brief
- content-creation
- draft-content
- email-sequence
- performance-report
- seo-audit

## Where it comes from

Copied from the `marketing` plugin, version 1.2.0, in [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins/tree/cda82fc853026cda5cfac488ea6d931cf5c89859/marketing), Copyright Anthropic, [Apache 2.0](LICENSE). Anthropic did not make or check this version.

What Shamwari changed (each skill links to its original):

- Took out everything that needs another company's service, the command-line parts and the setup notes.
- Reworded skills that promised to find or look things up, so they work from what the person gives.
- Search review and competitor brief: no longer claim to open sites or look up rankings, and mark what was not checked. The keyword list is shorter.
- Campaign plan: cut the revenue-share budget method and the production times, and changed one example region.
- Performance report: cut the section of metric definitions and benchmark figures, which named no sources, and added a rule not to guess missing numbers.
- Email sequences: cut a table of expected rates, which named no sources.
- Content creation: its description now says it is a reference, so it does not compete with drafting content.
- Added `when` to each skill: the words in a question that make Shamwari use it by itself. `content-creation` has none, because it is a reference to pick by hand.
