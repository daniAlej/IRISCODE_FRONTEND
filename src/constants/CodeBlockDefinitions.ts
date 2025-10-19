import {
  TCodeBlock,
  ECodeBlockTypes,
  ECodeBlockLabels,
  TCodeBlockParams,
  TOutput,
} from 'src/types/CustomTypes';

import { v4 as uuidv4 } from 'uuid';

export abstract class CodeBlock implements TCodeBlock {
  codeBlockLine: number;
  codeBlockInputs: string;
  codeBlockOutputs: TOutput[];
  codeBlockGUID: string;
  activeCodeBlock: boolean;
  codeBlockType: ECodeBlockTypes;
  codeBlockLabel: ECodeBlockLabels;
  regionName?: string;
  canHaveChilds?: boolean;
  codeBlockChilds: TCodeBlock[];
  codeBlockParams: TCodeBlockParams[];
  parentCodeBlockType: ECodeBlockTypes;
  hasFocus: boolean;
  codeBlockOutputActive: boolean;

  constructor(init: {
    codeBlockInputs: string;
    codeBlockOutputs: TOutput[];
    codeBlockGUID: string;
    activeCodeBlock: boolean;
    codeBlockType: ECodeBlockTypes;
    codeBlockLabel: ECodeBlockLabels;
    parentCodeBlockType: ECodeBlockTypes;
    hasFocus: boolean;
    regionName?: string;
    codeBlockChilds: TCodeBlock[];
    codeBlockParams: TCodeBlockParams[];
  }) {
    this.codeBlockLabel = init.codeBlockLabel;
    this.codeBlockLine = 0;
    this.codeBlockGUID = init.codeBlockGUID;
    this.codeBlockInputs = init.codeBlockInputs;
    this.codeBlockOutputs = init.codeBlockOutputs;
    this.activeCodeBlock = init.activeCodeBlock;
    this.codeBlockType = init.codeBlockType;
    this.regionName = init.regionName;
    this.codeBlockChilds = init.codeBlockChilds;
    this.codeBlockParams = init.codeBlockParams;
    this.canHaveChilds = false;
    this.parentCodeBlockType = init.parentCodeBlockType;
    this.hasFocus = init.hasFocus;
    this.codeBlockOutputActive = false;
  }
}

export interface DeclareCodeBlockParams {
  variableNameParam: TCodeBlockParams;
  variableTypeParam: TCodeBlockParams;
  variableInitValueParam: TCodeBlockParams;
}

export class DeclareCodeBlock extends CodeBlock {
  declareCodeBlockParams: DeclareCodeBlockParams;

  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    declareCodeBlockParams: DeclareCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      codeBlockType: ECodeBlockTypes.DECLARE,
      codeBlockLabel: ECodeBlockLabels.DECLARE,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockChilds: [],
      codeBlockParams: [
        init.declareCodeBlockParams.variableNameParam,
        init.declareCodeBlockParams.variableTypeParam,
        init.declareCodeBlockParams.variableInitValueParam,
      ],
    });
    this.declareCodeBlockParams = init.declareCodeBlockParams;
    this.canHaveChilds = false;
  }
}

export interface InputCodeBlockParams {
  variableNameParam: TCodeBlockParams;
}

export class InputCodeBlock extends CodeBlock {
  inputCodeBlockParams: InputCodeBlockParams;
  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    inputCodeBlockParams: InputCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      codeBlockType: ECodeBlockTypes.INPUT,
      codeBlockLabel: ECodeBlockLabels.INPUT,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockChilds: [],
      codeBlockParams: [init.inputCodeBlockParams.variableNameParam],
    });
    this.inputCodeBlockParams = init.inputCodeBlockParams;
    this.canHaveChilds = false;
  }
}

export interface OutputCodeBlockParams {
  outputTypeParam: TCodeBlockParams;
  variableNameParam: TCodeBlockParams;
}

export class OutputCodeBlock extends CodeBlock {
  outputCodeBlockParams: OutputCodeBlockParams;
  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    outputCodeBlockParams: OutputCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      codeBlockType: ECodeBlockTypes.OUTPUT,
      codeBlockLabel: ECodeBlockLabels.OUTPUT,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockChilds: [],
      codeBlockParams: [
        init.outputCodeBlockParams.outputTypeParam,
        init.outputCodeBlockParams.variableNameParam,
      ],
    });
    this.outputCodeBlockParams = init.outputCodeBlockParams;
    this.canHaveChilds = false;
  }
}

export interface OperateCodeBlockParams {
  destinationVariableParam: TCodeBlockParams;
  sourceOneParam: TCodeBlockParams;
  operatorParam: TCodeBlockParams;
  sourceTwoParam: TCodeBlockParams;
}

