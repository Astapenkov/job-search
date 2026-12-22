import { Box } from "@mantine/core";
import { CITY_FILTER_DATA } from "../../../shared/constants/constants";
import { LocationIcon } from "../../../shared/icon/LocationIcon";
import { PlusIcon } from "../../../shared/icon/PlusIcon";
import { CityFilter } from "../../../shared/ui/CityFilter";
import { SkillsFilter } from "../../../shared/ui/SkillsFilter";
import { useVacancyFilter } from "../hooks/useVacancyFilter";

export function FiltersSideBar() {
  const filters = useVacancyFilter();
  return (
    <Box
      pos="sticky"
      top={190}
      bg="var(--mantine-color-body)"
      style={{
        zIndex: 99,
        borderBottom: "1px solid var(--color-ultra-light)",
      }}
    >
      <SkillsFilter
        nameBlock="Ключевые навыки"
        placeholder="Навык"
        skills={filters.skills}
        onRemoveSkills={filters.handleRemoveSkill}
        onAddSkills={filters.handleAddSkill}
        setStateSkill={filters.setSkillInput}
        stateSkill={filters.skillInput}
        icon={<PlusIcon />}
      />
      <CityFilter
        placeholder="Все города"
        city={CITY_FILTER_DATA}
        leftSection={<LocationIcon />}
        onChange={filters.handleCityChange}
        value={filters.city || null}
      />
    </Box>
  );
}
