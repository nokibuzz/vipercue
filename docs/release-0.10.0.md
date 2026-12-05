## ViperCue 0.10.0: Coach edition

ViperCue is now a desktop interview coach for workshops, mentors and candidates.

- **Questions from a CV.** Paste a CV, pick a topic and an AI source (Codex CLI, Claude API or OpenAI API). Each question is anchored to one CV line and comes with an answer guide that never invents results. The behavior is defined in `src/skills/cv-question.md`.
- **Practice is the default workflow.** It offers the offline practice deck or CV questions. Feedbacker (ASMA) is unchanged.
- The app window shows normally in screen shares, and the global hide shortcut is gone.
- New unit tests cover the CV prompt, the JSON parser, the practice session and the edition settings.

Intel (`x64`) and Apple Silicon (`arm64`) builds are ad-hoc signed and **not notarized**. See the [macOS installation guide](https://github.com/nokibuzz/vipercue/blob/main/docs/macos-install.md).
