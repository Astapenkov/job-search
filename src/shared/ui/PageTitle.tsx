import { Box, Title, Text } from "@mantine/core";
import type { ToolBarProps } from "./PageTitle.type";

export function PageTitle({ barName, barInfo }: ToolBarProps) {
  return (
    <Box>
      <Title order={1}>{barName}</Title>
      <Text c="dimmed">{barInfo}</Text>
    </Box>
  );
}
