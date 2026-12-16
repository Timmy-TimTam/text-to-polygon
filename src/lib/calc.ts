import { readable } from "svelte/store";

const counter = (() => {
  let count = 1;
  return () => (count++).toString();
})();
export const defaultExpressions = [
  {
    type: "folder",
    id: "font-data",
    title: "Font data (keep closed to reduce lag)",
    collapsed: true,
  },
  {
    type: "expression",
    id: "points",
    folderId: "font-data",
    latex: "p_{ts}\\left(c\\right)=\\left\\{\\right\\}",
    pointSize: "3",
    color: Desmos.Colors.RED,
  },
  {
    type: "expression",
    id: "advance",
    folderId: "font-data",
    latex: "a_{dvance}\\left(c\\right)=\\left\\{\\right\\}",
    color: Desmos.Colors.BLUE,
  },
  {
    type: "expression",
    id: "count",
    latex: "0",
    color: Desmos.Colors.BLUE,
  },
];

export function setExpressions(
  calc: Desmos.Calculator,
  list: Record<string, unknown>[],
) {
  calc.setState({
    ...(calc.getState() as object),
    expressions: { list },
  });
}

export function toLatex(x: number): string {
  if (Number.isNaN(x)) return "0\\infty";
  if (x === Infinity) return "\\infty";
  if (x === -Infinity) return "-\\infty";
  let arr = x.toString().split("e", 2);
  if (arr.length === 1) return arr[0] as string;
  let [base, exp] = arr as [string, string];
  return `${base}\\cdot10^{${exp.slice(+exp.startsWith("+"))}}`;
}

export function numberToLatex(
  strings: TemplateStringsArray,
  ...values: number[]
) {
  return String.raw({ raw: strings }, ...values.map(toLatex));
}
