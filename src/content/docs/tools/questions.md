---
title: "Ask clarifying questions"
description: "Choose an interview depth, answer decisions, and send the answers to the session that should continue."
verified: "2026-12-29"
evidence: ["questions", "question-details", "example", "layout", "fix-review-start", "fix-askme-model", "conversation-activity", "codex-cards", "v160-release-notes", "v163-tools-menu"]
---

Answer a question directly in Chat when the agent asks. To gather several decisions before implementation, [start your own questionnaire](#before-you-begin).

## Answer a Codex question in Chat

In Firehose 1.6.0 and later, an interactive Codex session started from Firehose (via **New session**, **New worktree**, **Create session to fix**, or switching an existing chat to Codex) can show a question card when the connected Codex runtime supports it. For example, Codex might ask what a greeting should say when the name is blank.

1. Choose one option for each question. When **Type your answer...** appears, you can enter your own response instead.
2. Check every question. **Submit** stays disabled until every question has a nonempty answer.
3. Select **Submit** once (it changes to **Submitting...**) to return your answers to the current turn.

If submission fails (**Failed to submit requested input**), the card stays open so you can check your connection and select **Submit** again.

Codex can still ask questions in an ordinary chat message—if it does, reply in the message box as usual. Automated/API-started sessions and older Codex sessions stay on plain text replies; start a new interactive session on a compatible build to use question cards.

## Answer a Claude Code question in Chat

When Claude Code shows its **Review your answers** card after a questionnaire, review your choices and select **Submit answers** to send them or **Cancel** to stop. (Firehose 1.6.0 and later recognize this review card with or without Claude Code’s “Ready to submit your answers?” line.) For a question written as an ordinary message, type your reply in Chat.

## Before you begin

Use the following steps to start your own interview. Your answers become a message that tells the selected agent to continue the requested work.

Open the intended session and confirm its project and branch. Use a session where chat input is available. If you can only read old history or the session cannot accept input, start a new session in the intended workspace before requesting questions.

**Example starting state:** the original `greeting.mjs` is committed, inputs are strings, and blank strings return `Hello, !`. Use this optional step before the change guide. If you already added the fallback, choose a new decision instead of asking questions whose answers are now in the code.

## 1. Request a questionnaire

1. On the prompt bar above the message box, select **tools**, then **Ask me questions**. Or select the **Ask me** tab at the top of the session; before any questionnaire exists, it explains the feature and offers **Ask clarifying questions**.
2. In **Ask me clarifying questions**, enter the topic below.
3. Choose an **Interview depth**.
4. Optionally, under **Write the questions with**, choose a model. See [Choose which model writes the questions](#choose-which-model-writes-the-questions).
5. Select **Ask questions**.

<figure class="product-capture">
  <img src="/images/ui/tools-menu.png" width="760" height="549" loading="lazy" alt="The tools menu open above the message box. It lists Auto prompt, Smart review with an arrow for more options, Review branch, Make PR, Ask me questions, Investigate…, and Talk-back, each with a short explanation. The branch greeting-blank-names is below the message box.">
  <figcaption>The <strong>tools</strong> menu. What it lists depends on the session. <strong>Smart review</strong> appears only on a branch other than <code>main</code> or <code>master</code>. Sample project.</figcaption>
</figure>

```text
Improve greeting.mjs for empty and spaces-only strings.
Keep the input contract limited to strings.
Ask about fallback text and checks before editing.
After I submit answers, implement the agreed change and tests.
Do not commit or push.
```

If **ask me questions** shows a count, it opens the unfinished questionnaire instead of starting another. Only one questionnaire can be unfinished per worktree.

## 2. Choose how much to explore

| Interview depth | Requested questions | When it fits |
| --- | --- | --- |
| **Quick** | 3 | A small change with a few unresolved choices |
| **Standard** | 5 | Several related decisions |
| **Thorough** | 10 | Broad or ambiguous work with many consequences |

The agent is instructed to ask fewer if additional questions would be filler. Depth requests a question count; it does not change the model’s reasoning-effort setting or guarantee a response time.

For the greeting task, a short interview might cover fallback text, whitespace, and tests. A longer interview for an entire greeting screen might also cover localization, validation messages, and accessibility. These are illustrative scopes, not captured questionnaires or promises about the generated wording. Do not expand the small function task merely to fill ten questions.

### Choose which model writes the questions

**Write the questions with** starts on **This session's model**. You can choose another model, often a cheaper one, to write the questions. Claude Code sessions offer **Haiku**, **Sonnet**, and **Opus**; other providers offer the models in their own list. The choice does not appear when there is no other model to offer.

When you choose another model, a separate run writes the questions. It reads the code and your topic, but not this conversation, so put the context it needs in the topic. Your answers still go to this session. The note under the choices says whether that separate run is limited to reading or runs with this session's usual permissions, which depends on the provider.

## 3. Answer when it is your turn

Select the **Ask me** tab at the top of the session; it reads **Ask me (N)** when questions are waiting. **Queued** means the request is waiting behind the current turn. During generation, the panel says the agent is reading code and writing questions. **Your turn** indicates that answers are ready to complete. The panel also shows how many questions were requested and written.

Read each question and its option descriptions. Answer required questions; add text where the question offers a field. **Show captured context**, when present, displays the background saved with the request.

For example, a question could ask: “What should a blank name produce?” You might choose “Use guest” and add “Keep trimming nonblank strings; keep the inputs limited to strings.” This is a sample answer, not exact product-generated text.

## 4. Submit to the intended session

1. Check the selected session in the same worktree. Sessions sharing that worktree see the same unfinished questionnaire.
2. Confirm your answers and any remaining task constraints.
3. Select **Submit to** followed by the provider's name, such as **Submit to Claude Code** or **Submit to Codex**, when the set is ready and required answers are complete.

Submission tells the receiving agent to summarize its understanding and begin the requested work. There is no additional confirmation step in that instruction. If you only want a proposal, state that limited task in the original topic and your answers before submitting.

**Expected result:** after confirmed delivery, the questionnaire disappears. Open the receiving session’s conversation and look for `[Smart User Questions — answers]`. That message includes the original topic, captured background when available, questions, chosen options, and written answers.

In the example, check that the delivered answer includes `guest`, trimming, and the strings-only constraint. Then compare the agent’s continuation with those decisions. The message’s exact formatting includes question identifiers; you do not need to copy those identifiers to continue the task.

## If delivery or generation fails

A failed answer delivery leaves the questionnaire available. Read the error, confirm that the receiving session accepts input, and use [delivery troubleshooting](/troubleshooting/common-problems/#my-message-didnt-reach-the-agent) before retrying **Submit to** the provider.

**Failed** or **Cancelled** sets stay visible until you choose **Remove**. Removing a set deletes its questions and saved answers. Preserve information you still need first. If the set says **Expired**, its original session has changed; read the explanation rather than expecting the old request to continue.

For a small clarification, simply [send a chat message](/tools/chat/). After this example’s answers are delivered, use [the change guide’s checks](/guides/make-a-change/#2-check-the-behavior) to verify the work; do not send its implementation prompt again if the agent already began the same task.
