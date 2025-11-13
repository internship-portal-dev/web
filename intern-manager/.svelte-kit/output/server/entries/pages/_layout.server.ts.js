const load = async ({ locals }) => {
  if (locals.accessToken && locals.userRole) {
    return {
      login: true,
      at: locals.accessToken,
      role: locals.userRole
    };
  }
  return { login: false };
};
export {
  load
};
