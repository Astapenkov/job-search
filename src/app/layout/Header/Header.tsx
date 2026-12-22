import { Box, Button, Group, Image, Text } from "@mantine/core";
import type { HeaderProps } from "./Header.type";

export function Header({
  company,
  logo,
  navItems,
  onNavChange,
  activeNavId,
  dot,
}: HeaderProps) {
  return (
    <Box
      component="header"
      pos="sticky"
      top={0}
      bg="white"
      h={60}
      px="lg"
      style={{
        zIndex: 100,
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        borderBottom: "1px solid var(--color-ultra-light)",
      }}
    >
      <Group gap="xs">
        <Image src={logo} w={30} h={30} alt={company} />
        <Text fw={600}>{company}</Text>
      </Group>
      <Group gap="lg">
        {navItems.map((item) => {
          const isActive = item.id === activeNavId;
          return (
            <Button
              key={item.id}
              variant="transparent"
              px={0}
              c={isActive ? "dark" : "dimmed"}
              leftSection={item.icon && <item.icon />}
              rightSection={
                <Box style={{ opacity: isActive ? 1 : 0 }}>{dot}</Box>
              }
              onClick={() => onNavChange(item.id)}
            >
              {item.label}
            </Button>
          );
        })}
      </Group>
      <Box />
    </Box>
  );
}
