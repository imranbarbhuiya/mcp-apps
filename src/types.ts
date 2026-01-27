export interface QuestionOption {
	value: string;
	label: string;
	description?: string;
	[key: string]: unknown;
}

export type InputType = 'text' | 'select' | 'multiselect' | 'confirm';

export interface QuestionConfig {
	question: string;
	inputType: InputType;
	options?: QuestionOption[];
	placeholder?: string;
	questionId?: string;
	[key: string]: unknown;
}

export interface PendingQuestion {
	resolve: (answer: string) => void;
	reject: (error: Error) => void;
	config: QuestionConfig;
}
