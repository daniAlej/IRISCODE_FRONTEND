import { defineStore } from 'pinia';
import { TCodeBlock } from 'src/types/CustomTypes';

import { CodeBlockCastUtil } from 'src/utils/CastCodeBlocksUtil';

interface wsSynthObj {
  utteranceObj: SpeechSynthesisUtterance;
  synthObj: SpeechSynthesis;
}

function configure(): wsSynthObj {
  const wsSynthObj = {
    utteranceObj: new SpeechSynthesisUtterance(),
    synthObj: window.speechSynthesis,
  } as wsSynthObj;

  wsSynthObj.utteranceObj.lang = 'es-ES';
  wsSynthObj.utteranceObj.rate = 2;
  wsSynthObj.utteranceObj.pitch = 1;
  wsSynthObj.utteranceObj.volume = 1;

  wsSynthObj.utteranceObj.onmark = function (event) {
    alert('Finished in ' + event.elapsedTime + ' seconds.');
  };

  wsSynthObj.utteranceObj.addEventListener('mark', (event) => {
    console.log('loooooooogs');
    console.log(`A mark was reached: ${event.name}`);
  });

  // wsSynthObj.utteranceObj.addEventListener('boundary', (event) => {
  //   if (event.charIndex == 425) {
  //     wsSynthObj.synthObj.pause();

  //     const audio = new Audio(
  //       'https://samples-files.com/samples/Audio/mp3/sample-file-4.mp3'
  //     );
  //     audio.addEventListener('ended', () => {
  //       console.log('La reproducción del audio ha terminado.');
  //       wsSynthObj.synthObj.resume();
  //     });
  //     audio.play();
  //   }
  //   console.log(
  //     `${event.name} boundary reached after ${event.elapsedTime} seconds charAt ${event.charIndex}`
  //   );
  // });

  return wsSynthObj;
}

export const useWebSpeechApiStore = defineStore('webSpeechApi', {
  state: () => ({
    stateWsObject: configure(),
    //synthesizer: window.speechSynthesis,
    //utterance: new SpeechSynthesisUtterance(),
    speechQueue: [] as string[],
  }),
  getters: {
    getSynthesizer: (state) => state,
  },
  actions: {
    speak(inputText: string) {
      this.stateWsObject.synthObj.cancel();
      this.stateWsObject.utteranceObj.text = inputText;
      this.stateWsObject.synthObj.speak(this.stateWsObject.utteranceObj);
    },
    pause() {
      this.stateWsObject.synthObj.pause();
    },
    synthesizeCodeBlock(inputBlock: TCodeBlock) {
      //console.error('sdaasd');
      const speechString = CodeBlockCastUtil(inputBlock);

      this.speak(speechString);
    },
    cancel() {
    window.speechSynthesis.cancel()
  }
  },
});
