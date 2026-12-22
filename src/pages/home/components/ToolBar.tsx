import { Box, Container, Group } from "@mantine/core";
import { PageTitle } from "../../../shared/ui/PageTitle";
import { SearchBar } from "../../../shared/ui/SearchBar";
import { SearchIcon } from "../../../shared/icon/SearchIcon";
import { useVacancyFilter } from "../hooks/useVacancyFilter";

export function ToolBar() {
  const { handleSearch, setInputValue, inputValue } = useVacancyFilter();
  return (
    <Box
      pos="sticky"
      top={60}
      py="lg"
      bg="var(--mantine-color-body)"
      style={{ zIndex: 99, borderBottom: "1px solid var(--color-ultra-light)" }}
    >
      <Container size={1000}>
        <Group justify="space-between" align="center">
          <PageTitle
            barName="Список вакансий"
            barInfo="по профессии Frontend-разработчик"
          />
          <SearchBar
            iconInput={<SearchIcon />}
            placeholderInput="Должность или название компании"
            buttonDescription="Найти"
            onSearch={handleSearch}
            onChange={setInputValue}
            value={inputValue}
          />
        </Group>
      </Container>
    </Box>
  );
}
