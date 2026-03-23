import { useState } from 'react';
import { useFetchCountries } from './hooks/useCountries';
import { useHolidays } from './hooks/useHolidays';

function App() {
	const { data: countries = [], isLoading, error } = useFetchCountries();
	const [selectedCountry, setSelectedCountry] = useState('NL');

	const { holidays, isLoadingHolidays, error: holidaysError } = useHolidays(selectedCountry);

	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		setSelectedCountry(e.target.value);
	};

	const getName = (names: { language: string; text: string }[]) => names.find(n => n.language === 'EN')?.text || names[0]?.text;

	return (
		<div className='bg-gray-800 text-white min-h-screen py-10 flex flex-col items-center justify-center gap-8'>
			<h1 className='text-4xl'>Public Holidays</h1>

			{/* Countries */}
			{isLoading && <p>Loading countries...</p>}
			{error && <p>Failed to load countries</p>}

			{!isLoading && !error && (
				<select value={selectedCountry} onChange={handleChange} className='border border-gray-400 rounded-xl p-4 cursor-pointer'>
					{countries.map((country: Country) => (
						<option key={country.isoCode} value={country.isoCode} className='bg-gray-800'>
							{getName(country.name)}
						</option>
					))}
				</select>
			)}

			{/* Holidays */}
			{isLoadingHolidays && <p>Loading holidays...</p>}
			{holidaysError && <p>Failed to load holidays</p>}

			{!isLoadingHolidays && !holidaysError && (
				<ul className='flex items-center flex-col gap-2 mt-4 text-center'>
					{holidays.map((holiday: Holiday) => (
						<li key={holiday.id} className='flex gap-4'>
							<span>{getName(holiday.name)}</span>
							<span>({holiday.startDate})</span>
							<span>({holiday.regionalScope})</span>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}

export default App;
