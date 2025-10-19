/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  DeclareCodeBlock,
  IfCodeBlock,
} from 'src/constants/CodeBlockDefinitions';
import {
  TCodeBlock,
  ECodeBlockTypes,
  ECodeBlockLabels,
  TCodeBlockParams,
  EVariablesDataTypes,
} from 'src/types/CustomTypes';

// NONE
// FILE
// ROOT
// DECLARE
// INPUT
// OUTPUT
// IF
// ELSE
// ELSEIF
// CASE
// WHILE
// FOR
// COMMENT

import { v4 as uuidv4 } from 'uuid';

export function CodeBlockMapper(inputCodeBlock: TCodeBlock): string {
  //return inputCodeBlock.codeBlockGUID;
  let codeLine = '';

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.ROOT) {
    codeLine = '#' + inputCodeBlock.codeBlockGUID;
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.DECLARE) {
    console.log('inputCodeBlock.codeBlockParams[1].type');
    console.log(inputCodeBlock.codeBlockParams[1].type);
    if (inputCodeBlock.codeBlockParams[1].type == 'STRING') {
      codeLine =
        codeLine +
        inputCodeBlock.codeBlockParams[0].value +
        ' = "' +
        inputCodeBlock.codeBlockParams[2].value +
        '"';
    } else {
      codeLine =
        codeLine +
        inputCodeBlock.codeBlockParams[0].value +
        ' = ' +
        inputCodeBlock.codeBlockParams[2].value;
    }
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.INPUT) {
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.OUTPUT) {
    if (inputCodeBlock.codeBlockParams[0].value == 'text') {
      codeLine =
        'print("' +
        inputCodeBlock.codeBlockGUID +
        ' ' +
        inputCodeBlock.codeBlockParams[1].value +
        '")';
    } else {
      codeLine =
        'print("' +
        inputCodeBlock.codeBlockGUID +
        ' ", end=""),' +
        'print(' +
        inputCodeBlock.codeBlockParams[1].value +
        ')';
    }
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.IF) {
    // init.ifCodeBlockParams.variableName,
    //     init.ifCodeBlockParams.operator,
    //     init.ifCodeBlockParams.evaluate,

    codeLine =
      'if (' +
      inputCodeBlock.codeBlockParams[0].value +
      inputCodeBlock.codeBlockParams[1].value +
      inputCodeBlock.codeBlockParams[2].value +
      '):';
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.ELSE) {
    codeLine = 'else:';
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.ELSEIF) {
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.CASE) {
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.WHILE) {
    codeLine =
      'while (' +
      inputCodeBlock.codeBlockParams[0].value +
      inputCodeBlock.codeBlockParams[1].value +
      inputCodeBlock.codeBlockParams[2].value +
      '):';
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.OPERATE) {
    console.log('OPERATE1');
    console.log('OPERATE2');
    console.log('OPERATE3');
    console.log('OPERATE4');
    console.log('OPERATE5');
    codeLine =
      '' +
      inputCodeBlock.codeBlockParams[0].value +
      '=' +
      inputCodeBlock.codeBlockParams[1].value +
      inputCodeBlock.codeBlockParams[2].value +
      inputCodeBlock.codeBlockParams[3].value +
      '';
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.FOR) {
    codeLine =
      'for i in range(' +
      inputCodeBlock.codeBlockParams[0].value +
      ',' +
      inputCodeBlock.codeBlockParams[1].value +
      ',' +
      inputCodeBlock.codeBlockParams[2].value +
      '):';
  }

  if (inputCodeBlock.codeBlockType === ECodeBlockTypes.COMMENT) {
  }

  // if (inputCodeBlock.codeBlockParams) {
  //   inputCodeBlock.codeBlockParams.forEach((element) => {
  //     codeLine = codeLine + ' ';
  //   });
  // }
  // console.log('codeLine');
  // console.log(codeLine);
  return codeLine;
}
