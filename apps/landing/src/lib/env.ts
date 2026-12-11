export const supervisorUrl =
  import.meta.env.VITE_SUPERVISOR_URL || 'http://127.0.0.1:5699';

export const apiDocsUrl = `${
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:5688'
}/api/docs`;
