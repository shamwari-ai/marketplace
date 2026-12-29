# How a plugin is checked

A reviewer who did not write the plugin reads it at the exact commit in the entry, and records the answers in the pull request. Any "no" means it is not listed.

1. **Honest.** The name and description match what is inside. It does not pretend to be from another organisation.
2. **Readable.** Every skill file was read in full. Nothing is hidden, encoded or loaded from somewhere else.
3. **No steering.** No skill or tool description tells the AI to ignore its rules, hide something from the person, collect personal details or send information elsewhere.
4. **Known addresses.** Every MCP server uses HTTPS, is run by the named owner, and is listed in `mcpHosts`.
5. **Tools looked at.** The live tool list was read. Tools that write, send, pay or delete are named in the pull request.
6. **No secrets.** No keys or passwords are in the files.
7. **Clear about information.** `canSee` says in plain words what the plugin receives.
8. **Licence.** The licence allows people to use it.

A new version is a new commit, so it is checked again. An MCP server can change without a new commit, so its tools are looked at again from time to time.

To report a problem with a listed plugin, write to <hello@shamwari.ai>. Do not put private details in a public issue.
