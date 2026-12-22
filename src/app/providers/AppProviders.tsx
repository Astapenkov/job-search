import { Provider } from "react-redux";
import { store } from "../store/store";
import { MantineProvider } from "@mantine/core";
import { resolver, theme } from "../theme/theme";
import type { ReactNode } from "react";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <>
      <Provider store={store}>
        <MantineProvider theme={theme} cssVariablesResolver={resolver}>
          {children}
        </MantineProvider>
      </Provider>
    </>
  );
}
