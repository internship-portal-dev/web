// @ts-nocheck
import { AT } from '$lib';
import type { LayoutLoad } from './$types';

export const ssr = false;
export const prerender = true;

export const load = async ({ data }: Parameters<LayoutLoad>[0]) => {
  if (data?.at) {
    AT.set(data.at);
  }
  
  return data;
};
