import { keepPreviousData } from '@tanstack/react-query';
import createClient from 'openapi-react-query';
import { apiClient } from './openapi-client';

export const $api = createClient(apiClient);

export const defaultEntityQueryOptions = {
  refetchOnWindowFocus: false,
  placeholderData: keepPreviousData,
};
