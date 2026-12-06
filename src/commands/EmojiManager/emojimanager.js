import { createEmojiCommandData } from '../../utils/emojiManagerUi.js';
import { runEmojiDashboard } from '../../services/emojiManagerActions.js';

export default {
  data: createEmojiCommandData('emojimanager', 'Buka dashboard Emoji Manager interaktif'),
  async execute(interaction) {
    await runEmojiDashboard(interaction);
  },
};
