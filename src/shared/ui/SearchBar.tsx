import { Button, Group, Input } from "@mantine/core";
import type { SearchBarProps } from "./SearchBar.type";

export function SearchBar({
  iconInput,
  placeholderInput,
  buttonDescription,
  onSearch,
  value,
  onChange,
}: SearchBarProps) {
  return (
    <Group
      component="form"
      gap="sm"
      wrap="nowrap"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch();
      }}
    >
      <Input
        w={400}
        size="md"
        radius="md"
        placeholder={placeholderInput}
        leftSection={iconInput}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value)}
      />
      <Button type="submit" size="md" radius="md">
        {buttonDescription}
      </Button>
    </Group>
  );
}
