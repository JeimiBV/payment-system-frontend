import { ToWords } from "to-words";

const converters: Record<string, ToWords> = {
  es: new ToWords({
    localeCode: "es-ES",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: true,
      currencyOptions: {
        plural: "bolivianos",
        singular: "boliviano",
        name: "",
        symbol: "",
        fractionalUnit: {
          name: "",
          plural: "",
          singular: undefined,
          symbol: ""
        }
      },
    },
  }),
  en: new ToWords({
    localeCode: "en-US",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: true,
      currencyOptions: {
        plural: "dollars",
        singular: "dollar",
        name: "",
        symbol: "",
        fractionalUnit: {
          name: "",
          plural: "",
          singular: undefined,
          symbol: ""
        }
      },
    },
  }),
};

export const formatAmountLiteral = (
  amount: number,
  lang: "es" | "en" = "es"
): string => {
  const converter = converters[lang];
  return converter.convert(amount) ?? "";
};
