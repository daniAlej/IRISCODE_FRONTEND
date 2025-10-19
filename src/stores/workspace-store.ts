import { defineStore } from 'pinia';
import { OutputCodeBlock } from 'src/constants/CodeBlockDefinitions';
import {
  ECodeBlockLabels,
  ECodeBlockTypes,
  TCodeBlock,
  TVariable,
} from 'src/types/CustomTypes';

export const useWorkspaceStore = defineStore('workspaceStore', {
  state: () => ({
    currentFile: {
      codeBlockLine: -2,
      codeBlockGUID: '1f76083b-af27-5c95-89f9-f840bf038e5e',
      activeCodeBlock: false,
      codeBlockType: ECodeBlockTypes.FILE,
      parentCodeBlockType: ECodeBlockTypes.FILE,
      codeBlockLabel: ECodeBlockLabels.FILE,
      canHaveChilds: true,
      codeBlockInputs: '',
      codeBlockOutputs: [],
      codeBlockParams: [{ id: 0, label: 'file', value: 'x' }],
      hasFocus: false,
      codeBlockOutputActive: false,
      codeBlockChilds: [
        {
          codeBlockGUID: 'dcd950ec-500e-5950-afd7-6bcb43d52079',
          codeBlockInputs: '',
          codeBlockOutputs: [],
          codeBlockType: ECodeBlockTypes.ROOT,
          parentCodeBlockType: ECodeBlockTypes.FILE,
          activeCodeBlock: true,
          codeBlockLine: -1,
          codeBlockLabel: ECodeBlockLabels.ROOT,
          canHaveChilds: true,
          codeBlockParams: [{ id: 1, label: 'rootblock', value: 'x' }],
          hasFocus: false,
          codeBlockOutputActive: false,
          codeBlockChilds: [
            //new PrintCodeBlock -> FileName
            new OutputCodeBlock({
              parentCodeBlockType: ECodeBlockTypes.ROOT,
              hasFocus: true,
              outputCodeBlockParams: {
                variableNameParam: {
                  id: 3,
                  label: 'Variable',
                  value: 'MainFile',
                  paramDirection: 'input',
                },
                outputTypeParam: {
                  id: 4,
                  label: 'Output type',
                  value: 'text',
                  paramDirection: 'input',
                },
              },
            }),
          ] as TCodeBlock[],
        },
      ] as TCodeBlock[],
    } as TCodeBlock,
    currentFileVariables: [] as TVariable[],
    createCodeBlockEvent: false as boolean,
  }),

  getters: {
    getVariables: (state) => {
      return state.currentFileVariables;
    },
    getCurrentFile: (state) => {
      return state.currentFile;
    },
  },

  actions: {
    pushVariable(newVariable: TVariable) {
      let isDeclared = false;
      this.currentFileVariables.forEach((element) => {
        if (
          newVariable.variableGuid == element.variableGuid ||
          newVariable.variableName == element.variableName
        ) {
          isDeclared = true;
        }
      });

      if (isDeclared == false) {
        this.currentFileVariables.push(newVariable);
      }
      this.currentFileVariables.sort((a, b) => {
        if (a.variableDeclarationLine < b.variableDeclarationLine) {
          return -1;
        } else {
          return 0;
        }
      });
    },
    clearVariables(clearType: number) {
      switch (clearType) {
        case 1: //All
          this.currentFileVariables = [];
          break;
        case 2: //Non updated
          this.currentFileVariables = this.currentFileVariables.filter(
            (element) => element.variableUpdated
          );
      }
    },
    setCreateCodeBlockEvent(eventValue: boolean) {
      this.createCodeBlockEvent = eventValue;
    },
  },
});
