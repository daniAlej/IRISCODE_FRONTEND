export enum ECodeBlockLabels {
  FILE = 'FILE_BLOCK_LABEL',
  ROOT = 'ROOT_BLOCK_LABEL',
  NONE = 'NONE_BLOCK_LABEL',
  DECLARE = 'DECLARE_BLOCK_LABEL',
  INPUT = 'INPUT_BLOCK_LABEL',
  OUTPUT = 'OUTPUT_BLOCK_LABEL',
  IF = 'IF_BLOCK_LABEL',
  ELSE = 'ELSE_BLOCK_LABEL',
  ELSEIF = 'ELSEIF_BLOCK_LABEL',
  CASE = 'CASE_BLOCK_LABEL',
  WHILE = 'WHILE_BLOCK_LABEL',
  FOR = 'FOR_BLOCK_LABEL',
  COMMENT = 'COMMENT_BLOCK_LABEL',
  OPERATE = 'OPERATE_BLOCK_LABEL',
  COMPARE = 'COMPARE_BLOCK_LABEL',
}

export enum EVariablesLabels {
  INT = 'INT_VARIABLE_LABEL',
  CHAR = 'CHAR_VARIABLE_LABEL',
  BOOLEAN = 'BOOLEAN_VARIABLE_LABEL',
  FLOAT = 'FLOAT_VARIABLE_LABEL',
  STRING = 'STRING_VARIABLE_LABEL',
}

export enum EVariablesDataTypes {
  INT = 1,
  CHAR = 2,
  BOOLEAN = 3,
  FLOAT = 4,
  STRING = 5,
}

export enum EFunctionsTypes {
  VOID = 0,
  INT = 1,
  CHAR = 2,
  BOOLEAN = 3,
  FLOAT = 4,
  STRING = 5,
}

export enum EOperatorsTypes {
  LOGICAL = 1,
  ARITHMETIC = 2,
  RELATIONAL = 3,
  BITWISE = 4,
  ASSIGNMENT = 5,
}

export enum ECodeBlockTypes {
  NONE = 0,
  FILE = -2,
  ROOT = -1,
  DECLARE = 1,
  INPUT = 2,
  OUTPUT = 3,
  OPERATE = 4,
  IF = 5,
  ELSE = 6,
  ELSEIF = 7,
  COMPARE = 8,
  CASE = 9,
  WHILE = 10,
  FOR = 11,
  COMMENT = 12,
}

export interface TCodeBlockParams {
  id: number;
  name?: string;
  label: string;
  speechLabel?: string;
  valueHasTranslation?: boolean;
  labelHasTranslation?: boolean;
  value?: number | string | boolean;
  paramDirection?: string;
  type?: EVariablesDataTypes | EOperatorsTypes | string; //TVariable|TOperator
}

// export interface TVariable {
//   id: number;
//   variableType: EVariablesTypes;
//   name: string;
// }

export interface TOutput {
  outputValue: string;
  outputGuid: string;
  outputActive: boolean;
}

export interface TCodeBlock {
  codeBlockLine: number;
  codeBlockGUID: string;
  activeCodeBlock: boolean;
  codeBlockType: ECodeBlockTypes;
  parentCodeBlockType: ECodeBlockTypes;
  codeBlockLabel: ECodeBlockLabels;
  canHaveChilds?: boolean;
  regionName?: string;
  codeBlockChilds: Array<TCodeBlock>;
  codeBlockParams: Array<TCodeBlockParams>;
  hasFocus: boolean;

  codeBlockInputs: string;
  codeBlockOutputs: TOutput[];

  codeBlockOutputActive?: boolean;
  //codeBlockLevel:number;

  //revisar el output como un parametro completo
  //add input y output como metadata util para el backend
  //introducir concepto de bloque padre

  //Introducir aridad aqui, lo que permite n parametros
}

export interface TOperatorCodeBlock {
  operatorCodeBlockId: number;
  operatorCodeBlockName: string;
  operatorCodeBlockSign: string;
  operatorCodeBlockType: EOperatorsTypes;
  operatorCodeBlockElements: TOperatorCodeBlock[];
  // operatorCodeBlockValue:
  //   | string
  //   | number
  //   | boolean
  //   | null
  //   | undefined
  //   | string[]
  //   | number[]
  //   | boolean[];
}

export interface TVariableCodeBlock {
  variableCodeBlockId: number;
  variableCodeBlockName: string;
  variableCodeBlockType: EVariablesDataTypes;
  variableCodeBlockValue:
    | string
    | number
    | boolean
    | null
    | undefined
    | string[]
    | number[]
    | boolean[];
}

// label
// variableDataType
// defaultValue