export class OperateCodeBlock extends CodeBlock {
  operateCodeBlockParams: OperateCodeBlockParams;
  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    operateCodeBlockParams: OperateCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      codeBlockType: ECodeBlockTypes.OPERATE,
      codeBlockLabel: ECodeBlockLabels.OPERATE,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockChilds: [],
      codeBlockParams: [
        init.operateCodeBlockParams.destinationVariableParam,
        init.operateCodeBlockParams.sourceOneParam,
        init.operateCodeBlockParams.operatorParam,
        init.operateCodeBlockParams.sourceTwoParam,
      ],
    });
    this.operateCodeBlockParams = init.operateCodeBlockParams;
    this.canHaveChilds = false;
  }
}

export interface IfCodeBlockParams {
  variableNameParam: TCodeBlockParams;
  operatorParam: TCodeBlockParams;
  evaluateParam: TCodeBlockParams;
}

export class IfCodeBlock extends CodeBlock {
  ifCodeBlockParams: IfCodeBlockParams;

  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    ifCodeBlockParams: IfCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockType: ECodeBlockTypes.IF,
      codeBlockLabel: ECodeBlockLabels.IF,
      codeBlockChilds: [],
      codeBlockParams: [
        init.ifCodeBlockParams.variableNameParam,
        init.ifCodeBlockParams.operatorParam,
        init.ifCodeBlockParams.evaluateParam,
      ],
    });
    this.ifCodeBlockParams = init.ifCodeBlockParams;
    this.canHaveChilds = true;
  }
}

export interface ElseCodeBlockParams {
  coupledIfGUID: string;
}

export class ElseCodeBlock extends CodeBlock {
  elseCodeBlockParams: ElseCodeBlockParams;

  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    elseCodeBlockParams: ElseCodeBlockParams;
  }) {
    super({
      codeBlockGUID: init.elseCodeBlockParams.coupledIfGUID,
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockType: ECodeBlockTypes.ELSE,
      codeBlockLabel: ECodeBlockLabels.ELSE,
      codeBlockChilds: [],
      codeBlockParams: [],
    });
    this.elseCodeBlockParams = init.elseCodeBlockParams;
    this.canHaveChilds = true;
  }
}

export interface ForCodeBlockParams {
  variableNameParam: TCodeBlockParams;
  variableInitParam: TCodeBlockParams;
  operatorParam: TCodeBlockParams;
  conditionParam: TCodeBlockParams;
  incrementParam: TCodeBlockParams;
}

export class ForCodeBlock extends CodeBlock {
  forCodeBlockParams: ForCodeBlockParams;

  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    forCodeBlockParams: ForCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockType: ECodeBlockTypes.FOR,
      codeBlockLabel: ECodeBlockLabels.FOR,
      codeBlockChilds: [],
      codeBlockParams: [
        init.forCodeBlockParams.variableNameParam,
        init.forCodeBlockParams.variableInitParam,
        init.forCodeBlockParams.operatorParam,
        init.forCodeBlockParams.conditionParam,
        init.forCodeBlockParams.incrementParam,
      ],
    });
    this.forCodeBlockParams = init.forCodeBlockParams;
    this.canHaveChilds = true;
  }
}

export interface WhileCodeBlockParams {
  variableNameParam: TCodeBlockParams;
  operatorParam: TCodeBlockParams;
  conditionParam: TCodeBlockParams;
}

export class WhileCodeBlock extends CodeBlock {
  whileCodeBlockParams: WhileCodeBlockParams;

  constructor(init: {
    parentCodeBlockType: ECodeBlockTypes;
    regionName?: string;
    hasFocus?: boolean;
    whileCodeBlockParams: WhileCodeBlockParams;
  }) {
    super({
      codeBlockGUID: uuidv4(),
      codeBlockInputs: '',
      codeBlockOutputs: [],
      activeCodeBlock: false,
      parentCodeBlockType: init.parentCodeBlockType,
      hasFocus: init.hasFocus ? true : false,
      regionName: init.regionName,
      codeBlockType: ECodeBlockTypes.WHILE,
      codeBlockLabel: ECodeBlockLabels.WHILE,
      codeBlockChilds: [],
      codeBlockParams: [
        init.whileCodeBlockParams.variableNameParam,
        init.whileCodeBlockParams.operatorParam,
        init.whileCodeBlockParams.conditionParam,
      ],
    });
    this.whileCodeBlockParams = init.whileCodeBlockParams;
    this.canHaveChilds = true;
  }
}
