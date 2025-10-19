import {
  TCustomSelectDataOption,
  EDataOptionsTypes,
} from 'src/types/CustomTypes';
import { v4 as uuidv4 } from 'uuid';

export const inputDataOptionsDefinition: TCustomSelectDataOption[] = [
  {
    dataGuid: uuidv4(),
    dataIndex: 1,
    dataViewLabel: 'VARIABLE_INPUT_VIEW_LABEL',
    dataSpeechLabel: 'VARIABLE_INPUT_SPEECH_LABEL',
    dataDescription: 'Entrada de variable',
    hasTranslate: true,
    active: false,
    dataOptionType: EDataOptionsTypes.VARIABLE_INPUT,
    tag: { type: EDataOptionsTypes.VARIABLE_INPUT },
  },
  {
    dataGuid: uuidv4(),
    dataIndex: 4,
    dataViewLabel: 'DATA_VALUE_INPUT_VIEW_LABEL',
    dataSpeechLabel: 'DATA_VALUE_INPUT_SPEECH_LABEL',
    dataDescription: 'Entrada numerica',
    hasTranslate: true,
    active: false,
    dataOptionType: EDataOptionsTypes.DATA_VALUE_INPUT,
    tag: { type: EDataOptionsTypes.DATA_VALUE_INPUT },
  },
  // {
  //   dataGuid: uuidv4(),
  //   dataIndex: 3,
  //   dataViewLabel: 'OPERATOR_INPUT_LABEL',
  //   dataDescription: 'Entrada de operador',
  //   active: false,
  //   dataOptionType: EDataOptionsTypes.OPERATOR_INPUT,
  //   tag: { type: EDataOptionsTypes.OPERATOR_INPUT },
  // },
];

export const getIfInputOptions = () => {
  return inputDataOptionsDefinition.filter(
    (option) =>
      option.dataOptionType === EDataOptionsTypes.NUMERIC_INPUT ||
      option.dataOptionType === EDataOptionsTypes.VARIABLE_INPUT
  );
};
