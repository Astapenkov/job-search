import { Card, Group, Stack, Title, Text, Badge } from "@mantine/core";
import type { VacanciesCardProps } from "../../../shared/type/type";
import { WORK_SCHEDULE } from "../../../shared/constants/constants";

export function VacanciesCard({
  title,
  salary,
  experience,
  companyName,
  workSchedule,
  city,
  viewButton,
}: VacanciesCardProps) {
  const key = workSchedule.toLowerCase() as keyof typeof WORK_SCHEDULE;
  const schedule = WORK_SCHEDULE[key];
  return (
    <Card bg="white" p="lg" radius={12}>
      <Stack gap="md">
        <Title order={3} fz={20} fw={600} c="var(--color-dark-primary)">
          {title}
        </Title>
        <Group gap="md">
          <Text fz={16}>{salary}</Text>
          <Text fz={14} c="dimmed">
            {experience}
          </Text>
        </Group>
        <Stack>
          <Text c="dimmed" fz={14}>
            {companyName}
          </Text>
          <Badge
            radius="xs"
            size="xs"
            w="fit-content"
            bg={schedule?.bg}
            c={schedule?.c}
          >
            {schedule?.label}
          </Badge>
          <Text fz={16}>{city}</Text>
        </Stack>
        {viewButton}
      </Stack>
    </Card>
  );
}
