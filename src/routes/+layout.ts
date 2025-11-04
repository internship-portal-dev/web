import { AT } from '$lib';
import type { LayoutLoad } from './$types';

export const ssr = false;
export const prerender = true;

export const load: LayoutLoad = async ({ data }) => {
  if (data?.at) {
    AT.set(data.at);
  }
  
  return data;
};
