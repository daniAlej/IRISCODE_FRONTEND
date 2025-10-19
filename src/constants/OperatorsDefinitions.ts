import { TOperator, EOperatorsTypes } from 'src/types/CustomTypes';

export const operatorsDefinition: TOperator[] = [
  {
    operatorId: 1,
    operatorType: EOperatorsTypes.ASSIGNMENT,
    operatorName: 'Assign',
    operatorViewLabel: 'ASSING_VIEW_LABEL',
    operatorSpeechLabel: 'ASSING_SPEECH_LABEL',
    operatorValue: '=',
    operatorHint: 'Asignar valor de la deracha hacia la izquierda',
  },
  {
    operatorId: 2,
    operatorType: EOperatorsTypes.LOGICAL,
    operatorName: 'and',
    operatorViewLabel: 'AND_VIEW_LABEL',
    operatorSpeechLabel: 'AND_SPEECH_LABEL',
    operatorValue: '&&',
    operatorHint: 'Devuelve verdadero si las dos condiciones son verdaderas',
  },
  {
    operatorId: 3,
    operatorType: EOperatorsTypes.LOGICAL,
    operatorName: 'or',
    operatorViewLabel: 'OR_VIEW_LABEL',
    operatorSpeechLabel: 'OR_SPEECH_LABEL',
    operatorValue: '||',
    operatorHint: 'Devuelve falso si las dos condiciones son falsas',
  },
  {
    operatorId: 4,
    operatorType: EOperatorsTypes.LOGICAL,
    operatorName: 'not',
    operatorViewLabel: 'NOT_VIEW_LABEL',
    operatorSpeechLabel: 'NOT_SPEECH_LABEL',
    operatorValue: '!',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 5,
    operatorType: EOperatorsTypes.ARITHMETIC,
    operatorName: 'Addition',
    operatorViewLabel: 'ADDITION_VIEW_LABEL',
    operatorSpeechLabel: 'ADDITION_SPEECH_LABEL',
    operatorValue: '+',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 6,
    operatorType: EOperatorsTypes.ARITHMETIC,
    operatorName: 'Subtraction',
    operatorViewLabel: 'SUBSTRACCION_VIEW_LABEL',
    operatorSpeechLabel: 'SUBSTRACCION_SPEECH_LABEL',
    operatorValue: '-',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 7,
    operatorType: EOperatorsTypes.ARITHMETIC,
    operatorName: 'Multiplication',
    operatorViewLabel: 'MULTIPLICATION_VIEW_LABEL',
    operatorSpeechLabel: 'MULTIPLICATION_SPEECH_LABEL',
    operatorValue: '*',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 8,
    operatorType: EOperatorsTypes.ARITHMETIC,
    operatorName: 'Division',
    operatorViewLabel: 'DIVISION_VIEW_LABEL',
    operatorSpeechLabel: 'DIVISION_SPEECH_LABEL',
    operatorValue: '/',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 9,
    operatorType: EOperatorsTypes.ARITHMETIC,
    operatorName: 'Modulus',
    operatorViewLabel: 'MODULUS_VIEW_LABEL',
    operatorSpeechLabel: 'MODULUS_SPEECH_LABEL',
    operatorValue: '%',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 10,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Greater than',
    operatorViewLabel: 'GREATER_THAN_VIEW_LABEL',
    operatorSpeechLabel: 'GREATER_THAN_SPEECH_LABEL',
    operatorValue: '>',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 11,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Less than',
    operatorViewLabel: 'LESS_THAN_VIEW_LABEL',
    operatorSpeechLabel: 'LESS_THAN_SPEECH_LABEL',
    operatorValue: '<',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 12,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Greater than equal to',
    operatorViewLabel: 'GREATER_THAN_EQUAL_TO_VIEW_LABEL',
    operatorSpeechLabel: 'GREATER_THAN_EQUAL_TO_SPEECH_LABEL',
    operatorValue: '>=',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 13,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Less than equal to',
    operatorViewLabel: 'LESS_THAN_EQUAL_TO_VIEW_LABEL',
    operatorSpeechLabel: 'LESS_THAN_EQUAL_TO_SPEECH_LABEL',
    operatorValue: '<=',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 14,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Equal to',
    operatorViewLabel: 'EQUAL_TO_VIEW_LABEL',
    operatorSpeechLabel: 'EQUAL_TO_SPEECH_LABEL',
    operatorValue: '==',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 15,
    operatorType: EOperatorsTypes.RELATIONAL,
    operatorName: 'Not equal to',
    operatorViewLabel: 'NOT_EQUAL_TO_VIEW_LABEL',
    operatorSpeechLabel: 'NOT_EQUAL_TO_SPEECH_LABEL',
    operatorValue: '!=',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 16,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise AND',
    operatorViewLabel: 'BITWISE_AND_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_AND_SPEECH_LABEL',
    operatorValue: '&',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 17,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise OR',
    operatorViewLabel: 'BITWISE_OR_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_OR_SPEECH_LABEL',
    operatorValue: '|',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 18,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise XOR (exclusive OR)',
    operatorViewLabel: 'BITWISE_XOR_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_XOR_SPEECH_LABEL',
    operatorValue: '^',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 19,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise NOT',
    operatorViewLabel: 'BITWISE_NOT_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_NOT_SPEECH_LABEL',
    operatorValue: '~',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 20,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise left shift',
    operatorViewLabel: 'BITWISE_LEFT_SHIFT_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_LEFT_SHIFT_SPEECH_LABEL',
    operatorValue: '<<',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
  {
    operatorId: 21,
    operatorType: EOperatorsTypes.BITWISE,
    operatorName: 'Bitwise right shift',
    operatorViewLabel: 'BITWISE_RIGHT_SHIFT_VIEW_LABEL',
    operatorSpeechLabel: 'BITWISE_RIGHT_SHIFT_SPEECH_LABEL',
    operatorValue: '>>',
    operatorHint: 'Devuelve el resultado contrario de la condicion',
  },
];

export const getAssignmentOperators = () => {
  return operatorsDefinition.filter(
    (operator) => operator.operatorType === EOperatorsTypes.ASSIGNMENT
  );
};

export const getLogicalOperators = () => {
  return operatorsDefinition.filter(
    (operator) => operator.operatorType === EOperatorsTypes.LOGICAL
  );
};

export const getArithmeticOperators = () => {
  return operatorsDefinition.filter(
    (operator) => operator.operatorType === EOperatorsTypes.ARITHMETIC
  );
};

export const getRelationalOperators = () => {
  return operatorsDefinition.filter(
    (operator) => operator.operatorType === EOperatorsTypes.RELATIONAL
  );
};

export const getBitwiseOperators = () => {
  return operatorsDefinition.filter(
    (operator) => operator.operatorType === EOperatorsTypes.BITWISE
  );
};
