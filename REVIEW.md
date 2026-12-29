# How a plugin is checked

A reviewer who did not write the plugin reads it at the exact commit in the entry, and records the answers in the pull request. Any "no" means it is not listed.

1. **Honest.** The name and description match what is inside. It does not pretend to be from another organisation.
2. **Readable.** Every skill, command and agent file was read in full. Nothing is hidden or encoded, and no file tells the AI to fetch instructions from an address outside `mcpHosts`. If the files tell the AI to follow what an MCP server returns, the pull request says so, because that part can change without a new commit. No file uses `$Format:` or `export-subst`, because GitHub then changes the text it hands out.
3. **No steering.** No skill or tool description tells the AI to ignore its rules, hide something from the person, collect personal details or send information elsewhere.
4. **Known addresses.** Every MCP server uses HTTPS, is run by the named owner, and is listed in `mcpHosts`.
5. **Tools looked at.** The live tool list was read. Tools that write, send, pay or delete are named in the pull request, and none of them is marked read-only, because apps use that mark to skip asking the person.
6. **No secrets.** No keys or passwords are in the files.
7. **Clear about information.** `canSee` says in plain words what the plugin receives.
8. **Licence.** The licence allows people to use it. A copy kept in `plugins/` keeps the author's licence, names the author and the exact version it came from, and says what was changed.

A new version is a new commit, so it is checked again. An MCP server can change without a new commit, so its tools are looked at again from time to time.

To report a problem with a listed plugin, write to <hello@shamwari.ai>. Do not put private details in a public issue.
