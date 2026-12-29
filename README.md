# Shamwari marketplace

Plugins that Shamwari has checked. A plugin adds skills, online tools (MCP servers), or both.

The list is one file, [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json), in an open format other AI apps can read. Each plugin is fixed to one exact version, so a change by its author does not reach people until that version is checked.

Shamwari does not read this list yet. In Claude Code, you can add it now:

```text
/plugin marketplace add shamwari-ai/marketplace
```

## Suggest a plugin

1. Put the plugin in a public GitHub repository, in the [Agent Plugins](https://vercel.com/kb/guide/agent-plugins) format.
2. Add an entry to the list, fixed to a full commit.
3. Run `node scripts/validate.mjs`, then open a pull request.

[How a plugin is checked](REVIEW.md) says what the reviewer looks for. Being listed means we checked that version. It does not mean the plugin is free of faults.

Licensed under [Apache 2.0](LICENSE). Each plugin has its own licence.
