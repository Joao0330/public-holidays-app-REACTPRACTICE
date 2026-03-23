import { api } from '@/lib/axios';
import { useQuery } from '@tanstack/react-query';

const fetchCountries = async () => {
	const { data } = await api.get('/Countries');

	return data;
};

export const useFetchCountries = () => {
	return useQuery({
		queryKey: ['countries'],
		queryFn: fetchCountries,
		staleTime: Infinity,
		retry: 1,
		refetchOnWindowFocus: false,
	});
};
