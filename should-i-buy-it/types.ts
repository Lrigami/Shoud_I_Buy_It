export type RootStackParamList = {
  Question: undefined;
  Result: { resultId: string };
};

export type QuestionNode = {
  text: string;
  subtext?: string;
  options: { [key: string]: string }; // oui / non → "Qx" ou "Rx"
};

export type ResultNode = {
  name: string;
  text: string;
  type: string;
};