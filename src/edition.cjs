'use strict';

// ViperCue ships as the Coach edition: Mock practice, CV-based questions and
// the ASMA Feedbacker for interview workshops. The older live-answer mode stays
// in the source tree but is switched off here; the Coach edition never exposes
// it, never hides its window from screen capture and registers no hide shortcut.
const EDITION = 'coach';

function features(edition = EDITION) {
  const coach = edition === 'coach';
  return {
    edition,
    liveAnswers: !coach,
    contentProtection: !coach,
    hideShortcut: !coach
  };
}

module.exports = { EDITION, features };
