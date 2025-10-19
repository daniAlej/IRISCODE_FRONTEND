import { defineStore } from 'pinia';

export interface TKeyCombinations {
  id: number;
  possibleCombinations: Array<string[]>;
  eventName: string;
  hasTranslation?: boolean;
  eventSpeechLabel?: string;
}

export const useKeyBoardHandlerStore = defineStore('keyboardStore', {
  state: () => ({
    excludePreventDefaultKeys: [
      ['F5'],
      ['F11'],
      ['F12'],
      ['space'],
      [' '],
      ['Home', 'Shift'],
      ['Home'],
      ['End', 'Shift'],
      ['End'],
      ['='],
      ['=', 'Shift'],
      ['+'],
      ['-'],
      ['*'],
      ['>'],
      ['<'],
      ['<', 'shift'],
      ['>', 'shift'],
      ['!'],
      ['!', 'shift'],
      ['a'],
      ['b'],
      ['c'],
      ['d'],
      ['e'],
      ['f'],
      ['g'],
      ['h'],
      ['i'],
      ['j'],
      ['k'],
      ['l'],
      ['m'],
      ['n'],
      ['o'],
      ['p'],
      ['q'],
      ['r'],
      ['s'],
      ['t'],
      ['u'],
      ['v'],
      ['w'],
      ['x'],
      ['y'],
      ['z'],
      ['0'],
      ['1'],
      ['2'],
      ['3'],
      ['4'],
      ['5'],
      ['6'],
      ['7'],
      ['8'],
      ['9'],
      ['control', 'r'],
      ['Backspace'],
      ['delete'],
      ['ArrowLeft'],
      ['ArrowRight'],
    ],
    pressedKeys: {} as { [key: string]: boolean },
    currentEvent: {
      id: 0,
      possibleCombinations: [],
      eventName: 'nullEvent',
      hasTranslation: false,
      eventSpeechLabel: 'nullEvent',
    } as TKeyCombinations,
    allowedEvents: [
      {
        id: 4,
        possibleCombinations: [['ArrowUp']],
        eventName: 'ArrowUp',
        hasTranslation: true,
        eventSpeechLabel: 'ARROWUP_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 5,
        possibleCombinations: [['ArrowDown']],
        eventName: 'ArrowDown',
        hasTranslation: true,
        eventSpeechLabel: 'ARROWDOWN_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 6,
        possibleCombinations: [['Tab']],
        eventName: 'Tab',
        hasTranslation: true,
        eventSpeechLabel: 'TAB_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 54,
        possibleCombinations: [['F2']],
        eventName: 'F2',
        hasTranslation: true,
        eventSpeechLabel: 'F2_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 7,
        possibleCombinations: [['Shift', 'Tab']],
        eventName: 'Shift+Tab',
        hasTranslation: true,
        eventSpeechLabel: 'SHIFT_TAB_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 8,
        possibleCombinations: [['Control', '0']],
        eventName: 'Command0',
        hasTranslation: true,
        eventSpeechLabel: 'SHIFT_TAB_KEBOYARD_EVENT_SPEECH_LABEL',
      },
      {
        id: 9,
        possibleCombinations: [['Control', '1']],
        eventName: 'Command1',
      },
      {
        id: 10,
        possibleCombinations: [['Control', '2']],
        eventName: 'Command2',
      },
      {
        id: 11,
        possibleCombinations: [['Control', '3']],
        eventName: 'Command3',
      },
      {
        id: 12,
        possibleCombinations: [['Control', '4']],
        eventName: 'Command4',
      },
      {
        id: 13,
        possibleCombinations: [['Control', '5']],
        eventName: 'Command5',
      },
      {
        id: 14,
        possibleCombinations: [['Control', '6']],
        eventName: 'Command6',
      },
      {
        id: 15,
        possibleCombinations: [['Control', '7']],
        eventName: 'Command7',
      },
      {
        id: 16,
        possibleCombinations: [['Control', '8']],
        eventName: 'Command8',
      },
      {
        id: 17,
        possibleCombinations: [['Control', '9']],
        eventName: 'Command9',
      },
      {
        id: 18,
        possibleCombinations: [['Control', '+']],
        eventName: 'Command10',
      },
      {
        id: 19,
        possibleCombinations: [['Delete']],
        eventName: 'Delete',
      },
      {
        id: 20,
        possibleCombinations: [['Escape']],
        eventName: 'Escape',
      },
      {
        id: 21,
        possibleCombinations: [['Enter']],
        eventName: 'Enter',
      },
      {
        id: 22,
        possibleCombinations: [['PageUp']],
        eventName: 'PageUp',
      },
      {
        id: 23,
        possibleCombinations: [['PageDown']],
        eventName: 'PageDown',
      },
      {
        id: 23,
        possibleCombinations: [['Home']],
        eventName: 'Home',
      },
      {
        id: 24,
        possibleCombinations: [['Control', 'Enter']],
        eventName: 'CurrentBlockEnterEvent',
      },
      {
        id: 25,
        possibleCombinations: [['Control', 'k']],
        eventName: 'Control+k',
      },
      {
        id: 26,
        possibleCombinations: [
          ['Control', 'Alt', 'A'],
          ['Control', 'AltGraph', 'A'],
        ],
        eventName: 'Ctrl + Alt + A',
      },
      {
        id: 27,
        possibleCombinations: [
          ['Control', 'AltGraph', 'B'],
          ['Control', 'Alt', 'B'],
        ],
        eventName: 'Ctrl + Alt + B',
      },
      {
        id: 28,
        possibleCombinations: [
          ['Control', 'AltGraph', 'C'],
          ['Control', 'Alt', 'C'],
        ],
        eventName: 'Ctrl + Alt + C',
      },
      {
        id: 29,
        possibleCombinations: [
          ['Control', 'AltGraph', 'D'],
          ['Control', 'Alt', 'D'],
        ],
        eventName: 'Ctrl + Alt + D',
      },
      {
        id: 30,
        possibleCombinations: [
          ['Control', 'AltGraph', 'E'],
          ['Control', 'Alt', 'E'],
        ],
        eventName: 'Ctrl + Alt + E',
      },
      {
        id: 31,
        possibleCombinations: [
          ['Control', 'AltGraph', 'F'],
          ['Control', 'Alt', 'F'],
        ],
        eventName: 'Ctrl + Alt + F',
      },
      {
        id: 32,
        possibleCombinations: [
          ['Control', 'AltGraph', 'G'],
          ['Control', 'Alt', 'G'],
        ],
        eventName: 'Ctrl + Alt + G',
      },
      {
        id: 33,
        possibleCombinations: [
          ['Control', 'AltGraph', 'H'],
          ['Control', 'Alt', 'H'],
        ],
        eventName: 'Ctrl + Alt + H',
      },
      {
        id: 33,
        possibleCombinations: [
          ['Control', 'AltGraph', 'I'],
          ['Control', 'Alt', 'I'],
        ],
        eventName: 'Ctrl + Alt + I',
      },
      {
        id: 34,
        possibleCombinations: [['F4'], ,],
        eventName: 'F4Event',
      },
    ] as Array<TKeyCombinations>,

    isPaused: false, // <-- NUEVO
  }),

  getters: {
    // doubleCount(state) {
    //   return state.currentKey + ' 2';
    // },
  },

  actions: {
    // increment() {
    //   this.currentKey += ' 1';
    // },
    resetCurrentEvent() {
      this.currentEvent = {
        id: 0,
        possibleCombinations: [],
        eventName: 'nullEvent',
      };
    },
    handleKeyDown(event: KeyboardEvent) {
      // NUEVO: salir si está pausado (no prevenimos el default)
    if (this.isPaused) return
      this.pressedKeys[event.key.toUpperCase()] = true;

      console.log('this.pressedKeys');
      console.log(this.pressedKeys);

      //FIXME: Start arreglar el prevent para que prevenga combinaciones pero no teclas
      // const isPrevent = this.excludePreventDefaultKeys.some(
      //   (excludedKey) => excludedKey == event.key
      // );

      const excludedEvent = this.excludePreventDefaultKeys.find((opcion) => {
        const pressedKeysArray = Object.keys(this.pressedKeys).filter(
          (key) => this.pressedKeys[key]
        );

        const sortedPressedKeysArray = pressedKeysArray.sort();

        // console.log('sortedPressedKeysArray');
        // console.log(sortedPressedKeysArray);

        // console.log('opcion-------------');
        // console.log(opcion);

        const upperOption = opcion.map((e) => e.toUpperCase());

        // console.log('upperOption-------------');
        // console.log(upperOption);
        const sortedExcludedKeysArray = upperOption.sort();

        // console.log('sortedExcludedKeysArray');
        // console.log(sortedExcludedKeysArray);

        // console.log('JSON.stringify(sortedPressedKeysArray)');
        // console.log(JSON.stringify(sortedPressedKeysArray));
        // console.log('JSON.stringify(sortedExcludedKeysArray)');
        // console.log(JSON.stringify(sortedExcludedKeysArray));

        return (
          JSON.stringify(sortedExcludedKeysArray) ===
          JSON.stringify(sortedPressedKeysArray)
        );
      });

      // console.log('excludedEvent');
      // console.log(excludedEvent);

      if (!excludedEvent) {
        event.preventDefault(); // Prevenir el comportamiento predeterminado para otras teclas
      }

      //FIXME: END arreglar el prevent para que prevenga combinaciones pero no teclas

      //this.currentKey = keyValue;

      // ! Aqui se muestra directamente todos los eventos de teclado
      // console.log('pressedKeys');
      // console.log(this.pressedKeys);

      const pressedEvent = this.allowedEvents.find((opcion) => {
        //console.log('--------------------------------------');
        const pressedKeysArray = Object.keys(this.pressedKeys).filter(
          (key) => this.pressedKeys[key]
        );
        const isCombinationPresent = opcion.possibleCombinations.some(
          (combination) => {
            // console.log('pressedKeysArray');
            // console.log(pressedKeysArray);
            // console.log('==combination');
            // console.log(combination);

            const combinationArray = Object.values(combination).map((key) =>
              key.toUpperCase()
            );

            const sortedCombinationArray = combinationArray.sort();

            const sortedPressedKeysArray = pressedKeysArray.sort();

            // console.log('combinationArray');
            // console.log(combinationArray);

            // console.warn('JSON.stringify(sortedCombinationArray)');
            // console.warn(JSON.stringify(sortedCombinationArray));
            // console.error('JSON.stringify(sortedPressedKeysArray)');
            // console.error(JSON.stringify(sortedPressedKeysArray));
            return (
              JSON.stringify(sortedCombinationArray) ===
              JSON.stringify(sortedPressedKeysArray)
            );
          }
        );

        return isCombinationPresent;
      });

      if (pressedEvent) {
        // ? comentar y descomentar aquí para ver la combinación presionada
        // console.log('this.pressedKeys');
        // console.log(this.pressedKeys);
        // console.log({ ...pressedEvent });
        this.currentEvent = pressedEvent;
      } else {
        this.currentEvent = {
          id: 0,
          possibleCombinations: [],
          eventName: 'nullEvent',
        };
      }

      //return pressedEvent;
    },
    handleKeyUp(event: KeyboardEvent) {

       if (this.isPaused) return
      console.log(event.key);
      //delete this.pressedKeys[event.key.toUpperCase()]; // FIXME: arreglar el hecho de que se quedan en true teclas que no deberian
      this.pressedKeys = {};
      this.resetCurrentEvent();
    },

    pause(on: boolean) {
    this.isPaused = on
    // Limpia estado para evitar "teclas pegadas"
    this.pressedKeys = {}
    this.resetCurrentEvent()
  },
  },
});
