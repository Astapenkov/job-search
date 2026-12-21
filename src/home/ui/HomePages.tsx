import {
  Box,
  Button,
  Center,
  Container,
  Grid,
  Group,
  Loader,
  Pagination,
  Stack,
  Text,
} from "@mantine/core";
import { PageHeader } from "../../shared/ui/PageHeader";
import { SearchBar } from "../../shared/ui/SearchBar";
import { SearchIcon } from "../../shared/icon/SearchIcon";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  addSkill,
  fetchVacancies,
  removeSkill,
  setCity,
  setPage,
  setSearch,
} from "../../entities/vacancy/model/vacanciesSlice";
import { useEffect, useState } from "react";
import { VacanciesCard } from "../../entities/vacancy/ui/VacanciesCard";
import { CityFilter } from "../../entities/vacancy/ui/CityFilter";
import { CITY_FILTER_DATA } from "../../shared/constants/constants";
import { LocationIcon } from "../../shared/icon/LocationIcon";
import { SkillsFilter } from "../../entities/vacancy/ui/SkillsFilter";
import { PlusIcon } from "../../shared/icon/PlusIcon";

export function HomePages() {
  const dispatch = useAppDispatch();
  const { vacancies, page, totalPage } = useAppSelector(
    (state) => state.vacancies,
  );
  const { loading, error, search, skills, city } = useAppSelector(
    (state) => state.vacancies,
  );
  const [inputValue, setInputValue] = useState(search);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    dispatch(fetchVacancies({ search, city, skills, page }));
  }, [dispatch, search, city, skills, page]);

  const renderingSelection = () => {
    if (loading) {
      return <Loader />;
    } else if (error) {
      return <Text c="red">Произошла ошибка загрузки</Text>;
    } else {
      return vacancies.map((v) => (
        <VacanciesCard
          key={v.id}
          city={v.city}
          companyName={v.company_name}
          experience={v.experience}
          salary={`${v.salary} ₽`}
          title={v.name}
          workSchedule={v.space}
          viewButton={
            <Button w="fit-content" radius="sm" bg="black">
              {"Смотреть вакансию"}
            </Button>
          }
        />
      ));
    }
  };

  return (
    <>
      <Box
        py="lg"
        style={{ borderBottom: "1px solid var(--color-ultra-light)" }}
      >
        <Container size={1000}>
          <Group justify="space-between" align="center">
            <PageHeader
              headerName="Список вакансий"
              pageInfo="по профессии Frontend-разработчик"
            />
            <SearchBar
              iconInput={<SearchIcon />}
              placeholderInput="Должность или название компании"
              buttonDescription="Найти"
              onSearch={() => dispatch(setSearch(inputValue))}
              onChange={setInputValue}
              value={inputValue}
            />
          </Group>
        </Container>
      </Box>
      <Container size={1000} py="lg">
        <Grid gap="lg">
          <Grid.Col span={4}>
            <SkillsFilter
              nameBlock="Ключевые навыки"
              placeholder="Навык"
              skills={skills}
              onRemoveSkills={(skill) => dispatch(removeSkill(skill))}
              onAddSkills={(skill) => dispatch(addSkill(skill))}
              setStateSkill={setSkillInput}
              stateSkill={skillInput}
              icon={<PlusIcon />}
            />
            <CityFilter
              placeholder="Все города"
              city={CITY_FILTER_DATA}
              leftSection={<LocationIcon />}
              onChange={(val) => dispatch(setCity(val ?? ""))}
              value={city || null}
            />
          </Grid.Col>
          <Grid.Col span={8}>
            <Stack>{renderingSelection()}</Stack>
            <Center>
              <Pagination
                m="md"
                total={totalPage}
                value={page}
                withEdges
                onChange={(newPage) => {
                  dispatch(setPage(newPage));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            </Center>
          </Grid.Col>
        </Grid>
      </Container>
    </>
  );
}
