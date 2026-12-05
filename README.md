# ViperCue

**A desktop interview coach for workshops, mentors and candidates.** ViperCue is a macOS app for interview training. Candidates rehearse answers aloud. Mentors get questions built from a candidate's own CV. Facilitators get structured, evidence-based feedback during a workshop round. Speech recognition runs locally on the Mac.

Created by [@nokibuzz](https://github.com/nokibuzz), who runs HR, behavioral, situational and technical interview workshops and trains other mentors to run them.

![ViperCue icon: a powerful coiled viper](src/assets/vipercue-viper.png)

| Practice setup | Questions from a CV | ASMA workshop feedback |
| --- | --- | --- |
| ![Practice setup with deck and CV question sources](portfolio/images/01-setup.png) | ![A personalized practice question anchored to a CV line, with an answer guide](portfolio/images/10-cv-practice.png) | ![ASMA feedback based on a sample workshop transcript](portfolio/images/09-feedbacker-demo.png) |

All screenshots use synthetic CVs and dialogue.

## Three ways to train

### 1. Practice deck (offline, zero AI tokens)

A spoken mock interview. Pick a topic (HR, Java, React, Python, .NET, DevOps, front-end, data analytics, systems or a mixed deck) and click **Start Mock**. ViperCue asks a question from the [bilingual practice deck](src/data/mock-interview.md), transcribes the spoken answer and shows a prepared reference answer after **Show Answer**. Voice commands work in English and Serbian: “show answer”, “next question”, “repeat the question”.

### 2. Questions from a CV (AI)

Generic questions are easy to prepare for. Real interviewers ask about *your* projects. Choose **Practice → From my CV**, paste the CV as plain text, pick a topic and an AI source. Every question:

- is **anchored to one concrete line of the CV**, and the anchor is shown, so the candidate and mentor can see why it was asked;
- stays on the selected topic and does not repeat earlier questions in the session;
- comes with an **answer guide**: what a strong answer covers (situation, own action, trade-off, observable result). The guide never writes the candidate's answer and never invents results.

The behavior is defined in a plain-language skill, [`cv-question.md`](src/skills/cv-question.md). The CV is passed to the model as fenced, untrusted data, and the model returns strict JSON. The app validates that JSON before showing anything. A session has eight questions.

### 3. Feedbacker: ASMA recap for workshop facilitators

In a workshop, a facilitator asks a question, a candidate answers and two peer reviewers comment. The hard part is giving a short, fair, specific recap right after. Feedbacker captures the round and drafts that recap:

- The facilitator's microphone is transcribed separately and labeled as **questions and follow-ups**. Meeting audio from Meet or Teams follows the selected **Candidate**, **Reviewer 1** or **Reviewer 2** button. A single room microphone also works with manual speaker labels.
- **Generate ASMA** produces a 45–75 second spoken recap: **Assessment → Strength → Missing evidence → Actionable improvement**. It is grounded in the candidate's actual words and in the questions that were really asked ([ASMA skill](src/skills/asma-feedback.md)).
- The rules keep feedback fair. A missing detail is a gap in the answer, not proof the work never happened. The candidate is not penalized for something nobody asked. Peer comments are used for the strongest supported angle and are not merged wholesale.
- **Offline** gives an honest ASMA checklist with no AI call, instead of an invented assessment.

Mentors can use the same flow to train new facilitators: compare their recap with the ASMA draft, then discuss the differences.

## How it is built

| Area | Implementation |
| --- | --- |
| Desktop app | Electron, sandboxed renderer with context isolation, native builds for Intel (`x64`) and Apple Silicon (`arm64`) |
| Speech | Local [whisper.cpp](https://github.com/ggml-org/whisper.cpp) with the multilingual base model. Audio never leaves the Mac. |
| AI sources | Offline (no AI) · the user's own Codex CLI login · Claude API · OpenAI API, behind one interface. Keys stay in memory for the session only. |
| Prompting | Behavior lives in versioned Markdown skills (`src/skills/`). Transcripts and CVs are fenced as untrusted input. Structured output is parsed and validated. |
| Two audio sources | Facilitator microphone and meeting audio are transcribed in parallel and merged in spoken order |
| Analytics | Local JSON history: transcripts, recognition and generation time, model, token counts, plus a dashboard for practice and feedback rounds |
| Quality | `node --test` unit tests for the practice flow, CV question prompt and parser, ASMA prompt, providers and analytics. CI builds both architectures. |

## Install

Use **macOS 13 or newer**, **Node.js 22.12 or newer** and the Xcode Command Line Tools.

```bash
xcode-select --install
brew install cmake
git clone https://github.com/nokibuzz/vipercue.git
cd vipercue
npm install
npm run install:local
open "$HOME/Applications/ViperCue.app"
```

`install:local` builds speech recognition and the app for the current Mac, checks the architectures and installs into `~/Applications`. The first build downloads whisper.cpp and its model, which takes several minutes. To create a DMG and ZIP, run `npm run dist:mac`. Release builds are ad-hoc signed and **not notarized**, so macOS shows a Gatekeeper warning. See [macOS installation details](docs/macos-install.md).

For development, run `npm start`. Run the tests with `npm test`.

## First session

1. Choose **English** or **Srpski** for the interface and the spoken language. Feedbacker uses English workshop speech.
2. **Practice → Practice deck**: pick a topic, click **Start Mock** and answer aloud.
3. **Practice → From my CV**: paste the CV, pick a topic and an AI source, then start. Answer, reveal the guide, then go to the next question.
4. **Feedbacker**: choose system audio for a Meet or Teams workshop, leave facilitator microphone capture on, label the speaker for the meeting audio, then press **Generate ASMA** after the peer reviewers. **Next round** starts a fresh transcript.
5. Open **History & analytics** after a session to review answers, timings and token usage.

AI connections: [Codex CLI guide](docs/codex-connection.md) (uses the user's own ChatGPT login) · [Claude API guide](docs/claude-connection.md) (uses the user's own Anthropic Console key).

## Privacy

No API key, credential, CV or real workshop transcript is in this repository. Speech recognition is always local. An AI request is sent only when an AI source is selected, either to generate a CV question (it includes the pasted CV) or when **Generate ASMA** is pressed (it includes the round's transcript). Session history stays in the app's local data folder, so review it before sharing diagnostics. Ask candidates for consent before recording a workshop round or using their CV.

## Status

A working preview for macOS Intel and Apple Silicon, with unit tests and speech recognition smoke tests on both architectures. It is not notarized and needs wider device testing before a production claim. The package is `UNLICENSED`; choose a license before allowing reuse.
