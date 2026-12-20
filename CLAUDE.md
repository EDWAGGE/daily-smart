# Daily Smart

The full plan is in `Daily Smart build instructions for Claude Code.md`. Read it before building, and follow its build order.

## Who does what (automatic, the user never switches models)
- **Lessons, quizzes and `topics/topics.md`:** always hand these to the `lesson-writer` helper (`.claude/agents/lesson-writer.md`), which runs on Sonnet. This is the user's standing request to use that helper, so don't ask first. Don't write lesson content in the main session, and don't pass a `model` override when calling the helper.
- **Everything else** (app, WhatsApp bot, validator, fixes, setup help): do it in the main session, on the model the session is using.
- For more than 10 lessons, run the helper in groups of 10, one group after another, and run the validator after each group.

## No spoilers
Never show a lesson's title, topic or text in chat, and don't print lesson files or `topics/topics.md`. Report only counts, lesson numbers and whether the checks passed.

## Working with the user
- Explain each step in plain, simple words. The user is still learning to code.
- Stop and say so when an account, sign-in, phone verification or payment method is needed. Those steps are the user's.
- No paid services. Keep every token out of the code and out of GitHub.
