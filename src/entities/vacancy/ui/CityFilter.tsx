import { Card, Select } from "@mantine/core";
import type { CityFilterProps } from "../../../shared/type/type";

export function CityFilter({
  placeholder,
  leftSection,
  city,
  value,
  onChange,
}: CityFilterProps) {
  return (
    <Card mt={24} bg="white" radius={12}>
      <Select
        placeholder={placeholder}
        data={city}
        leftSection={leftSection}
        clearable
        value={value}
        onChange={onChange}
      />
    </Card>
  );
}
