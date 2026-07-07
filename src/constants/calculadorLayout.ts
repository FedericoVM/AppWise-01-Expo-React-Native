export const COLORS = {
  backgroundColor: "#000000",

  btnLight: "#A5A5A5",
  btnDark: "#333333",
  btnOrange: "#FF9F0A",
  btnOrangeActive: "#FFD28A",
};

export type ButtonType = "dark" | "light" | "orange";

export interface CalculadoraButtonConfig {
  label: string;
  type: ButtonType;
  value: string;
}

export const BUTTONS_ROWS: CalculadoraButtonConfig[][] = [
  [
    { label: "<-", type: "light", value: "<-" },
    { label: "AC", type: "light", value: "AC" },
    { label: "%", type: "light", value: "%" },
    { label: "/", type: "orange", value: "/" },
  ],
  [
    { label: "7", type: "dark", value: "7" },
    { label: "8", type: "dark", value: "8" },
    { label: "9", type: "dark", value: "9" },
    { label: "x", type: "orange", value: "x" },
  ],
  [
    { label: "4", type: "dark", value: "4" },
    { label: "5", type: "dark", value: "5" },
    { label: "6", type: "dark", value: "6" },
    { label: "-", type: "orange", value: "-" },
  ],
  [
    { label: "1", type: "dark", value: "1" },
    { label: "2", type: "dark", value: "2" },
    { label: "3", type: "dark", value: "3" },
    { label: "+", type: "orange", value: "+" },
  ],
  [
    { label: "+/-", type: "dark", value: "+/-" },
    { label: "0", type: "dark", value: "0" },
    { label: ",", type: "dark", value: "," },
    { label: "=", type: "orange", value: "=" },
  ],
];
