import {
  ActionIcon,
  Card,
  Group,
  Input,
  Pill,
  Stack,
  Text,
} from "@mantine/core";
import type { SkillsFilterProps } from "../../../shared/type/type";

export function SkillsFilter({
  nameBlock,
  placeholder,
  skills,
  onRemoveSkills,
  onAddSkills,
  stateSkill,
  setStateSkill,
  icon,
}: SkillsFilterProps) {
  return (
    <Card mt={24} bg="white" radius={12} p="lg">
      <Stack gap="sm">
        <Text fw={600} fz={14}>
          {nameBlock}
        </Text>
        <Group
          gap="xs"
          wrap="nowrap"
          component="form"
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = stateSkill.trim();
            if (!trimmed) return;
            onAddSkills(trimmed);
            setStateSkill("");
          }}
        >
          <Input
            flex={1}
            radius="md"
            placeholder={placeholder}
            value={stateSkill}
            onChange={(e) => setStateSkill(e.currentTarget.value)}
          />
          <ActionIcon
            radius="md"
            size="input-sm"
            type="submit"
            bg="rgba(34, 139, 230, 1)"
          >
            {icon}
          </ActionIcon>
        </Group>
        <Pill.Group>
          {skills.map((skill) => (
            <Pill
              key={skill}
              withRemoveButton
              onRemove={() => onRemoveSkills(skill)}
            >
              {skill}
            </Pill>
          ))}
        </Pill.Group>
      </Stack>
    </Card>
  );
}
