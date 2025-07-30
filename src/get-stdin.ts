import { createInterface } from "node:readline";

export const getStdin = async (): Promise<string> => {
  let input: string | null = null;
  for await (const line of createInterface({ input: process.stdin })) {
    input = line;
  }

  if (input === null) throw Error("this program needs standard input");

  return input;
};
