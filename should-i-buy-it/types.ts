export type RootStackParamList = {
  Question: undefined;
  Result: { resultId: string };
};

export type QuestionNode = {
  text: string;
  subtext?: string;
  options: { [key: string]: string };
};

export type ResultNode = {
  name: string;
  text: string;
  type: string;
};