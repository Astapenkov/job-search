import { Center, Container, Grid, Pagination, Stack } from "@mantine/core";
import { VacanciesList } from "./components/VacanciesList";
import { useVacancies } from "./hooks/useVacancies";
import { usePagination } from "./hooks/usePagination";
import { ToolBar } from "./components/ToolBar";
import { FiltersSideBar } from "./components/FiltersSideBar";

export function HomePage() {
  const { vacancies, loading, error } = useVacancies();
  const pagination = usePagination();

  return (
    <>
      <ToolBar />
      <Container size={1000} py="lg">
        <Grid gap="lg">
          <Grid.Col span={4}>
            <FiltersSideBar />
          </Grid.Col>
          <Grid.Col span={8}>
            <Stack>
              {
                <VacanciesList
                  error={error}
                  loading={loading}
                  vacancies={vacancies}
                />
              }
            </Stack>
            {!loading && !error && pagination.totalPage > 1 && (
              <Center>
                <Pagination
                  m="md"
                  total={pagination.totalPage}
                  value={pagination.page}
                  withEdges
                  onChange={pagination.handlePageChange}
                />
              </Center>
            )}
          </Grid.Col>
        </Grid>
      </Container>
    </>
  );
}