export enum EVariablesDataTypeLabels {
  INT = 'INT_LABEL',
  CHAR = 'CHAR_LABEL',
  BOOLEAN = 'BOOLEAN_LABEL',
  FLOAT = 'FLOAT_LABEL',
  STRING = 'STRING_LABEL',
}

export enum EVariablesDataTypeViewLabels {
  INT = 'INT_VIEW_LABEL',
  CHAR = 'CHAR_VIEW_LABEL',
  BOOLEAN = 'BOOLEAN_VIEW_LABEL',
  FLOAT = 'FLOAT_VIEW_LABEL',
  STRING = 'STRING_VIEW_LABEL',
}

export enum EVariablesDataTypeSpeechLabels {
  INT = 'INT_SPEECH_LABEL',
  CHAR = 'CHAR_SPEECH_LABEL',
  BOOLEAN = 'BOOLEAN_SPEECH_LABEL',
  FLOAT = 'FLOAT_SPEECH_LABEL',
  STRING = 'STRING_SPEECH_LABEL',
}

// export const EVariableDefaultValue = {
//   INT: 0 as number,
//   CHAR: 'A' as string,
//   BOOLEAN: false as boolean,
//   FLOAT: 0.0 as number,
//   STRING: '' as string,
// }

// export const EVariableTypeObject = {
//   INT: { dataType: 1, dataTypeLabel: 'INT', dataTypeDefaultValue: 0 },
//   CHAR: { dataType: 1, dataTypeLabel: 'INT', dataTypeDefaultValue: 0 },
//   BOOLEAN: { dataType: 1, dataTypeLabel: 'INT', dataTypeDefaultValue: 0 },
//   FLOAT: { dataType: 1, dataTypeLabel: 'INT', dataTypeDefaultValue: 0 },
//   STRING: { dataType: 1, dataTypeLabel: 'INT', dataTypeDefaultValue: 0 },
// } as const;

// export type EVariableTypes =
//   (typeof EVariableTypeObject)[keyof typeof EVariableTypeObject];

// export const EVariableDefaultValue = {
//   INT: 0 as number,
//   CHAR: 'A' as string,
//   BOOLEAN: false as boolean,
//   FLOAT: 0.0 as number,
//   STRING: '' as string,
// } as const;

// export type EVariableDefaultValueType =
//   (typeof EVariableDefaultValue)[keyof typeof EVariableDefaultValue];

export interface TVariable {
  variableGuid: string;
  variableId: number;
  variableDeclarationLine: number;
  variableName: string;
  variableDataType: EVariablesDataTypes;
  variableDataTypeLabel: EVariablesDataTypeLabels;
  //variableDefaultValue: EVariableDefaultValueType;
  variableValue:
    | string
    | number
    | boolean
    | null
    | undefined
    | string[]
    | number[]
    | boolean[];
  variableUpdated: boolean;
}

export interface TOperator {
  operatorId: number;
  operatorType: EOperatorsTypes;
  operatorName: string;
  operatorViewLabel: string;
  operatorSpeechLabel: string;
  operatorValue: string;
  operatorHint: string;
  operatorArity?: number; // or Rank, define cuantos parametros puede tener, casos not uno, casos and dos
}

// export enum ECodeBlockTypes {
//   NONE = 0,
//   FILE = -2,
//   ROOT = -1,
//   DECLARE = 1,
//   INPUT = 2,
//   OUTPUT = 3,
//   OPERATE = 4,
//   IF = 5,

export enum EDataOptionsTypes {
  NUMERIC_INPUT = 1,
  VARIABLE_INPUT = 2,
  OPERATOR_INPUT = 3,
  DATA_VALUE_INPUT = 4,
}

export interface TCustomSelectDataOption {
  dataGuid: string;
  dataIndex: number;
  dataViewLabel: string;
  dataSpeechLabel: string;
  dataDescription: string;
  hasTranslate: boolean;
  active: boolean;
  dataOptionType?: number;
  tag?: object;
}

export interface TInputOrVariableReturnValue {
  inputTypeOption: TCustomSelectDataOption | undefined;
  inputVariableOption: TVariable | undefined;
  inputTextOption: string | undefined;
}

export interface TExplorerCodeFile {
  id: string;
  fileUUID: string;
  filename: string;
  fileCreated: string;
  fileUpdated: string;
  fileFocused: boolean;
  fileUserOwnerUUID: string;
  fileContents: object;
}

export interface TUser {
  id: string;
  userName: string;
  userCompleteName: string;
  userPassword: string;
  userEmail: string;
  createdAt: string;
  updatedAt: string;
  userType: number;
  userState: string;
}
