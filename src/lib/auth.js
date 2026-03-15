export const authEnabled = false;

export const useAppAuth = () => {
	return {
		user: null,
		openSignIn: () => {},
		getToken: async () => null,
	};
};
