import { Button, Center, Loader, Text } from "@mantine/core";
import { VacanciesCard } from "./VacanciesCard";
import type { VacanciesListProps } from "./VacanciesList.type";

export function VacanciesList({
  vacancies,
  loading,
  error,
}: VacanciesListProps) {
  if (loading) {
    return (
      <Center mt={50}>
        <Loader />
      </Center>
    );
  } else if (error) {
    return (
      <Text ta="center" c="red">
        Произошла ошибка загрузки
      </Text>
    );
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
}
