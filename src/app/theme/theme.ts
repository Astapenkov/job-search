import { createTheme, type CSSVariablesResolver } from "@mantine/core";

export const theme = createTheme({
  fontFamily: "Open Sans, sans-serif",
  primaryColor: "indigo",
  primaryShade: 7,
  white: "#FFFFFF",
  black: "#0F0F10",
  other: {
    dark_primary: "#364FC7",
    gray: "rgba(15, 15, 16, 0.5)",
    light_gray: "rgba(15, 15, 16, 0.3)",
    pre_light: "rgba(15, 15, 16, 0.2)",
    ultra_light: "rgba(15, 15, 16, 0.1)",
    background: "#F6F6F7",
  },
});

export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {
    "--color-pre-light": theme.other.pre_light,
    "--color-ultra-light": theme.other.ultra_light,
    "--color-dark-primary": theme.other.dark_primary,
  },
  light: {
    "--mantine-color-body": theme.other.background,
    "--mantine-color-text": theme.black,
    "--mantine-color-dimmed": theme.other.gray,
    "--mantine-color-placeholder": theme.other.light_gray,
  },
  dark: {},
});
