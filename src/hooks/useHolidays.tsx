import { api } from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';

export const useHolidays = (country: string) => {
	const fetchHolidaysByCountry = async (): Promise<Holiday[]> => {
		const year = new Date().getFullYear();

		const { data } = await api.get(`PublicHolidays?countryIsoCode=${country}&validFrom=${year}-01-01&validTo=${year}-12-31&languageIsoCode=EN`);

		return data;
	};

	const {
		data: holidays = [],
		isLoading: isLoadingHolidays,
		error,
	} = useQuery({
		queryKey: ['holidays', country],
		queryFn: fetchHolidaysByCountry,
		enabled: !!country,
		refetchOnWindowFocus: false,
	});

	return { holidays, isLoadingHolidays, error };
};
