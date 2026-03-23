type LocalizedName = {
	language: string; // e.g. "EN"
	text: string;
};

type Country = {
	isoCode: string;
	name: LocalizedName[];
};

type Holiday = {
	id: string;
	startDate: string;
	endDate: string;
	name: LocalizedName[];
	regionalScope: string;
	temporalScope: string;
	nationwide: boolean;
};
