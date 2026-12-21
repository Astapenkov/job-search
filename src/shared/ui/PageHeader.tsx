import { Box, Title, Text } from "@mantine/core";
import type { PageHeaderProps } from "../type/type";

export function PageHeader({ headerName, pageInfo }: PageHeaderProps) {
  return (
    <Box>
      <Title order={1}>{headerName}</Title>
      <Text c="dimmed">{pageInfo}</Text>
    </Box>
  );
}
