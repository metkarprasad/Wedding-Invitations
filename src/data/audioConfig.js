import songAudio from '../assets/song.mpeg';

/**
 * Centralized Marathi Wedding Background Music Registry
 * -----------------------------------------------------
 * Place audio files in `src/assets/` and import them above,
 * or place `.mp3` / `.wav` files in `public/audio/` and reference `/audio/filename.mp3`.
 * Note: Web page links (such as JioSaavn/YouTube URLs) cannot be played directly by HTML5 <audio>.
 */

export const templateAudioConfig = {
  royal: {
    src: songAudio,
    title: 'मंगल विवाह गीत',
    description: 'शाही मराठी विवाह पार्श्वसंगीत',
  },
  minimal: {
    src: songAudio,
    title: 'मंगल विवाह गीत',
    description: 'आधुनिक अभिजात विवाह पार्श्वसंगीत',
  },
  romantic: {
    src: songAudio,
    title: 'मंगल विवाह गीत',
    description: 'रोमँटिक मराठी विवाह पार्श्वसंगीत',
  },
  heritage: {
    src: songAudio,
    title: 'मंगल सनई व चौघडा',
    description: 'अस्सल पारंपारिक मराठमोळे विवाह वाद्यसंगीत',
  },
  destination: {
    src: songAudio,
    title: 'मृदू बासरी व संतूर',
    description: 'संध्याकाळचा राग भूपाली वाद्यसंगीत',
  },
};
